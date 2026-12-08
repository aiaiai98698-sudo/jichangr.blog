import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DIST = path.join(ROOT, 'docs', '.vitepress', 'dist')

function collectHtml(dir, list = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) {
      if (e.name === 'assets' || e.name === 'pagefind') continue
      collectHtml(full, list)
    } else if (e.name.endsWith('.html')) {
      list.push(full)
    }
  }
  return list
}

const files = collectHtml(DIST)
const errors = []
const inboundCounts = new Map()

function resolveLocalTarget(href) {
  if (!href || href.startsWith('#') || href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:') || href.startsWith('tel:')) {
    return null
  }
  const clean = href.split('#')[0].split('?')[0]
  if (!clean || clean === '/') return path.join(DIST, 'index.html')
  const trimmed = clean.replace(/^\/+/, '')
  const asDir = path.join(DIST, trimmed, 'index.html')
  if (fs.existsSync(asDir)) return asDir
  const asFile = path.join(DIST, trimmed)
  if (fs.existsSync(asFile) && fs.statSync(asFile).isFile()) return asFile
  return { missing: clean }
}

for (const file of files) {
  const html = fs.readFileSync(file, 'utf8')
  const rel = path.relative(DIST, file)

  // Check href links
  const hrefs = [...html.matchAll(/\bhref="([^"]+)"/gi)].map((m) => m[1])
  for (const href of hrefs) {
    const res = resolveLocalTarget(href)
    if (res && typeof res === 'object' && res.missing) {
      errors.push(`${rel}: broken internal link "${href}"`)
    } else if (typeof res === 'string') {
      inboundCounts.set(res, (inboundCounts.get(res) || 0) + 1)
    }
  }

  // Check img src
  const srcs = [...html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/gi)].map((m) => m[1])
  for (const src of srcs) {
    if (src.startsWith('data:') || src.startsWith('http')) continue
    const clean = src.split('?')[0].replace(/^\/+/, '')
    const fullImg = path.join(DIST, clean)
    if (!fs.existsSync(fullImg)) {
      errors.push(`${rel}: missing image asset "${src}"`)
    }
  }
}

// Check orphan pages (exclude 404.html and root index)
for (const file of files) {
  const rel = path.relative(DIST, file)
  if (rel === 'index.html' || rel === '404.html') continue
  if (!inboundCounts.get(file)) {
    errors.push(`Orphan page with 0 inbound links: ${rel}`)
  }
}

if (errors.length > 0) {
  console.error('[audit-links] FAILED:\n' + errors.slice(0, 30).map((e) => ' - ' + e).join('\n'))
  process.exit(1)
}

console.log(`[audit-links] PASSED: Checked ${files.length} HTML files — 0 broken internal links, 0 missing images, 0 orphan pages.`)
