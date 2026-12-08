<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { ALL_BRANDS, getPlansByBrand, getEvidenceByBrand } from '../../utils/data'

const slugA = ref('guangsuyun')
const slugB = ref('twilight')
const slugC = ref('flycat')

onMounted(() => {
  if (typeof window === 'undefined') return
  const params = new URLSearchParams(window.location.search)
  const raw = params.get('brands')
  if (!raw) return
  const valid = raw
    .split(',')
    .map((s) => s.trim())
    .filter((s) => ALL_BRANDS.some((b) => b.slug === s))
  if (valid[0]) slugA.value = valid[0]
  if (valid[1]) slugB.value = valid[1]
  if (valid[2]) slugC.value = valid[2]
})

const brands = computed(() => {
  return [slugA.value, slugB.value, slugC.value]
    .map((s) => ALL_BRANDS.find((b) => b.slug === s))
    .filter((b): b is NonNullable<typeof b> => Boolean(b))
})

function getEntryMonthly(slug: string): string {
  const plans = getPlansByBrand(slug).filter((p) => p.billingCycle === 'monthly' && p.priceCny !== null)
  if (plans.length === 0) return '缺完整套餐表'
  const minP = plans.sort((a, b) => (a.priceCny ?? 9999) - (b.priceCny ?? 9999))[0]
  return `¥${minP.priceCny}/月（${minP.trafficRaw}）`
}

function getEntryAnnual(slug: string): string {
  const plans = getPlansByBrand(slug).filter((p) => p.billingCycle === 'annual' && p.priceCny !== null)
  if (plans.length === 0) return '无独立年付表或待核实'
  const minP = plans.sort((a, b) => (a.priceCny ?? 9999) - (b.priceCny ?? 9999))[0]
  return `¥${minP.priceCny}/年（${minP.trafficRaw}）`
}
</script>

<template>
  <div class="fc-tool-panel">
    <div class="fc-bc-selects">
      <label class="fc-field"><span>品牌 A</span><select v-model="slugA"><option v-for="b in ALL_BRANDS" :key="b.slug" :value="b.slug">{{ b.name }}</option></select></label>
      <label class="fc-field"><span>品牌 B</span><select v-model="slugB"><option v-for="b in ALL_BRANDS" :key="b.slug" :value="b.slug">{{ b.name }}</option></select></label>
      <label class="fc-field"><span>品牌 C</span><select v-model="slugC"><option v-for="b in ALL_BRANDS" :key="b.slug" :value="b.slug">{{ b.name }}</option></select></label>
    </div>

    <div class="fc-bc-table-wrap">
      <table class="fc-bc-table">
        <thead>
          <tr>
            <th>比较字段</th>
            <th v-for="b in brands" :key="b.slug"><a :href="b.reviewUrl">{{ b.name }}</a></th>
          </tr>
        </thead>
        <tbody>
          <tr><td>档案状态</td><td v-for="b in brands" :key="b.slug">{{ b.recordStatus === 'historical' ? '历史档案 (2026-08-09)' : '现行资料档案' }}</td></tr>
          <tr><td>开业年份资料</td><td v-for="b in brands" :key="b.slug">{{ b.foundedYear }}</td></tr>
          <tr><td>线路资料</td><td v-for="b in brands" :key="b.slug">{{ b.routes.join(' · ') }}</td></tr>
          <tr><td>协议资料/实测</td><td v-for="b in brands" :key="b.slug">{{ b.protocols.join(' / ') }}</td></tr>
          <tr><td>第三方订阅</td><td v-for="b in brands" :key="b.slug">{{ b.thirdPartySubscription }}（{{ b.thirdPartyClientsMentioned.join('、') || '见评测说明' }}）</td></tr>
          <tr><td>设备限制</td><td v-for="b in brands" :key="b.slug">{{ b.deviceLimit }}</td></tr>
          <tr><td>最低月付记录</td><td v-for="b in brands" :key="b.slug" class="tabular-nums">{{ getEntryMonthly(b.slug) }}</td></tr>
          <tr><td>最低年付记录</td><td v-for="b in brands" :key="b.slug" class="tabular-nums">{{ getEntryAnnual(b.slug) }}</td></tr>
          <tr><td>原始截图数量</td><td v-for="b in brands" :key="b.slug" class="tabular-nums">{{ getEvidenceByBrand(b.slug).length }} 张</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.fc-tool-panel { background: var(--fc-bg); border: 1px solid var(--fc-border); border-radius: 16px; padding: 20px; margin: 16px 0; }
.fc-bc-selects { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-bottom: 14px; }
.fc-field { display: flex; flex-direction: column; gap: 5px; font-size: 13px; font-weight: 700; }
.fc-field select { padding: 9px 10px; border-radius: 9px; border: 1px solid var(--fc-border); background: var(--fc-surface); font-size: 13.5px; }
.fc-bc-table-wrap { overflow-x: auto; }
.fc-bc-table { display: table !important; width: 100%; border-collapse: collapse; background: var(--fc-surface); }
@media (max-width: 720px) { .fc-bc-selects { grid-template-columns: 1fr; } }
</style>
