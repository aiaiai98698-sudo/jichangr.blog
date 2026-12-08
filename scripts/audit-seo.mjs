import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DIST = path.join(ROOT, 'docs', '.vitepress', 'dist')
const siteTs = fs.readFileSync(path.join(ROOT, 'docs', '.vitepress', 'config', 'site.ts'), 'utf8')
const isIndexable = (siteTs.match(/indexable:\s*(true|false)/)?.[1] || 'false') === 'true'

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
const titles = new Map()
const descriptions = new Map()
const canonicals = new Set()

for (const file of files) {
  const html = fs.readFileSync(file, 'utf8')
  const rel = path.relative(DIST, file)

  const title = html.match(/<title>([^<]+)<\/title>/i)?.[1]?.trim()
  const desc = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1]?.trim()
  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i)?.[1]?.trim()
  const robots = html.match(/<meta\s+name="robots"\s+content="([^"]+)"/i)?.[1]?.trim()

  if (!title) errors.push(`${rel}: missing <title>`)
  else {
    if (titles.has(title)) errors.push(`${rel}: duplicate <title> with ${titles.get(title)}: "${title}"`)
    titles.set(title, rel)
  }

  if (!desc) errors.push(`${rel}: missing meta description`)
  else {
    if (descriptions.has(desc)) errors.push(`${rel}: duplicate description with ${descriptions.get(desc)}`)
    descriptions.set(desc, rel)
  }

  if (!canonical || !canonical.startsWith('https://jichangr.blog/')) {
    errors.push(`${rel}: invalid canonical "${canonical}"`)
  } else {
    if (canonicals.has(canonical)) errors.push(`${rel}: duplicate canonical "${canonical}"`)
    canonicals.add(canonical)
  }

  // Verify robots meta dynamically against SITE_CONFIG.indexable (404 always noindex)
  const expectedRobots = rel.endsWith('404.html')
    ? 'noindex,nofollow'
    : isIndexable
      ? 'index,follow'
      : 'noindex,nofollow'
  if (robots !== expectedRobots) {
    errors.push(`${rel}: expected robots "${expectedRobots}" (indexable=${isIndexable}), got "${robots}"`)
  }

  // Validate JSON-LD parseable
  if (!rel.endsWith('404.html')) {
    const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
    if (ldMatches.length === 0) {
      errors.push(`${rel}: missing JSON-LD structured data`)
    } else {
      for (const m of ldMatches) {
        try {
          const parsed = JSON.parse(m[1])
          if (JSON.stringify(parsed).includes('AggregateRating')) {
            errors.push(`${rel}: forbidden AggregateRating found in JSON-LD`)
          }
        } catch (err) {
          errors.push(`${rel}: invalid JSON-LD syntax: ${err.message}`)
        }
      }
    }
  }
}

// Required root SEO & search artifacts
for (const reqFile of ['sitemap.xml', 'robots.txt', 'rss.xml', '404.html', 'pagefind/pagefind.js']) {
  if (!fs.existsSync(path.join(DIST, reqFile))) {
    errors.push(`Missing required dist file: ${reqFile}`)
  }
}

// Validate robots.txt matches indexable mode
const robotsTxt = fs.existsSync(path.join(DIST, 'robots.txt'))
  ? fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf8')
  : ''
if (isIndexable) {
  if (!robotsTxt.includes('Allow: /') || /Disallow:\s*\//i.test(robotsTxt)) {
    errors.push('robots.txt must Allow: / and not Disallow: / when indexable=true')
  }
  if (!robotsTxt.includes('Sitemap: https://jichangr.blog/sitemap.xml')) {
    errors.push('robots.txt missing Sitemap directive when indexable=true')
  }
} else if (!robotsTxt.includes('Disallow: /')) {
  errors.push('robots.txt must Disallow: / when indexable=false')
}

// Check no private reference/research/internal MD or reports leaked into dist
for (const leaked of ['DATA-AUDIT.md', 'SITE-DNA.md', 'QA-REPORT.md', 'Preventive_SEO_Audit_Report.md', 'reference', 'reports', 'research/keyword-research.csv']) {
  if (fs.existsSync(path.join(DIST, leaked))) {
    errors.push(`Private internal file leaked into dist: ${leaked}`)
  }
}

if (errors.length > 0) {
  console.error('[audit-seo] FAILED:\n' + errors.slice(0, 30).map((e) => ' - ' + e).join('\n'))
  process.exit(1)
}

console.log(`[audit-seo] PASSED: ${files.length} HTML pages have unique Title/Description/Canonical, valid JSON-LD, indexable=${isIndexable} respected, and zero internal leaks.`)
