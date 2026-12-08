import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const BRANDS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'brands.json'), 'utf8'))
const PLANS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'plans.json'), 'utf8'))
const EVIDENCE = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'evidence.json'), 'utf8'))

const OUT_DIR = path.join(ROOT, 'docs', 'public', 'og')
fs.mkdirSync(OUT_DIR, { recursive: true })

function escapeXml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function getPriceSummary(brand) {
  if (brand.recordStatus === 'historical') return '2026-08-09 历史归档（不推荐）'
  if (!brand.hasCompletePlanTable) return '仅入门规格（缺完整价格表）'
  const bp = PLANS.filter((p) => p.slug === brand.slug && p.planStatus !== 'historical' && p.priceCny !== null)
  const monthly = bp.filter((p) => p.billingCycle === 'monthly').sort((a, b) => a.priceCny - b.priceCny)[0]
  const annual = bp.filter((p) => p.billingCycle === 'annual').sort((a, b) => a.priceCny - b.priceCny)[0]
  const parts = []
  if (monthly) parts.push(`月付 ¥${monthly.priceCny} 起`)
  if (annual) parts.push(`年付 ¥${annual.priceCny} 起`)
  return parts.join(' · ') || '以官网核验为准'
}

function getTpLabel(tp) {
  if (tp === 'supported') return '支持 Clash / 第三方订阅'
  if (tp === 'unsupported') return '纯专属客户端（不支持三方）'
  if (tp === 'conditional') return '有条件开放第三方订阅'
  return '第三方订阅待核实'
}

for (const b of BRANDS) {
  const evCount = EVIDENCE.filter((e) => e.brandSlug === b.slug).length
  const isHist = b.recordStatus === 'historical'
  const priceLine = getPriceSummary(b)
  const tpLine = getTpLabel(b.thirdPartySubscription)
  const routeLine = (b.routes || []).slice(0, 2).join(' · ') || '线路待核实'
  const badgeColor = isHist ? '#9A5512' : b.tier === 'flagship' ? '#176C83' : '#183A46'
  const badgeText = isHist
    ? '历史只读档案 · 2026-08-09'
    : b.commercialOrder
      ? `商业展示序列 #${String(b.commercialOrder).padStart(2, '0')}`
      : '机场融收录品牌档案'

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" font-family="-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Segoe UI', sans-serif">
  <rect width="1200" height="630" fill="#FAFCFD"/>
  <circle cx="1060" cy="110" r="240" fill="#EAF4F6"/>
  <circle cx="140" cy="560" r="180" fill="#FFF2ED"/>
  <rect x="48" y="48" width="1104" height="534" rx="28" fill="#FFFFFF" stroke="#D6E4E9" stroke-width="2"/>

  <!-- Top bar -->
  <rect x="88" y="88" width="54" height="54" rx="14" fill="#176C83"/>
  <text x="115" y="126" text-anchor="middle" fill="#FFFFFF" font-size="30" font-weight="800">R</text>
  <text x="158" y="114" fill="#183A46" font-size="22" font-weight="800">机场融 JichangR</text>
  <text x="158" y="138" fill="#59747C" font-size="14">https://jichangr.blog · 融合兼容性与客观数据评测</text>

  <rect x="842" y="94" width="268" height="42" rx="21" fill="${badgeColor}"/>
  <text x="976" y="121" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">${escapeXml(badgeText)}</text>

  <!-- Main Brand Name -->
  <text x="88" y="246" fill="#183A46" font-size="60" font-weight="800">${escapeXml(b.name)} 深度审计档案</text>
  <text x="88" y="294" fill="#59747C" font-size="24">建档年份：${escapeXml(b.foundedYear)} ｜ 线路：${escapeXml(routeLine)}</text>

  <!-- 3 Bento Info Cards -->
  <rect x="88" y="346" width="324" height="148" rx="18" fill="#FAFCFD" stroke="#D6E4E9" stroke-width="1.5"/>
  <text x="114" y="384" fill="#59747C" font-size="16" font-weight="600">价格与档案完整度</text>
  <text x="114" y="432" fill="#176C83" font-size="24" font-weight="800">${escapeXml(priceLine)}</text>
  <text x="114" y="468" fill="#59747C" font-size="14">${b.hasCompletePlanTable ? `收录 ${b.planCount} 条明细记录` : '不虚构推算全年总额'}</text>

  <rect x="438" y="346" width="340" height="148" rx="18" fill="#FAFCFD" stroke="#D6E4E9" stroke-width="1.5"/>
  <text x="464" y="384" fill="#59747C" font-size="16" font-weight="600">跨平台客户端兼容政策</text>
  <text x="464" y="432" fill="#183A46" font-size="23" font-weight="800">${escapeXml(tpLine)}</text>
  <text x="464" y="468" fill="#59747C" font-size="14">协议：${escapeXml((b.protocols || []).slice(0, 3).join(' / '))}</text>

  <rect x="804" y="346" width="308" height="148" rx="18" fill="#152831"/>
  <text x="830" y="384" fill="#9BC3CF" font-size="16" font-weight="600">原始只读测速图库</text>
  <text x="830" y="436" fill="#FFFFFF" font-size="36" font-weight="800">${evCount} 张原图在库</text>
  <text x="830" y="468" fill="#9BC3CF" font-size="14">实测采样如实披露 · 不刷虚假排行</text>

  <text x="88" y="546" fill="#59747C" font-size="16">数据核验基准：${escapeXml(b.checkedAt)} · 客观透明披露冲突与适用边界</text>
</svg>
`
  fs.writeFileSync(path.join(OUT_DIR, `${b.slug}.svg`), svg, 'utf8')
}

console.log(`[generate-og-cards] Generated ${BRANDS.length} custom OG SVG cards in docs/public/og/.`)
