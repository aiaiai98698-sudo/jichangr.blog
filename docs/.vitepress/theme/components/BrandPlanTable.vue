<script setup lang="ts">
import { computed } from 'vue'
import { getPlansByBrand, formatDataStatusLabel } from '../utils/data'

const props = defineProps<{
  slug: string
  includeHistorical?: boolean
}>()

const rows = computed(() => {
  const list = getPlansByBrand(props.slug)
  if (props.includeHistorical !== false) return list
  return list.filter((p) => p.planStatus !== 'historical')
})
</script>

<template>
  <div class="fc-plan-table-wrap">
    <table class="fc-plan-table">
      <thead>
        <tr>
          <th>套餐名称</th>
          <th>计费方式</th>
          <th>实付价格</th>
          <th>折合月价</th>
          <th>流量额度</th>
          <th>重置周期</th>
          <th>状态标记</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="p in rows" :key="p.planId">
          <td><strong>{{ p.planName }}</strong></td>
          <td>{{ p.billingLabel }}</td>
          <td class="tabular-nums">
            <template v-if="p.priceCny !== null"><strong>¥{{ p.priceCny }}</strong></template>
            <template v-else>未提供完整表</template>
          </td>
          <td class="tabular-nums">
            <template v-if="p.effectiveMonthlyCny !== null">¥{{ p.effectiveMonthlyCny }}/月</template>
            <template v-else>{{ p.entrySpecText || '—' }}</template>
          </td>
          <td class="tabular-nums">{{ p.trafficRaw }}</td>
          <td>{{ p.trafficResetRaw }}</td>
          <td>{{ formatDataStatusLabel(p.planStatus) }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.fc-plan-table-wrap { overflow-x: auto; margin: 14px 0; }
.fc-plan-table { display: table !important; width: 100%; border-collapse: collapse; }
</style>
