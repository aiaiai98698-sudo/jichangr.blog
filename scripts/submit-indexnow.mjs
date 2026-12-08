import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DIST = path.join(ROOT, 'docs', '.vitepress', 'dist')
const HOST = 'jichangr.blog'
const args = process.argv.slice(2)
const execute = args.includes('--execute')
const key = process.env.INDEXNOW_KEY || ''

function readSitemapUrls() {
  const smPath = path.join(DIST, 'sitemap.xml')
  if (!fs.existsSync(smPath)) {
    throw new Error('dist/sitemap.xml not found. Run npm run build first.')
  }
  const xml = fs.readFileSync(smPath, 'utf8')
  const raw = [...xml.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((m) => m[1].trim())
  // Deduplicate and enforce exact canonical host
  return Array.from(new Set(raw.filter((u) => u.startsWith(`https://${HOST}/`))))
}

async function main() {
  const urls = readSitemapUrls()
  const keyFileUrl = key ? `https://${HOST}/${key}.txt` : `https://${HOST}/<INDEXNOW_KEY>.txt`
  const payload = {
    host: HOST,
    key: key || '<SET_INDEXNOW_KEY_ENV>',
    keyLocation: keyFileUrl,
    urlList: urls.slice(0, 50)
  }

  console.log(`[indexnow] Mode: ${execute ? 'EXECUTE' : 'DRY-RUN (default safe mode)'}`)
  console.log(`[indexnow] Host: ${HOST} | Canonical sitemap URLs: ${urls.length} | Sample batch: ${payload.urlList.length}`)
  console.log(`[indexnow] KeyLocation: ${keyFileUrl}`)

  if (!execute) {
    console.log('[indexnow] Dry-run verified. Note: IndexNow submits updates to Bing-supported engines only (Google does not use IndexNow).')
    return
  }

  if (!key || !/^[a-zA-Z0-9-]{8,128}$/.test(key)) {
    throw new Error('Cannot execute without a valid INDEXNOW_KEY environment variable and deployed key file.')
  }

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ ...payload, urlList: urls })
  })
  console.log(`[indexnow] Response status: ${res.status}`)
  if (!res.ok) {
    throw new Error(`IndexNow submission failed with HTTP ${res.status}`)
  }
}

main().catch((err) => {
  console.error('[indexnow] Error:', err.message)
  process.exit(1)
})
