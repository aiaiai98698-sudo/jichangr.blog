<script setup lang="ts">
import { ref, computed } from 'vue'
import { ALL_COMPATIBILITY, ALL_BRANDS, formatCompatibilityLabel } from '../utils/data'

const selectedBrand = ref('all')
const selectedClient = ref('all')
const selectedStatus = ref('all')

const clientsList = [
  { id: 'clash-verge-rev', name: 'Clash Verge Rev' },
  { id: 'shadowrocket', name: 'Shadowrocket' },
  { id: 'v2rayn', name: 'v2rayN' },
  { id: 'v2rayng', name: 'v2rayNG' },
  { id: 'flclash', name: 'FlClash' },
  { id: 'stash', name: 'Stash' },
  { id: 'hiddify', name: 'Hiddify' },
  { id: 'openclash', name: 'OpenClash' }
]

const rows = computed(() => {
  return ALL_COMPATIBILITY.filter((r) => {
    if (selectedBrand.value !== 'all' && r.slug !== selectedBrand.value) return false
    if (selectedClient.value !== 'all' && r.clientId !== selectedClient.value) return false
    if (selectedStatus.value !== 'all' && r.compatibilityStatus !== selectedStatus.value) return false
    return true
  })
})
</script>

<template>
  <div class="fc-compat-box">
    <div class="fc-compat-filters">
      <select v-model="selectedBrand" class="fc-c-select" aria-label="按品牌筛选">
        <option value="all">全部 33 家品牌</option>
        <option v-for="b in ALL_BRANDS" :key="b.slug" :value="b.slug">{{ b.name }}</option>
      </select>
      <select v-model="selectedClient" class="fc-c-select" aria-label="按客户端筛选">
        <option value="all">全部核心客户端</option>
        <option v-for="c in clientsList" :key="c.id" :value="c.id">{{ c.name }}</option>
      </select>
      <select v-model="selectedStatus" class="fc-c-select" aria-label="按兼容状态筛选">
        <option value="all">全部 7 态状态</option>
        <option value="vendor_supported">品牌资料明确支持</option>
        <option value="conditional">条件性兼容</option>
        <option value="proprietary_only">专属客户端方式</option>
        <option value="unsupported">已明确不支持</option>
        <option value="not_tested">尚未测试</option>
        <option value="unknown">未知或待核实</option>
      </select>
    </div>

    <div class="fc-compat-count tabular-nums">共显示 {{ rows.length }} 条兼容性关系记录（未知与未测试状态不标记为绿色支持）</div>

    <div v-if="rows.length === 0" class="fc-compat-empty">
      暂无匹配该筛选组合的记录，请放宽状态或客户端条件。
    </div>

    <div v-else class="fc-compat-table-wrap">
      <table class="fc-compat-table">
        <thead>
          <tr>
            <th>品牌</th>
            <th>客户端</th>
            <th>支持平台 / 内核</th>
            <th>兼容状态</th>
            <th>前提条件与数据依据</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in rows.slice(0, 80)" :key="r.compatId">
            <td><a :href="`/research/${r.slug}/`"><strong>{{ r.brandName }}</strong></a></td>
            <td><a :href="`/clients/${r.clientId}/`">{{ r.clientName }}</a></td>
            <td>{{ r.platforms.join(', ') }} · <code>{{ r.coreId }}</code></td>
            <td>
              <span class="fc-st-pill" :class="`tone-${formatCompatibilityLabel(r.compatibilityStatus).tone}`">
                {{ formatCompatibilityLabel(r.compatibilityStatus).text }}
              </span>
            </td>
            <td class="fc-cond-cell">{{ r.conditions }} <small>({{ r.checkedAt }})</small></td>
          </tr>
        </tbody>
      </table>
      <p v-if="rows.length > 80" class="fc-compat-more">
        当前共 {{ rows.length }} 条，表格已截取前 80 条展示，请选择具体品牌或客户端缩小范围。
      </p>
    </div>
  </div>
</template>

<style scoped>
.fc-compat-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 12px;
}
.fc-c-select {
  padding: 9px 12px;
  border-radius: 9px;
  border: 1px solid var(--fc-border);
  background: var(--fc-surface);
  font-size: 13.5px;
  color: var(--fc-ink);
}
.fc-compat-count {
  font-size: 13px;
  color: var(--fc-muted);
  margin-bottom: 10px;
}
.fc-compat-empty {
  padding: 28px;
  text-align: center;
  border: 1px dashed var(--fc-border);
  border-radius: 12px;
  color: var(--fc-muted);
}
.fc-compat-table-wrap {
  overflow-x: auto;
}
.fc-compat-table {
  display: table !important;
  width: 100%;
  border-collapse: collapse;
}
.fc-cond-cell {
  white-space: normal !important;
  min-width: 240px;
  font-size: 12.5px;
}
.fc-st-pill {
  display: inline-block;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
}
.tone-success { background: var(--fc-ok-bg); color: var(--fc-ok-fg); }
.tone-info { background: var(--fc-info-bg); color: var(--fc-info-fg); }
.tone-warn { background: var(--fc-warn-bg); color: var(--fc-warn-fg); }
.tone-danger { background: var(--fc-danger-bg); color: var(--fc-danger-fg); }
.tone-muted { background: var(--fc-neutral-bg); color: var(--fc-neutral-fg); }
.fc-compat-more {
  font-size: 12.5px;
  color: var(--fc-muted);
  margin-top: 8px;
}
</style>
