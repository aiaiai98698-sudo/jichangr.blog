<script setup lang="ts">
import { computed } from 'vue'
import { getBrandBySlug, getPlansByBrand, getAffiliateBySlug } from '../utils/data'
import PromoCopyButton from './PromoCopyButton.vue'

const props = defineProps<{ slug: string }>()

const brand = computed(() => getBrandBySlug(props.slug))
const aff = computed(() => getAffiliateBySlug(props.slug))

// 固定展示 3 档代表性套餐（低/中/高或周期代表），或光速云固定 4 档
const representativePlans = computed(() => {
  const all = getPlansByBrand(props.slug).filter((p) => p.planStatus !== 'historical' && p.priceCny !== null)
  if (all.length === 0) return getPlansByBrand(props.slug)
  if (props.slug === 'guangsuyun') {
    return all.filter((p) =>
      p.planName.includes('极速版') ||
      p.planName.includes('量子版') ||
      p.planName.includes('轻量版') ||
      p.planName.includes('147')
    )
  }
  const annual = all.find((p) => p.billingCycle === 'annual')
  const monthlyList = all.filter((p) => p.billingCycle === 'monthly').sort((a, b) => (a.priceCny ?? 0) - (b.priceCny ?? 0))
  const picked = []
  if (monthlyList[0]) picked.push(monthlyList[0])
  if (monthlyList.length >= 3) picked.push(monthlyList[Math.floor(monthlyList.length / 2)])
  if (annual) picked.push(annual)
  else if (monthlyList[monthlyList.length - 1] && monthlyList.length > 1) picked.push(monthlyList[monthlyList.length - 1])
  return picked.slice(0, 3)
})
</script>

<template>
  <div v-if="brand && aff" class="fc-offer-hero" :style="{ '--brand-accent': brand.accentColor }">
    <div class="fc-offer-banner">
      <div class="fc-offer-order">商业转达页 · 展示序 #{{ brand.commercialOrder }}</div>
      <h2 class="fc-offer-h2">{{ brand.name }} 代表性固定套餐与直达入口</h2>
      <p class="fc-offer-sub">{{ brand.summary }}</p>
      <div class="fc-offer-cta-row">
        <PromoCopyButton v-if="brand.coupons.length" :code="brand.coupons[0].code" :note="brand.coupons[0].note" />
        <a :href="aff.primaryUrl" :target="aff.target" :rel="aff.rel" class="fc-btn fc-btn-accent">
          前往 {{ brand.name }} 官方注册入口
        </a>
        <a :href="brand.reviewUrl" class="fc-btn fc-btn-outline" style="background:rgba(255,255,255,0.12);color:#FFF;border-color:rgba(255,255,255,0.28)">
          阅读完整深度评测
        </a>
      </div>
      <p class="fc-offer-disc">{{ aff.disclosure }} 本页面仅做固定套餐与资料呈现，不进行“智能套餐匹配”或承诺服务稳定性。</p>
    </div>

    <div class="fc-offer-plans">
      <div v-for="p in representativePlans" :key="p.planId" class="fc-offer-plan-card">
        <div class="fc-op-cycle">{{ p.billingLabel }}</div>
        <div class="fc-op-name">{{ p.planName }}</div>
        <div class="fc-op-price tabular-nums">
          <template v-if="p.priceCny !== null">¥{{ p.priceCny }}</template>
          <template v-else>见入门规格</template>
        </div>
        <div class="fc-op-traffic">{{ p.trafficRaw }} · {{ p.trafficResetRaw }}</div>
        <div v-if="p.entrySpecText" class="fc-op-entry">{{ p.entrySpecText }}</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fc-offer-hero { margin: 16px 0 24px; }
.fc-offer-banner {
  background: linear-gradient(135deg, #152831 0%, var(--brand-accent, #176C83) 100%);
  color: #FFFFFF;
  border-radius: 18px;
  padding: 26px;
}
.fc-offer-order { font-size: 12px; font-weight: 700; opacity: 0.88; letter-spacing: 0.5px; }
.fc-offer-h2 { color: #FFFFFF !important; border: none !important; margin: 6px 0 8px !important; padding: 0 !important; }
.fc-offer-sub { color: #E2F1F6 !important; margin: 0 0 16px; font-size: 14px; }
.fc-offer-cta-row { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-bottom: 12px; }
.fc-offer-disc { color: #CBE2EA !important; font-size: 12px; margin: 0; }
.fc-offer-plans { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 12px; margin-top: 14px; }
.fc-offer-plan-card { background: var(--fc-bg); border: 1px solid var(--fc-border); border-radius: 14px; padding: 16px; }
.fc-op-cycle { font-size: 12px; font-weight: 700; color: var(--brand-accent, var(--fc-brand)); }
.fc-op-name { font-weight: 800; font-size: 15px; margin: 4px 0 8px; }
.fc-op-price { font-size: 24px; font-weight: 800; color: var(--fc-ink); }
.fc-op-traffic { font-size: 13px; color: var(--fc-muted); margin-top: 4px; }
.fc-op-entry { font-size: 12px; color: var(--fc-muted); margin-top: 6px; }
</style>
