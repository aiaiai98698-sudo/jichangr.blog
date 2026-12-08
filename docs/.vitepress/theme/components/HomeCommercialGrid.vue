<script setup lang="ts">
import { COMMERCIAL_BRANDS, getPlansByBrand, getEvidenceByBrand } from '../utils/data'
import PromoCopyButton from './PromoCopyButton.vue'

function getLowestText(slug: string): string {
  const plans = getPlansByBrand(slug).filter((p) => p.priceCny !== null)
  if (plans.length === 0) {
    const entry = getPlansByBrand(slug)[0]?.entrySpecText
    return entry ? entry.split('|').slice(0, 2).join(' · ') : '仅入门规格待核实'
  }
  const monthly = plans.filter((p) => p.billingCycle === 'monthly').sort((a, b) => (a.priceCny ?? 9999) - (b.priceCny ?? 9999))[0]
  const annual = plans.filter((p) => p.billingCycle === 'annual').sort((a, b) => (a.priceCny ?? 9999) - (b.priceCny ?? 9999))[0]
  const parts: string[] = []
  if (monthly) parts.push(`月付 ¥${monthly.priceCny} 起`)
  if (annual) parts.push(`年付 ¥${annual.priceCny} 起`)
  return parts.join(' / ') || '见完整套餐表'
}
</script>

<template>
  <section class="fc-comm-wrap" aria-label="商业展示品牌固定序列">
    <div class="fc-comm-head">
      <p class="fc-comm-note">
        以下 14 家严格遵循本站固定商业展示顺序（非客观速度、稳定性或绝对性价比排名）。查看客观价位排序请前往 <a href="/pricing/ranking/">客观价格排行榜</a>。
      </p>
    </div>
    <div class="fc-comm-grid">
      <article v-for="b in COMMERCIAL_BRANDS" :key="b.brandId" class="fc-comm-card">
        <div class="fc-cc-top">
          <span class="fc-cc-num tabular-nums">#{{ String(b.commercialOrder).padStart(2, '0') }}</span>
          <span v-if="b.commercialOrder === 1" class="fc-cc-flag">第一主推</span>
          <span v-else class="fc-cc-tag">{{ b.foundedYear }} 年资料</span>
        </div>
        <h3 class="fc-cc-name"><a :href="b.reviewUrl">{{ b.name }}</a></h3>
        <div class="fc-cc-price tabular-nums">{{ getLowestText(b.slug) }}</div>
        <div class="fc-cc-specs">
          <div>线路：{{ b.routes.slice(0, 2).join(' · ') }}</div>
          <div>协议：{{ b.protocols.slice(0, 2).join(' / ') }}</div>
          <div>
            订阅：{{ b.thirdPartySubscription === 'supported' ? '支持第三方订阅' : b.thirdPartySubscription === 'conditional' ? '条件性/限时订阅' : b.thirdPartySubscription === 'unsupported' ? '仅专属客户端' : '待核实' }}
            · 截图：{{ getEvidenceByBrand(b.slug).length }} 张
          </div>
        </div>
        <div class="fc-cc-foot">
          <PromoCopyButton v-if="b.coupons.length" :code="b.coupons[0].code" :note="b.coupons[0].note" />
          <div class="fc-cc-links">
            <a :href="b.reviewUrl">评测</a>
            <a v-if="b.offerUrl" :href="b.offerUrl" class="fc-cc-offer">转达入口</a>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.fc-comm-note { font-size: 13px; color: var(--fc-muted); margin: 0 0 14px; }
.fc-comm-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
.fc-comm-card { background: var(--fc-surface); border: 1px solid var(--fc-border); border-radius: 14px; padding: 16px; display: flex; flex-direction: column; justify-content: space-between; gap: 8px; }
.fc-cc-top { display: flex; justify-content: space-between; align-items: center; }
.fc-cc-num { font-size: 12px; font-weight: 800; color: var(--fc-brand); }
.fc-cc-flag { font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 999px; background: var(--fc-accent-soft); color: #A63F1E; }
.fc-cc-tag { font-size: 11px; padding: 2px 8px; border-radius: 999px; background: var(--fc-mist); color: var(--fc-muted); }
.fc-cc-name { margin: 0 !important; font-size: 16.5px !important; }
.fc-cc-price { font-size: 13.5px; font-weight: 700; color: var(--fc-brand-dark); }
.fc-cc-specs { font-size: 12.5px; color: var(--fc-muted); display: flex; flex-direction: column; gap: 3px; }
.fc-cc-foot { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; padding-top: 8px; border-top: 1px dashed var(--fc-border); }
.fc-cc-links { display: flex; gap: 10px; font-size: 13px; font-weight: 700; }
.fc-cc-offer { color: var(--fc-accent); }
@media (max-width: 960px) { .fc-comm-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 600px) { .fc-comm-grid { grid-template-columns: 1fr; } }
</style>
