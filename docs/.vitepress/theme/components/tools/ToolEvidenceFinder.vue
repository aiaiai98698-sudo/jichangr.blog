<script setup lang="ts">
import { ref, computed } from 'vue'
import { ALL_EVIDENCE, ALL_PERF_TEXT_20261019 } from '../../utils/data'

const brandKeyword = ref('')
const sourceType = ref<'all' | 'measured_img' | 'user_text_1019'>('all')

const imgHits = computed(() => {
  if (sourceType.value === 'user_text_1019') return []
  const q = brandKeyword.value.trim().toLowerCase()
  return ALL_EVIDENCE.filter((e) => {
    if (!q) return true
    return `${e.brandName} ${e.batch} ${e.protocolObserved} ${e.backend}`.toLowerCase().includes(q)
  })
})

const textHits = computed(() => {
  if (sourceType.value === 'measured_img') return []
  const q = brandKeyword.value.trim().toLowerCase()
  return ALL_PERF_TEXT_20261019.filter((t) => {
    if (!q) return true
    return t.brandName.toLowerCase().includes(q)
  })
})
</script>

<template>
  <div class="fc-tool-panel">
    <div class="fc-ef-bar">
      <input
        v-model="brandKeyword"
        type="search"
        placeholder="输入品牌名、批次日期（2026-08-19 / 2026-08-11）或协议（VLESS / SS / AnyTLS）..."
        aria-label="证据检索词"
      />
      <select v-model="sourceType" aria-label="证据来源类型">
        <option value="all">全部来源（截图 + 历史文字）</option>
        <option value="measured_img">仅看原始实测截图（24张）</option>
        <option value="user_text_1019">仅看 2026-10-19 历史文字记录（16家）</option>
      </select>
    </div>

    <div v-if="imgHits.length === 0 && textHits.length === 0" class="fc-tool-empty">
      未找到匹配「{{ brandKeyword }}」的实测截图或文字证据记录。
    </div>

    <div v-else class="fc-ef-results">
      <div v-for="e in imgHits" :key="e.evidenceId" class="fc-ef-row">
        <div>
          <span class="fc-ef-tag is-img">原始截图 · {{ e.batch }}</span>
          <a :href="`/research/${e.brandSlug}/`"><strong>{{ e.brandName }}</strong></a> — {{ e.title }}
          <div class="fc-ef-sub">时间：{{ e.testedAt }} ｜ 后端：{{ e.backend }} ｜ 协议：{{ e.protocolObserved }}</div>
        </div>
        <a :href="e.imagePath" target="_blank" rel="noopener" class="fc-btn fc-btn-outline fc-ef-btn">查看原图</a>
      </div>

      <div v-for="t in textHits" :key="t.slug" class="fc-ef-row">
        <div>
          <span class="fc-ef-tag is-txt">历史文字 · {{ t.date }}</span>
          <a :href="`/research/${t.slug}/`"><strong>{{ t.brandName }}</strong></a> — 2026-10-19 历史文字测速记录
          <div class="fc-ef-sub">{{ t.condition }}</div>
        </div>
        <a :href="`/research/${t.slug}/`" class="fc-btn fc-btn-outline fc-ef-btn">查看档案</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fc-tool-panel { background: var(--fc-bg); border: 1px solid var(--fc-border); border-radius: 16px; padding: 20px; margin: 16px 0; }
.fc-ef-bar { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 14px; }
.fc-ef-bar input { flex: 1 1 260px; padding: 9px 12px; border-radius: 9px; border: 1px solid var(--fc-border); background: var(--fc-surface); font-size: 13.5px; }
.fc-ef-bar select { padding: 9px 10px; border-radius: 9px; border: 1px solid var(--fc-border); background: var(--fc-surface); font-size: 13.5px; }
.fc-tool-empty { padding: 22px; text-align: center; border: 1px dashed var(--fc-border); border-radius: 12px; }
.fc-ef-results { display: flex; flex-direction: column; gap: 8px; max-height: 460px; overflow-y: auto; }
.fc-ef-row { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 12px 14px; background: var(--fc-surface); border: 1px solid var(--fc-border); border-radius: 12px; }
.fc-ef-tag { display: inline-block; font-size: 11px; font-weight: 700; padding: 2px 7px; border-radius: 999px; margin-right: 8px; }
.is-img { background: var(--fc-ok-bg); color: var(--fc-ok-fg); }
.is-txt { background: var(--fc-warn-bg); color: var(--fc-warn-fg); }
.fc-ef-sub { font-size: 12px; color: var(--fc-muted); margin-top: 3px; }
.fc-ef-btn { padding: 6px 12px; font-size: 12.5px; white-space: nowrap; }
</style>
