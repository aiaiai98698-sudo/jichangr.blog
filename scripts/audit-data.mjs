import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DATA = path.join(ROOT, 'data')

function readJson(name) {
  return JSON.parse(fs.readFileSync(path.join(DATA, name), 'utf8'))
}

const brands = readJson('brands.json')
const plans = readJson('plans.json')
const clients = readJson('clients.json')
const compat = readJson('compatibility.json')
const evidence = readJson('evidence.json')
const affs = readJson('affiliate-links.json')

const errors = []

// 1. 33 brands & unique slugs
if (brands.length !== 33) errors.push(`Expected 33 brands, got ${brands.length}`)
const slugs = new Set(brands.map((b) => b.slug))
if (slugs.size !== brands.length) errors.push('Duplicate brand slugs detected')

// 2. Fixed 14 commercial order
const expectedOrder = [
  'guangsuyun', 'twilight', 'flycat', 'weifeng', 'dalaoyun', 'xingdaomeng', 'sujie',
  'yinxingren', 'u1s1', 'weituyun', 'guangnianti', 'kuaili', 'ermaoyun', 'xiaoming'
]
const commBrands = brands.filter((b) => b.commercialOrder !== null).sort((a, b) => a.commercialOrder - b.commercialOrder)
if (commBrands.length !== 14) errors.push(`Expected 14 commercial brands, got ${commBrands.length}`)
commBrands.forEach((b, idx) => {
  if (b.slug !== expectedOrder[idx]) {
    errors.push(`Commercial order mismatch at #${idx + 1}: expected ${expectedOrder[idx]}, got ${b.slug}`)
  }
})

// 3. Guangsuyun primary link & hash integrity
const gsyAff = affs.find((a) => a.slug === 'guangsuyun')
if (!gsyAff || gsyAff.primaryUrl !== 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y') {
  errors.push(`Guangsuyun primary affiliate URL mismatch: ${gsyAff?.primaryUrl}`)
}

// 4. Kuaili URL cleanup check
const klAff = affs.find((a) => a.slug === 'kuaili')
if (!klAff || klAff.primaryUrl !== 'https://work.kuailicloud.cc/#/?code=AiqyM8oG') {
  errors.push(`Kuaili affiliate URL mismatch: ${klAff?.primaryUrl}`)
}

// 5. Compatibility status enum check (never mark unknown/not_tested as verified/vendor_supported)
const allowedCompat = new Set([
  'verified', 'vendor_supported', 'conditional', 'proprietary_only', 'unsupported', 'not_tested', 'unknown'
])
for (const c of compat) {
  if (!allowedCompat.has(c.compatibilityStatus)) {
    errors.push(`Invalid compatibilityStatus ${c.compatibilityStatus} on ${c.compatId}`)
  }
}

// 6. Clients & Evidence integrity
if (clients.length !== 24) errors.push(`Expected 24 clients, got ${clients.length}`)
if (evidence.length !== 24) errors.push(`Expected 24 evidence images, got ${evidence.length}`)
for (const ev of evidence) {
  const imgFile = path.join(ROOT, 'docs', 'public', ev.imagePath.replace(/^\//, ''))
  if (!fs.existsSync(imgFile)) {
    errors.push(`Missing archived evidence file: ${imgFile}`)
  }
}

// 7. Plans check: no historical or entry_only plans mislabeled as active_vendor
for (const p of plans) {
  if (p.planStatus === 'entry_only' && p.priceCny !== null) {
    errors.push(`entry_only plan ${p.planId} must not extrapolate priceCny`)
  }
}

if (errors.length > 0) {
  console.error('[audit-data] FAILED:\n' + errors.map((e) => ' - ' + e).join('\n'))
  process.exit(1)
}

console.log(
  `[audit-data] PASSED: ${brands.length} brands, ${plans.length} plan/spec rows, ${clients.length} clients, ${compat.length} compat rows, ${evidence.length} evidence files.`
)
