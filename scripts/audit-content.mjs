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
const forbiddenPlaceholders = ['TODO', 'TBD', '待填充', 'Lorem ipsum', 'placeholder']

for (const file of files) {
  const html = fs.readFileSync(file, 'utf8')
  const rel = path.relative(DIST, file)

  // VitePress intentionally emits 404.html as a client-hydrated shell; 404 UI is verified live in audit-browser.mjs
  if (rel === '404.html') continue

  // Check single H1
  const h1Matches = html.match(/<h1\b[^>]*>/gi) || []
  if (h1Matches.length !== 1) {
    errors.push(`${rel}: expected exactly 1 <h1>, found ${h1Matches.length}`)
  }

  // Check body text presence
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)
  const mainBodyHtml = (mainMatch ? mainMatch[1] : html)
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  const mainClean = mainBodyHtml
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (mainClean.length < 80) {
    errors.push(`${rel}: body text suspiciously short (${mainClean.length} chars)`)
  }

  // Disallow literal unparsed ** bold markers in rendered visible prose (outside code/pre)
  const textNoCode = mainBodyHtml
    .replace(/<code[\s\S]*?<\/code>/gi, ' ')
    .replace(/<pre[\s\S]*?<\/pre>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
  if (textNoCode.includes('**')) {
    errors.push(`${rel}: contains unparsed literal "**" bold delimiter`)
  }

  // Disallow duplicate H2 headings on the same page
  const h2Titles = [...mainBodyHtml.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)].map((m) =>
    m[1].replace(/<[^>]+>/g, '').replace(/\u200b/g, '').trim()
  )
  const seenH2 = new Set()
  for (const h2 of h2Titles) {
    if (seenH2.has(h2)) {
      errors.push(`${rel}: contains duplicate <h2> heading "${h2}"`)
      break
    }
    seenH2.add(h2)
  }

  // Check forbidden placeholders
  for (const ph of forbiddenPlaceholders) {
    if (mainClean.includes(ph)) {
      errors.push(`${rel}: contains forbidden placeholder "${ph}"`)
    }
  }

  // Disallow raw YAML-parsed ISO dates or untranslated editorial status pills in rendered HTML
  if (html.includes('T00:00:00.000Z')) {
    errors.push(`${rel}: contains raw ISO timestamp "T00:00:00.000Z"`)
  }
  if (/>editorial</.test(html)) {
    errors.push(`${rel}: contains untranslated ">editorial<" status pill`)
  }

  // Enforce substantial CJK text thresholds across rendered HTML
  if (rel !== 'index.html' && rel !== 'sitemap/index.html') {
    const cjkCount = (mainClean.match(/[\u4e00-\u9fff]/g) || []).length
    const pillarPages = new Set([
      'fusion/index.html',
      'compatibility/index.html',
      'clients/index.html',
      'pricing/index.html',
      'network/index.html',
      'support/index.html',
      'lab/index.html',
      'compare/index.html',
      'recommend/index.html',
      'research/index.html',
      'tools/index.html'
    ])
    const minCjk = pillarPages.has(rel) ? 1800 : 700
    if (cjkCount < minCjk) {
      errors.push(`${rel}: rendered <main> CJK count too low (${cjkCount} < ${minCjk})`)
    }
  }
}

// Ensure Guangsuyun flagship review static HTML has rich substantial content
const gsyHtmlPath = path.join(DIST, 'research', 'guangsuyun', 'index.html')
if (fs.existsSync(gsyHtmlPath)) {
  const gsyHtml = fs.readFileSync(gsyHtmlPath, 'utf8')
  const cnCount = (gsyHtml.match(/[\u4e00-\u9fff]/g) || []).length
  if (cnCount < 7000) {
    errors.push(`research/guangsuyun/index.html Chinese char count too low: ${cnCount}`)
  }
}

if (errors.length > 0) {
  console.error('[audit-content] FAILED:\n' + errors.slice(0, 30).map((e) => ' - ' + e).join('\n'))
  process.exit(1)
}

console.log(`[audit-content] PASSED: Checked ${files.length} built HTML pages (single H1, non-empty static content, zero placeholders).`)
