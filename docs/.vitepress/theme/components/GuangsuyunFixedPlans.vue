<script setup lang="ts">
import { GUANGSUYUN_HOME_FIXED_PLANS, getAffiliateBySlug, getBrandBySlug } from '../utils/data'
import PromoCopyButton from './PromoCopyButton.vue'

const plans = GUANGSUYUN_HOME_FIXED_PLANS
const brand = getBrandBySlug('guangsuyun')
const aff = getAffiliateBySlug('guangsuyun')

function formatTierRule(planName: string): string {
  if (planName.includes('极速版')) return '月付周期 · 支持半年9折/年8折/两年75折/三年7折'
  if (planName.includes('量子版')) return '月付大流量档 · 支持多周期官方折扣规则'
  if (planName.includes('轻量版')) return '年付实付 ¥99（折合 ¥8.25/月，非按月支付）· 资料记载不打折'
  return '一次性总流量 247GB（非每月重置）· 资料记载不打折'
}
</script>

<template>
  <section class="fc-gsy-fixed" aria-label="光速云固定四档套餐">
    <div class="fc-gsy-top">
      <div>
        <span class="fc-gsy-eyebrow">第一商业主推品牌 · 固定套餐展示区（月付 → 年付 → 一次性）</span>
        <h2 class="fc-gsy-title">光速云核心四档套餐直览</h2>
        <p class="fc-gsy-sub">
          资料记载 2020 年运营 · IEPL/企业级内网专线 · 自研客户端 + Clash / Shadowrocket 第三方订阅 · 节点覆盖港台日新美马及欧美。
        </p>
      </div>
      <div class="fc-gsy-actions">
        <PromoCopyButton v-if="brand?.coupons.length" :code="brand.coupons[0].code" :note="brand.coupons[0].note" />
        <a v-if="aff" :href="aff.primaryUrl" :target="aff.target" :rel="aff.rel" class="fc-btn fc-btn-primary">
          前往光速云注册
        </a>
      </div>
    </div>

    <div class="fc-gsy-grid">
      <div v-for="p in plans" :key="p.planId" class="fc-gsy-card">
        <div class="fc-gsy-cycle">{{ p.billingLabel }}</div>
        <h3 class="fc-gsy-plan-name">{{ p.planName }}</h3>
        <div class="fc-gsy-price tabular-nums">
          <span class="fc-currency">¥</span>{{ p.priceCny }}
          <span class="fc-unit">/{{ p.billingCycle === 'monthly' ? '月' : p.billingCycle === 'annual' ? '年' : '一次性' }}</span>
        </div>
        <div class="fc-gsy-traffic tabular-nums">
          流量：<strong>{{ p.trafficRaw }}</strong>（{{ p.trafficResetRaw }}）
        </div>
        <p class="fc-gsy-note">{{ formatTierRule(p.planName) }}</p>
      </div>
    </div>

    <div class="fc-gsy-footer-note">
      <span>含推广链接，通过链接注册可能为本站带来佣金。永久/不限时指流量不过期计费描述，不代表永久运营承诺。</span>
      <div class="fc-gsy-links">
        <a href="/pricing/guangsuyun/">查看完整 7 档套餐</a> ·
        <a href="/research/guangsuyun/">光速云万字深度评测</a> ·
        <a href="/compatibility/guangsuyun/">客户端兼容性</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.fc-gsy-fixed {
  background: var(--fc-surface);
  border: 1px solid #BCD7E1;
  border-radius: 20px;
  padding: 24px;
  margin: 24px 0;
  box-shadow: var(--fc-shadow-sm);
}
.fc-gsy-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 18px;
}
.fc-gsy-eyebrow {
  display: inline-block;
  font-size: 12px;
  font-weight: 700;
  color: var(--fc-brand);
  background: var(--fc-mist);
  padding: 3px 10px;
  border-radius: 999px;
}
.fc-gsy-title {
  margin: 8px 0 4px !important;
  border-bottom: none !important;
  padding-bottom: 0 !important;
  font-size: 1.35rem !important;
}
.fc-gsy-sub {
  margin: 0;
  font-size: 13.5px;
  color: var(--fc-muted);
}
.fc-gsy-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
.fc-gsy-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}
.fc-gsy-card {
  background: var(--fc-bg);
  border: 1px solid var(--fc-border);
  border-radius: 14px;
  padding: 16px;
}
.fc-gsy-cycle {
  font-size: 12px;
  font-weight: 700;
  color: var(--fc-brand);
}
.fc-gsy-plan-name {
  margin: 4px 0 8px !important;
  font-size: 15px !important;
  color: var(--fc-ink) !important;
}
.fc-gsy-price {
  font-size: 26px;
  font-weight: 800;
  color: var(--fc-ink);
}
.fc-currency {
  font-size: 16px;
  margin-right: 2px;
}
.fc-unit {
  font-size: 13px;
  font-weight: 600;
  color: var(--fc-muted);
}
.fc-gsy-traffic {
  margin-top: 8px;
  font-size: 13px;
  color: var(--fc-ink);
}
.fc-gsy-note {
  margin: 8px 0 0;
  font-size: 12px;
  color: var(--fc-muted);
  line-height: 1.5;
}
.fc-gsy-footer-note {
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px dashed var(--fc-border);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  color: var(--fc-muted);
}
@media (max-width: 980px) {
  .fc-gsy-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 560px) {
  .fc-gsy-grid {
    grid-template-columns: 1fr;
  }
}
</style>
