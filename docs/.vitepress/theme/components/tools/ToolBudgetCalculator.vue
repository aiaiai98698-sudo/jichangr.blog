<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { ALL_PLANS } from '../../utils/data'

const maxMonthlyBudget = ref<number | string>(35)
const minTrafficGb = ref<number | string>(100)
const selectedCycle = ref<'monthly' | 'annual' | 'one_time'>('monthly')

onMounted(() => {
  if (typeof window === 'undefined') return
  const params = new URLSearchParams(window.location.search)
  const gbParam = Number(params.get('gb'))
  const budgetParam = Number(params.get('budget'))
  const cycleParam = params.get('cycle')
  if (!Number.isNaN(gbParam) && gbParam > 0 && gbParam <= 50000) {
    minTrafficGb.value = gbParam
  }
  if (!Number.isNaN(budgetParam) && budgetParam > 0 && budgetParam <= 10000) {
    maxMonthlyBudget.value = budgetParam
  }
  if (cycleParam === 'monthly' || cycleParam === 'annual' || cycleParam === 'one_time') {
    selectedCycle.value = cycleParam
  }
})

const validationError = computed(() => {
  const b = Number(maxMonthlyBudget.value)
  const t = Number(minTrafficGb.value)
  if (maxMonthlyBudget.value === '' || minTrafficGb.value === '') return '请输入有效预算与最低流量要求。'
  if (Number.isNaN(b) || Number.isNaN(t) || b <= 0 || t < 0) return '预算须大于 0 元，流量须为非负数。'
  if (b > 10000 || t > 50000) return '输入超出合理范围，请调整至 ¥1–¥10000、0–50000GB 之间。'
  return ''
})

const matchedPlans = computed(() => {
  if (validationError.value) return []
  const budget = Number(maxMonthlyBudget.value)
  const minGb = Number(minTrafficGb.value)

  return ALL_PLANS.filter((p) => {
    if (p.planStatus === 'historical' || p.planStatus === 'entry_only' || p.priceCny === null) return false
    if (p.billingCycle !== selectedCycle.value) return false
    const traffic = p.trafficGb ?? 0
    if (traffic < minGb) return false
    if (selectedCycle.value === 'monthly') return p.priceCny <= budget
    if (selectedCycle.value === 'annual') {
      const eff = p.effectiveMonthlyCny ?? p.priceCny / 12
      return eff <= budget
    }
    return p.priceCny <= budget * 12
  }).sort((a, b) => (a.priceCny ?? 99999) - (b.priceCny ?? 99999))
})
</script>

<template>
  <div class="fc-tool-panel">
    <div class="fc-calc-grid">
      <label class="fc-field">
        <span>计费方式</span>
        <select v-model="selectedCycle">
          <option value="monthly">月付套餐（按月实付对比）</option>
          <option value="annual">年付套餐（按折合月价对比，实付见下表）</option>
          <option value="one_time">一次性不限时包（按总预算 ≤ 月预算×12）</option>
        </select>
      </label>
      <label class="fc-field">
        <span>月均预算上限（元/月）</span>
        <input v-model="maxMonthlyBudget" type="number" min="1" max="10000" step="1" />
      </label>
      <label class="fc-field">
        <span>最低流量需求（GB）</span>
        <input v-model="minTrafficGb" type="number" min="0" max="50000" step="10" />
      </label>
    </div>

    <div v-if="validationError" class="fc-tool-err">{{ validationError }}</div>

    <div v-else-if="matchedPlans.length === 0" class="fc-tool-empty">
      在当前预算（≤ ¥{{ maxMonthlyBudget }}/月）与流量（≥ {{ minTrafficGb }}GB）条件下，未找到符合的完整套餐记录。可适当提高预算或切换至「月付/年付」查看。
    </div>

    <div v-else class="fc-calc-table-wrap">
      <p class="fc-tool-note">共匹配 {{ matchedPlans.length }} 档真实记录套餐（严格按实付价格升序客观排列，不含历史与缺表品牌）：</p>
      <table class="fc-calc-table">
        <thead>
          <tr>
            <th>品牌</th>
            <th>套餐名称</th>
            <th>实际付款</th>
            <th>折合月价</th>
            <th>预计年度支出（12个月参考）</th>
            <th>流量与周期</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in matchedPlans" :key="p.planId">
            <td><a :href="`/research/${p.slug}/`"><strong>{{ p.brandName }}</strong></a></td>
            <td>{{ p.planName }}</td>
            <td class="tabular-nums"><strong>¥{{ p.priceCny }}</strong> / {{ p.billingLabel }}</td>
            <td class="tabular-nums">{{ p.effectiveMonthlyCny ? `¥${p.effectiveMonthlyCny}/月` : '一次性总包' }}</td>
            <td class="tabular-nums">
              {{ p.billingCycle === 'monthly' ? `¥${((p.priceCny ?? 0) * 12).toFixed(0)}/年` : p.billingCycle === 'annual' ? `¥${p.priceCny}/年` : `¥${p.priceCny}（单次总价）` }}
            </td>
            <td>{{ p.trafficRaw }}（{{ p.trafficResetRaw }}）</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.fc-tool-panel { background: var(--fc-bg); border: 1px solid var(--fc-border); border-radius: 16px; padding: 20px; margin: 16px 0; }
.fc-calc-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-bottom: 14px; }
.fc-field { display: flex; flex-direction: column; gap: 5px; font-size: 13px; font-weight: 700; }
.fc-field input, .fc-field select { padding: 9px 10px; border-radius: 9px; border: 1px solid var(--fc-border); background: var(--fc-surface); font-size: 13.5px; }
.fc-tool-err { padding: 12px 14px; border-radius: 10px; background: var(--fc-danger-bg); color: var(--fc-danger-fg); font-size: 13px; font-weight: 600; }
.fc-tool-empty { padding: 22px; text-align: center; border: 1px dashed var(--fc-border); border-radius: 12px; color: var(--fc-muted); }
.fc-tool-note { font-size: 13px; color: var(--fc-muted); margin: 0 0 8px; }
.fc-calc-table-wrap { overflow-x: auto; }
.fc-calc-table { display: table !important; width: 100%; border-collapse: collapse; background: var(--fc-surface); }
@media (max-width: 720px) { .fc-calc-grid { grid-template-columns: 1fr; } }
</style>
