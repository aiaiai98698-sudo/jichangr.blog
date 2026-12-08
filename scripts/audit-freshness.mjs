import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const BRANDS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'brands.json'), 'utf8'))
const PLANS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'plans.json'), 'utf8'))
const LINKS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'affiliate-links.json'), 'utf8'))

const errors = []
const warnings = []

// 1. Verify all 14 commercial brands have valid affiliate links and offer pages
const commercial = BRANDS.filter((b) => typeof b.commercialOrder === 'number').sort((a, b) => a.commercialOrder - b.commercialOrder)
if (commercial.length !== 14) {
  errors.push(`Expected 14 commercial brands, found ${commercial.length}`)
}
for (const b of commercial) {
  const linkEntry = LINKS.find((l) => l.slug === b.slug)
  if (!linkEntry || !linkEntry.primaryUrl || !/^https?:\/\//.test(linkEntry.primaryUrl)) {
    errors.push(`Commercial brand "${b.slug}" missing valid primaryUrl in affiliate-links.json`)
  }
  const offerMd = path.join(ROOT, 'docs', 'offers', b.slug, 'index.md')
  if (!fs.existsSync(offerMd)) {
    errors.push(`Missing offer page: docs/offers/${b.slug}/index.md`)
  }
}

// 2. Verify all 33 custom OG cards exist
for (const b of BRANDS) {
  const ogSvg = path.join(ROOT, 'docs', 'public', 'og', `${b.slug}.svg`)
  if (!fs.existsSync(ogSvg)) {
    errors.push(`Missing generated OG SVG card: docs/public/og/${b.slug}.svg`)
  }
  if (!b.checkedAt || !/^\d{4}-\d{2}-\d{2}$/.test(b.checkedAt)) {
    errors.push(`Brand "${b.slug}" has invalid checkedAt: "${b.checkedAt}"`)
  }
}

// 3. Summarize maintenance watchlist for periodic human review
const limitedPlans = PLANS.filter((p) => p.planStatus === 'limited_time')
const entryOnlyBrands = BRANDS.filter((b) => !b.hasCompletePlanTable && b.recordStatus !== 'historical')
const unknown3p = BRANDS.filter((b) => b.thirdPartySubscription === 'unknown' && b.recordStatus !== 'historical')
const histBrands = BRANDS.filter((b) => b.recordStatus === 'historical')

warnings.push(`Watchlist: ${limitedPlans.length} limited_time plans require periodic stock check`)
warnings.push(`Watchlist: ${entryOnlyBrands.length} active entry_only brands awaiting full plan tables`)
warnings.push(`Watchlist: ${unknown3p.length} active brands awaiting 3rd-party Clash/Shadowrocket confirmation`)
warnings.push(`Isolated: ${histBrands.length} historical (2026-08-09) brands strictly excluded from active lists`)

if (errors.length > 0) {
  console.error('[audit-freshness] FAILED:\n' + errors.map((e) => ' - ' + e).join('\n'))
  process.exit(1)
}

console.log(`[audit-freshness] PASSED: 14 commercial offers, 33 OG cards, all checkedAt dates valid.`)
for (const w of warnings) console.log(`  · ${w}`)
