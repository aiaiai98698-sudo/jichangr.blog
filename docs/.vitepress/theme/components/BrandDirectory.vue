<script setup lang="ts">
import { ref, computed } from 'vue'
import { ALL_BRANDS, getEvidenceByBrand } from '../utils/data'

const query = ref('')
const clientFilter = ref('all')
const statusFilter = ref('all')
const sortBy = ref<'commercial' | 'archive' | 'plans'>('commercial')
const showHistorical = ref(true)

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  let list = ALL_BRANDS.filter((b) => {
    if (!showHistorical.value && b.recordStatus === 'historical') return false
    if (statusFilter.value === 'commercial' && b.commercialOrder === null) return false
    if (statusFilter.value === 'has_table' && !b.hasCompletePlanTable) return false
    if (statusFilter.value === 'has_evidence' && getEvidenceByBrand(b.slug).length === 0) return false
    if (clientFilter.value === 'third_party' && b.thirdPartySubscription !== 'supported') return false
    if (clientFilter.value === 'proprietary' && b.clientMode !== 'proprietary') return false
    if (clientFilter.value === 'conditional' && b.thirdPartySubscription !== 'conditional') return false
    if (q) {
      const hay = `${b.name} ${b.aliases.join(' ')} ${b.routes.join(' ')} ${b.protocols.join(' ')}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })

  if (sortBy.value === 'archive') {
    list = [...list].sort((a, b) => a.origArchiveNum - b.origArchiveNum)
  } else if (sortBy.value === 'plans') {
    list = [...list].sort((a, b) => b.planCount - a.planCount)
  }
  return list
})

function resetFilters() {
  query.value = ''
  clientFilter.value = 'all'
  statusFilter.value = 'all'
  showHistorical.value = true
}
</script>

<template>
  <div class="fc-dir-wrap">
    <div class="fc-dir-controls">
      <input
        v-model="query"
        type="search"
        class="fc-dir-input"
        placeholder="搜索品牌名称、别名、协议（VLESS/Trojan）或线路（IEPL/IPLC）..."
        aria-label="搜索机场品牌"
      />
      <select v-model="clientFilter" class="fc-dir-select" aria-label="客户端方式筛选">
        <option value="all">客户端模式：全部</option>
        <option value="third_party">支持第三方订阅</option>
        <option value="proprietary">主打专属客户端</option>
        <option value="conditional">条件性/待核实冲突</option>
      </select>
      <select v-model="statusFilter" class="fc-dir-select" aria-label="档案状态筛选">
        <option value="all">档案范围：全部</option>
        <option value="commercial">14 家商业展示名单</option>
        <option value="has_table">含完整套餐价格表</option>
        <option value="has_evidence">含原始实测截图</option>
      </select>
      <select v-model="sortBy" class="fc-dir-select" aria-label="排序方式">
        <option value="commercial">排序：商业展示顺序</option>
        <option value="archive">排序：原始档案编号</option>
        <option value="plans">排序：套餐记录数量</option>
      </select>
      <label class="fc-dir-check">
        <input v-model="showHistorical" type="checkbox" />
        <span>显示 4 家历史档案</span>
      </label>
    </div>

    <div class="fc-dir-summary tabular-nums">
      当前匹配 <strong>{{ filtered.length }}</strong> / {{ ALL_BRANDS.length }} 家品牌档案
    </div>

    <div v-if="filtered.length === 0" class="fc-dir-empty">
      <p>没有符合当前筛选条件的品牌档案。</p>
      <button type="button" class="fc-btn fc-btn-outline" @click="resetFilters">重置筛选条件</button>
    </div>

    <div v-else class="fc-dir-grid">
      <article v-for="b in filtered" :key="b.brandId" class="fc-brand-card">
        <div class="fc-bc-top">
          <div class="fc-bc-title-row">
            <span class="fc-bc-dot" :style="{ background: b.accentColor }" />
            <h3><a :href="b.reviewUrl">{{ b.name }}</a></h3>
          </div>
          <span v-if="b.commercialOrder" class="fc-badge fc-badge-brand">商业序 #{{ b.commercialOrder }}</span>
          <span v-else-if="b.recordStatus === 'historical'" class="fc-badge fc-badge-warn">历史档案</span>
          <span v-else class="fc-badge fc-badge-neutral">收录档案</span>
        </div>

        <p class="fc-bc-summary">{{ b.summary }}</p>

        <div class="fc-bc-meta">
          <div><span>线路：</span>{{ b.routes.slice(0, 2).join(' · ') }}</div>
          <div><span>协议：</span>{{ b.protocols.join(' / ') }}</div>
          <div>
            <span>订阅模式：</span>
            <strong v-if="b.thirdPartySubscription === 'supported'">支持第三方订阅</strong>
            <strong v-else-if="b.thirdPartySubscription === 'conditional'">条件性/有冲突</strong>
            <strong v-else-if="b.thirdPartySubscription === 'unsupported'">仅专属客户端</strong>
            <span v-else>待核实</span>
          </div>
          <div>
            <span>套餐表：</span>{{ b.hasCompletePlanTable ? `${b.planCount} 档完整记录` : '仅入门规格（缺全表）' }}
            · <span>截图证据：</span>{{ getEvidenceByBrand(b.slug).length }} 张
          </div>
        </div>

        <div class="fc-bc-actions">
          <a :href="b.reviewUrl" class="fc-btn fc-btn-outline fc-sm-btn">深度评测</a>
          <a v-if="b.offerUrl" :href="b.offerUrl" class="fc-btn fc-btn-primary fc-sm-btn">转达入口</a>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.fc-dir-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding: 16px;
  background: var(--fc-bg);
  border: 1px solid var(--fc-border);
  border-radius: 14px;
  margin-bottom: 12px;
}
.fc-dir-input {
  flex: 1 1 260px;
  padding: 9px 12px;
  border-radius: 9px;
  border: 1px solid var(--fc-border);
  background: var(--fc-surface);
  font-size: 13.5px;
}
.fc-dir-select {
  padding: 9px 10px;
  border-radius: 9px;
  border: 1px solid var(--fc-border);
  background: var(--fc-surface);
  font-size: 13px;
  color: var(--fc-ink);
}
.fc-dir-check {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--fc-ink);
  cursor: pointer;
}
.fc-dir-summary {
  font-size: 13px;
  color: var(--fc-muted);
  margin-bottom: 14px;
}
.fc-dir-empty {
  padding: 36px 20px;
  text-align: center;
  border: 1px dashed var(--fc-border);
  border-radius: 14px;
  color: var(--fc-muted);
}
.fc-dir-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
.fc-brand-card {
  background: var(--fc-surface);
  border: 1px solid var(--fc-border);
  border-radius: 14px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
}
.fc-bc-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}
.fc-bc-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
}
.fc-bc-title-row h3 {
  margin: 0 !important;
  font-size: 16px !important;
}
.fc-bc-dot {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  flex-shrink: 0;
}
.fc-badge {
  font-size: 11.5px;
  font-weight: 700;
  padding: 2px 9px;
  border-radius: 999px;
  white-space: nowrap;
}
.fc-badge-brand {
  background: var(--fc-mist);
  color: var(--fc-brand-dark);
}
.fc-badge-warn {
  background: var(--fc-warn-bg);
  color: var(--fc-warn-fg);
}
.fc-badge-neutral {
  background: var(--fc-neutral-bg);
  color: var(--fc-neutral-fg);
}
.fc-bc-summary {
  margin: 0;
  font-size: 13px;
  color: var(--fc-muted);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.fc-bc-meta {
  font-size: 12.5px;
  color: var(--fc-ink);
  background: var(--fc-bg);
  padding: 10px 12px;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.fc-bc-meta span {
  color: var(--fc-muted);
}
.fc-bc-actions {
  display: flex;
  gap: 8px;
}
.fc-sm-btn {
  padding: 6px 12px;
  font-size: 12.5px;
}
@media (max-width: 768px) {
  .fc-dir-grid {
    grid-template-columns: 1fr;
  }
}
</style>
