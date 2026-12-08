import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DIST = path.join(ROOT, 'docs', '.vitepress', 'dist')
const SITE_DOMAIN = 'https://jichangr.blog'

// Read indexable flag directly from config/site.ts
const siteTs = fs.readFileSync(path.join(ROOT, 'docs', '.vitepress', 'config', 'site.ts'), 'utf8')
const indexableMatch = siteTs.match(/indexable:\s*(true|false)/)
const isIndexable = indexableMatch ? indexableMatch[1] === 'true' : false

function collectHtmlFiles(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === 'assets' || entry.name === 'pagefind') continue
      collectHtmlFiles(full, list)
    } else if (entry.name === 'index.html') {
      list.push(full)
    }
  }
  return list
}

function fileToUrl(fullPath) {
  const rel = path.relative(DIST, fullPath).replace(/\\/g, '/')
  if (rel === 'index.html') return `${SITE_DOMAIN}/`
  if (rel.endsWith('/index.html')) {
    return `${SITE_DOMAIN}/${rel.slice(0, -'index.html'.length)}`
  }
  return `${SITE_DOMAIN}/${rel}`
}

function extractMeta(html) {
  const t = html.match(/<title>([^<]+)<\/title>/i)?.[1]?.trim() || '机场融 JichangR'
  const d = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1]?.trim() || ''
  const dm = html.match(/"dateModified"\s*:\s*"(\d{4}-\d{2}-\d{2})"/)?.[1] || '2026-12-08'
  return { title: t, description: d, lastmod: dm }
}

const htmlFiles = collectHtmlFiles(DIST).sort()
const urls = []
const rssItems = []

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8')
  const url = fileToUrl(file)
  if (url.endsWith('/404.html') || url.endsWith('/404/')) continue
  const meta = extractMeta(html)
  urls.push({ url, lastmod: meta.lastmod })

  if (
    url === `${SITE_DOMAIN}/` ||
    url.includes('/research/guangsuyun/') ||
    url.includes('/recommend/') ||
    url.includes('/compatibility/') ||
    url.includes('/lab/') ||
    url.includes('/changelog/')
  ) {
    rssItems.push({ url, ...meta })
  }
}

// 1. sitemap.xml
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.url}</loc>
    <lastmod>${u.lastmod}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>
`
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemapXml, 'utf8')

// 2. rss.xml
const escapeXml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>机场融 JichangR</title>
    <link>${SITE_DOMAIN}/</link>
    <description>全场景网络服务评测、跨平台客户端兼容性与网络技术知识平台</description>
    <language>zh-CN</language>
    <lastBuildDate>Tue, 08 Dec 2026 10:00:00 +0800</lastBuildDate>
${rssItems
  .slice(0, 20)
  .map(
    (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${item.url}</link>
      <guid>${item.url}</guid>
      <description>${escapeXml(item.description)}</description>
      <pubDate>Tue, 08 Dec 2026 10:00:00 +0800</pubDate>
    </item>`
  )
  .join('\n')}
  </channel>
</rss>
`
fs.writeFileSync(path.join(DIST, 'rss.xml'), rssXml, 'utf8')

// 3. robots.txt (dev indexable:false -> Disallow all; production version stored in deployment/apache/)
const robotsTxt = isIndexable
  ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE_DOMAIN}/sitemap.xml\n`
  : `# Development stage (indexable: false)\nUser-agent: *\nDisallow: /\n\n# Production Sitemap reference:\n# Sitemap: ${SITE_DOMAIN}/sitemap.xml\n`
fs.writeFileSync(path.join(DIST, 'robots.txt'), robotsTxt, 'utf8')

console.log(
  `[build-seo-assets] Generated sitemap.xml (${urls.length} URLs with per-page lastmod), rss.xml (${Math.min(20, rssItems.length)} items), robots.txt (indexable=${isIndexable}).`
)
