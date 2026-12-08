import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DIST = path.join(ROOT, 'docs', '.vitepress', 'dist')
const PF_BIN = path.join(ROOT, 'node_modules', '.bin', 'pagefind')

if (!fs.existsSync(DIST)) {
  console.error('[run-pagefind] dist directory not found. Run vitepress build first.')
  process.exit(1)
}

console.log('[run-pagefind] Indexing dist with Pagefind (zh-cn)...')
execFileSync(PF_BIN, ['--site', DIST, '--force-language', 'zh-cn'], {
  stdio: 'inherit'
})

const pfEntry = path.join(DIST, 'pagefind', 'pagefind-entry.json')
if (!fs.existsSync(pfEntry)) {
  console.error('[run-pagefind] Missing pagefind-entry.json after indexing.')
  process.exit(1)
}
const entryData = JSON.parse(fs.readFileSync(pfEntry, 'utf8'))
console.log('[run-pagefind] Pagefind index ready:', JSON.stringify(entryData.languages))
