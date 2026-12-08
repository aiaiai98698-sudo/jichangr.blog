import brandsJson from '@data/brands.json'
import plansJson from '@data/plans.json'
import clientsJson from '@data/clients.json'
import platformsJson from '@data/platforms.json'
import protocolsJson from '@data/protocols.json'
import coresJson from '@data/cores.json'
import compatibilityJson from '@data/compatibility.json'
import evidenceJson from '@data/evidence.json'
import availabilityJson from '@data/availability.json'
import affiliateLinksJson from '@data/affiliate-links.json'
import perfTextJson from '@data/performance-text-20261019.json'
import routesJson from '@data/routes.json'
import regionsJson from '@data/regions.json'
import priceHistoryJson from '@data/price-history.json'
import riskEventsJson from '@data/risk-events.json'
import editorialUpdatesJson from '@data/editorial-updates.json'

export interface BrandRecord {
  brandId: string
  origArchiveNum: number
  name: string
  slug: string
  commercialOrder: number | null
  tier: string
  recordStatus: string
  foundedYear: string
  aliases: string[]
  accentColor: string
  routes: string[]
  protocols: string[]
  clientMode: string
  thirdPartySubscription: string
  thirdPartyClientsMentioned: string[]
  deviceLimit: string
  multiplier: string
  maxBandwidthClaim: string
  coupons: { code: string; note: string }[]
  payments: string[]
  hasCompletePlanTable: boolean
  planCount: number
  aiStreamingVendorNote: {
    supported: string[]
    conditional: string[]
    dataStatus: string
  }
  summary: string
  reviewUrl: string
  offerUrl: string | null
  dataStatus: string
  checkedAt: string
}

export interface PlanRecord {
  planId: string
  brandId: string
  brandName: string
  slug: string
  planName: string
  billingCycle: string
  billingLabel: string
  priceCny: number | null
  effectiveMonthlyCny: number | null
  trafficGb: number | null
  trafficRaw: string
  trafficResetCycle: string
  trafficResetRaw: string
  entrySpecText?: string
  deviceLimit: string
  multiplier: string
  planStatus: string
  sourceId: string
  dataStatus: string
  checkedAt: string
}

export interface ClientRecord {
  clientId: string
  name: string
  aliases: string[]
  slug: string
  platforms: string[]
  architectures: string[]
  cores: string[]
  protocols: string[]
  subscriptionFormats: string[]
  officialSource: string
  officialUrl: string
  license: string
  maintenanceStatus: string
  maintenanceNote: string
  audience: string
}

export interface CompatibilityRecord {
  compatId: string
  brandId: string
  brandName: string
  slug: string
  clientId: string
  clientName: string
  platforms: string[]
  coreId: string
  protocolContext: string
  subscriptionFormat: string
  supportedPlan: string
  compatibilityStatus:
    | 'verified'
    | 'vendor_supported'
    | 'conditional'
    | 'proprietary_only'
    | 'unsupported'
    | 'not_tested'
    | 'unknown'
  conditions: string
  sourceId: string
  evidenceType: string
  checkedAt: string
}

export interface EvidenceRecord {
  evidenceId: string
  brandSlug: string
  brandName: string
  batch: string
  type: string
  title: string
  imagePath: string
  originalFile: string
  testedAt: string
  backend: string
  protocolObserved: string
  toolFamily: string
  dataStatus: string
  reviewStatus: string
  caption: string
  observations: string[]
}

export interface AffiliateRecord {
  brandId: string
  brandName: string
  slug: string
  commercialOrder: number | null
  isHistorical: boolean
  primaryUrl: string
  secondaryUrl: string | null
  rel: string
  target: string
  disclosure: string
  checkedAt: string
}

