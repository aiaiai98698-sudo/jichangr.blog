<script setup lang="ts">
import { ref, computed } from 'vue'
import { ALL_PLANS } from '../../utils/data'

const calcMode = ref<'periodic' | 'onetime'>('periodic')
const customPrice = ref<number | string>(25)
const customTraffic = ref<number | string>(168)

const customErr = computed(() => {
  const p = Number(customPrice.value)
  const t = Number(customTraffic.value)
  if (customPrice.value === '' || customTraffic.value === '') return '请输入价格与流量数值。'
  if (Number.isNaN(p) || Number.isNaN(t) || p <= 0 || t <= 0) return '价格与流量必须大于 0。'
  return ''
})

const customUnit = computed(() => {
  if (customErr.value) return null
  return (Number(customPrice.value) / Number(customTraffic.value)).toFixed(4)
})

const dbCompare = computed(() => {
  const list = ALL_PLANS.filter((p) => p.planStatus !== 'historical' && p.planStatus !== 'entry_only' && p.priceCny && p.trafficGb)
  if (calcMode.value === 'periodic') {
    return list
      .filter((p) => p.billingCycle === 'monthly')
      .map((p) => ({ ...p, unit: Number(((p.priceCny ?? 0) / (p.trafficGb ?? 1)).toFixed(4)) }))
      .sort((a, b) => a.unit - b.unit)
      .slice(0, 15)
  }
  return list
    .filter((p) => p.billingCycle === 'one_time')
    .map((p) => ({ ...p, unit: Number(((p.priceCny ?? 0) / (p.trafficGb ?? 1)).toFixed(4)) }))
    .sort((a, b) => a.unit - b.unit)
    .slice(0, 15)
})
</script>

<template>
  <div class="fc-tool-panel">
    <div class="fc-uc-top">
      <label class="fc-field">
        <span>计费方式分类（严禁混排）</span>
        <select v-model="calcMode">
          <option value="periodic">周期月付流量成本（元 / GB·月）</option>
          <option value="onetime">一次性不限时流量成本（元 / GB·总）</option>
        </select>
      </label>
      <label class="fc-field">
        <span>自定义实付金额（元）</span>
        <input v-model="customPrice" type="number" min="0.1" step="0.1" />
      </label>
      <label class="fc-field">
        <span>自定义流量额度（GB）</span>
        <input v-model="customTraffic" type="number" min="1" step="1" />
      </label>
    </div>

    <div v-if="customErr" class="fc-tool-err">{{ customErr }}</div>
    <div v-else class="fc-uc-result">
      自定义测算单位成本：<strong class="tabular-nums">¥{{ customUnit }} / GB</strong>（{{ calcMode === 'periodic' ? '周期包月口径' : '一次性总包口径' }}）
    </div>

    <div class="fc-uc-table-wrap">
      <table class="fc-uc-table">
        <thead>
          <tr><th>#</th><th>品牌</th><th>套餐</th><th>实付</th><th>流量</th><th>单位成本</th></tr>
        </thead>
        <tbody>
          <tr v-for="(item, i) in dbCompare" :key="item.planId">
            <td class="tabular-nums">{{ i + 1 }}</td>
            <td><a :href="`/research/${item.slug}/`">{{ item.brandName }}</a></td>
            <td>{{ item.planName }}</td>
            <td class="tabular-nums">¥{{ item.priceCny }}</td>
            <td class="tabular-nums">{{ item.trafficRaw }}</td>
            <td class="tabular-nums"><strong>¥{{ item.unit }}/GB</strong></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.fc-tool-panel { background: var(--fc-bg); border: 1px solid var(--fc-border); border-radius: 16px; padding: 20px; margin: 16px 0; }
.fc-uc-top { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-bottom: 12px; }
.fc-field { display: flex; flex-direction: column; gap: 5px; font-size: 13px; font-weight: 700; }
.fc-field input, .fc-field select { padding: 9px 10px; border-radius: 9px; border: 1px solid var(--fc-border); background: var(--fc-surface); font-size: 13.5px; }
.fc-tool-err { padding: 12px; border-radius: 10px; background: var(--fc-danger-bg); color: var(--fc-danger-fg); font-size: 13px; }
.fc-uc-result { padding: 12px 16px; background: var(--fc-mist); border-radius: 10px; color: var(--fc-brand-dark); margin-bottom: 14px; font-size: 15px; }
.fc-uc-table-wrap { overflow-x: auto; }
.fc-uc-table { display: table !important; width: 100%; border-collapse: collapse; background: var(--fc-surface); }
@media (max-width: 720px) { .fc-uc-top { grid-template-columns: 1fr; } }
</style>
