<script setup lang="ts">
import { ref, computed } from 'vue'
import { ALL_PLANS, ALL_BRANDS } from '../utils/data'

const props = defineProps<{
  defaultMode?: 'monthly' | 'annual_actual' | 'annual_effective' | 'one_time' | 'unit_monthly' | 'unit_onetime'
  hideModeSelect?: boolean
}>()

const mode = ref(props.defaultMode || 'monthly')
const brandSlug = ref('all')

const activeBrands = ALL_BRANDS.filter((b) => b.recordStatus !== 'historical' && b.hasCompletePlanTable)

const rankedPlans = computed(() => {
  const base = ALL_PLANS.filter(
    (p) =>
      p.planStatus !== 'historical' &&
      p.planStatus !== 'entry_only' &&
      p.priceCny !== null &&
      (brandSlug.value === 'all' || p.slug === brandSlug.value)
  )

  if (mode.value === 'monthly') {
    return base
      .filter((p) => p.billingCycle === 'monthly')
      .sort((a, b) => (a.priceCny ?? 99999) - (b.priceCny ?? 99999))
  }
  if (mode.value === 'annual_actual') {
    return base
      .filter((p) => p.billingCycle === 'annual')
      .sort((a, b) => (a.priceCny ?? 99999) - (b.priceCny ?? 99999))
  }
  if (mode.value === 'annual_effective') {
    return base
      .filter((p) => p.billingCycle === 'annual' && p.effectiveMonthlyCny !== null)
      .sort((a, b) => (a.effectiveMonthlyCny ?? 99999) - (b.effectiveMonthlyCny ?? 99999))
  }
  if (mode.value === 'one_time') {
    return base
      .filter((p) => p.billingCycle === 'one_time')
      .sort((a, b) => (a.priceCny ?? 99999) - (b.priceCny ?? 99999))
  }
  if (mode.value === 'unit_monthly') {
    return base
      .filter((p) => p.billingCycle === 'monthly' && p.trafficGb && p.trafficGb > 0)
      .map((p) => ({ ...p, unitCost: Number(((p.priceCny ?? 0) / (p.trafficGb ?? 1)).toFixed(4)) }))
      .sort((a, b) => a.unitCost - b.unitCost)
  }
  return base
    .filter((p) => p.billingCycle === 'one_time' && p.trafficGb && p.trafficGb > 0)
    .map((p) => ({ ...p, unitCost: Number(((p.priceCny ?? 0) / (p.trafficGb ?? 1)).toFixed(4)) }))
    .sort((a, b) => a.unitCost - b.unitCost)
})
</script>

<template>
  <div class="fc-rank-wrap">
    <div class="fc-rank-controls">
      <select v-if="!hideModeSelect" v-model="mode" class="fc-r-select" aria-label="切换价格排行维度">
        <option value="monthly">月付实际价格榜（按实付月费升序）</option>
        <option value="annual_actual">年付实际支付榜（按实付年费升序）</option>
        <option value="annual_effective">年付折合月价榜（仅含每月重置型年付）</option>
        <option value="one_time">不限时一次性套餐榜（按一次性总价升序）</option>
        <option value="unit_monthly">月付单位流量成本榜（元/GB·月）</option>
        <option value="unit_onetime">一次性流量单位成本榜（元/GB·总）</option>
      </select>
      <select v-model="brandSlug" class="fc-r-select" aria-label="按品牌过滤">
        <option value="all">全部有完整套餐表品牌（排除历史与缺表）</option>
        <option v-for="b in activeBrands" :key="b.slug" :value="b.slug">{{ b.name }}</option>
      </select>
    </div>

    <p class="fc-rank-rule">
      口径说明：严格排除 4 家历史档案品牌（宇宙云/灵动云/浪网/边缘节点）及 12 家缺完整套餐表品牌；周期流量与一次性总流量分榜计算，不混淆排序；含节假日/限量标注者会保留状态标签。
    </p>

    <div class="fc-rank-table-wrap">
      <table class="fc-rank-table">
        <thead>
          <tr>
            <th>#</th>
            <th>品牌</th>
            <th>套餐名称</th>
            <th>计费周期</th>
            <th>实付价格</th>
            <th>折合月价 / 单位成本</th>
            <th>流量与重置周期</th>
            <th>状态</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(p, idx) in rankedPlans" :key="p.planId">
            <td class="tabular-nums">{{ idx + 1 }}</td>
            <td><a :href="`/research/${p.slug}/`"><strong>{{ p.brandName }}</strong></a></td>
            <td>{{ p.planName }}</td>
            <td>{{ p.billingLabel }}</td>
            <td class="tabular-nums"><strong>¥{{ p.priceCny }}</strong></td>
            <td class="tabular-nums">
              <template v-if="'unitCost' in p">¥{{ (p as any).unitCost }}/GB</template>
              <template v-else-if="p.effectiveMonthlyCny !== null">¥{{ p.effectiveMonthlyCny }}/月</template>
              <template v-else>—（非月重置）</template>
            </td>
            <td>{{ p.trafficRaw }}（{{ p.trafficResetRaw }}）</td>
            <td>
              <span v-if="p.planStatus === 'limited_time'" class="fc-r-warn">限时/限量</span>
              <span v-else class="fc-r-ok">常规记录</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.fc-rank-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 10px;
}
.fc-r-select {
  padding: 9px 12px;
  border-radius: 9px;
  border: 1px solid var(--fc-border);
  background: var(--fc-surface);
  font-size: 13.5px;
  color: var(--fc-ink);
}
.fc-rank-rule {
  font-size: 12.5px;
  color: var(--fc-muted);
  background: var(--fc-bg);
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid var(--fc-border);
  margin: 0 0 12px;
}
.fc-rank-table-wrap {
  overflow-x: auto;
}
.fc-rank-table {
  display: table !important;
  width: 100%;
  border-collapse: collapse;
}
.fc-r-warn {
  background: var(--fc-warn-bg);
  color: var(--fc-warn-fg);
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 700;
}
.fc-r-ok {
  background: var(--fc-info-bg);
  color: var(--fc-info-fg);
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 600;
}
</style>