export const ALL_BRANDS = brandsJson as BrandRecord[]
export const ALL_PLANS = plansJson as PlanRecord[]
export const ALL_CLIENTS = clientsJson as ClientRecord[]
export const ALL_PLATFORMS = platformsJson
export const ALL_PROTOCOLS = protocolsJson
export const ALL_CORES = coresJson
export const ALL_COMPATIBILITY = compatibilityJson as CompatibilityRecord[]
export const ALL_EVIDENCE = evidenceJson as EvidenceRecord[]
export const ALL_AVAILABILITY = availabilityJson
export const ALL_AFFILIATE_LINKS = affiliateLinksJson as AffiliateRecord[]
export const ALL_PERF_TEXT_20261019 = perfTextJson
export const ALL_ROUTES = routesJson
export const ALL_REGIONS = regionsJson
export const ALL_PRICE_HISTORY = priceHistoryJson
export const ALL_RISK_EVENTS = riskEventsJson
export const ALL_EDITORIAL_UPDATES = editorialUpdatesJson

export const COMMERCIAL_BRANDS = ALL_BRANDS.filter((b) => b.commercialOrder !== null).sort(
  (a, b) => (a.commercialOrder ?? 999) - (b.commercialOrder ?? 999)
)

// 光速云首页固定 4 档套餐（月付 -> 年付 -> 一次性）
export const GUANGSUYUN_HOME_FIXED_PLANS: PlanRecord[] = [
  ALL_PLANS.find((p) => p.slug === 'guangsuyun' && p.planName.includes('极速版'))!,
  ALL_PLANS.find((p) => p.slug === 'guangsuyun' && p.planName.includes('量子版'))!,
  ALL_PLANS.find((p) => p.slug === 'guangsuyun' && p.planName.includes('轻量版'))!,
  ALL_PLANS.find((p) => p.slug === 'guangsuyun' && p.planName.includes('147'))!
].filter(Boolean)

export function getBrandBySlug(slug: string): BrandRecord | undefined {
  return ALL_BRANDS.find((b) => b.slug === slug)
}

export function getPlansByBrand(slug: string): PlanRecord[] {
  return ALL_PLANS.filter((p) => p.slug === slug)
}

export function getAffiliateBySlug(slug: string): AffiliateRecord | undefined {
  return ALL_AFFILIATE_LINKS.find((a) => a.slug === slug)
}

export function getEvidenceByBrand(slug: string): EvidenceRecord[] {
  return ALL_EVIDENCE.filter((e) => e.brandSlug === slug)
}

export function getCompatByBrand(slug: string): CompatibilityRecord[] {
  return ALL_COMPATIBILITY.filter((c) => c.slug === slug)
}

export function getClientBySlug(slug: string): ClientRecord | undefined {
  return ALL_CLIENTS.find((c) => c.slug === slug)
}

export function formatCompatibilityLabel(status: CompatibilityRecord['compatibilityStatus']): {
  text: string
  tone: 'success' | 'info' | 'warn' | 'muted' | 'danger'
} {
  switch (status) {
    case 'verified':
      return { text: '已实际验证', tone: 'success' }
    case 'vendor_supported':
      return { text: '品牌资料明确支持', tone: 'info' }
    case 'conditional':
      return { text: '条件性兼容', tone: 'warn' }
    case 'proprietary_only':
      return { text: '专属客户端方式', tone: 'muted' }
    case 'unsupported':
      return { text: '已明确不支持', tone: 'danger' }
    case 'not_tested':
      return { text: '尚未测试', tone: 'muted' }
    case 'unknown':
    default:
      return { text: '未知或待核实', tone: 'muted' }
  }
}

export function formatDataStatusLabel(status: string): string {
  const map: Record<string, string> = {
    verified: '已核验 (Verified)',
    measured: '实测截图 (Measured)',
    user_supplied: '用户提供资料 (User Supplied)',
    vendor_reported: '品牌公开资料 (Vendor Reported)',
    editorial: '编辑研究 (Editorial)',
    conflict_resolved: '冲突已审计',
    third_party: '第三方记录',
    historical: '历史档案 (Historical)',
    pending: '待核实',
    not_tested: '尚未测试 (Not Tested)',
    unknown: '未知 (Unknown)',
    active_vendor: '现行资料套餐',
    limited_time: '限时/限量套餐',
    entry_only: '仅入门规格（缺完整表）'
  }
  return map[status] || status
}
