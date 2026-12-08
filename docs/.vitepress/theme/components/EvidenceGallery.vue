<script setup lang="ts">
import { ref, computed } from 'vue'
import { ALL_EVIDENCE, type EvidenceRecord } from '../utils/data'

const props = defineProps<{
  brandSlug?: string
  defaultBatch?: string
}>()

const batchFilter = ref(props.defaultBatch || 'all')
const query = ref('')
const activeItem = ref<EvidenceRecord | null>(null)

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return ALL_EVIDENCE.filter((ev) => {
    if (props.brandSlug && ev.brandSlug !== props.brandSlug) return false
    if (batchFilter.value !== 'all' && ev.batch !== batchFilter.value) return false
    if (q) {
      const hay = `${ev.brandName} ${ev.title} ${ev.protocolObserved} ${ev.backend}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
})
</script>

<template>
  <div class="fc-ev-wrap">
    <div v-if="!brandSlug" class="fc-ev-controls">
      <input
        v-model="query"
        type="search"
        class="fc-ev-input"
        placeholder="检索品牌、协议（Shadowsocks / VLESS / AnyTLS）或测试节点..."
        aria-label="搜索测试证据"
      />
      <select v-model="batchFilter" class="fc-ev-select" aria-label="按批次筛选">
        <option value="all">全部批次（24张原图）</option>
        <option value="2026-08-19">2026-08-19 光速云三网与解锁（5张）</option>
        <option value="2026-08-11">2026-08-11 16品牌批次（16张）</option>
        <option value="2026-07">2026-07 微风/无忧补档（3张）</option>
      </select>
    </div>

    <div class="fc-ev-summary tabular-nums">
      当前展示 <strong>{{ filtered.length }}</strong> 份只读原始测试截图（均保留原始时间戳、工具与异常节点，未裁切改写）
    </div>

    <div v-if="filtered.length === 0" class="fc-ev-empty">
      暂无匹配该条件的测试证据。
    </div>

    <div v-else class="fc-ev-grid">
      <article v-for="ev in filtered" :key="ev.evidenceId" class="fc-ev-card">
        <div class="fc-ev-head">
          <span class="fc-ev-batch tabular-nums">{{ ev.batch }}</span>
          <span class="fc-ev-status">measured · {{ ev.reviewStatus }}</span>
        </div>
        <h3 class="fc-ev-title">{{ ev.title }}</h3>
        <div class="fc-ev-meta">
          <div><span>品牌：</span><a :href="`/research/${ev.brandSlug}/`">{{ ev.brandName }}</a></div>
          <div><span>测试时间：</span><span class="tabular-nums">{{ ev.testedAt }}</span></div>
          <div><span>测试环境：</span>{{ ev.backend }}</div>
          <div><span>图中协议：</span><code>{{ ev.protocolObserved }}</code></div>
        </div>

        <button type="button" class="fc-ev-thumb-btn" @click="activeItem = ev" :aria-label="`放大查看 ${ev.title}`">
          <img :src="ev.imagePath" :alt="`${ev.brandName} ${ev.batch} 原始测试截图，含节点协议与延迟吞吐结果`" width="1200" height="720" loading="lazy" />
          <span class="fc-ev-zoom-tip">点击查看大图与原始细节</span>
        </button>

        <p class="fc-ev-caption">{{ ev.caption }}</p>
        <ul v-if="ev.observations.length" class="fc-ev-obs">
          <li v-for="(obs, idx) in ev.observations" :key="idx">{{ obs }}</li>
        </ul>
      </article>
    </div>

    <Teleport to="body">
      <div v-if="activeItem" class="fc-lightbox" role="dialog" aria-modal="true" @click.self="activeItem = null">
        <div class="fc-lightbox-card">
          <div class="fc-lightbox-bar">
            <strong>{{ activeItem.title }}</strong>
            <button type="button" class="fc-btn fc-btn-outline" @click="activeItem = null">关闭</button>
          </div>
          <div class="fc-lightbox-img-wrap">
            <img :src="activeItem.imagePath" :alt="activeItem.title" />
          </div>
          <p class="fc-lightbox-foot">
            测试时间：{{ activeItem.testedAt }} ｜ 后端：{{ activeItem.backend }} ｜ 工具：{{ activeItem.toolFamily }} ｜ 原文件：{{ activeItem.originalFile }}
          </p>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.fc-ev-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 12px;
}
.fc-ev-input {
  flex: 1 1 240px;
  padding: 9px 12px;
  border-radius: 9px;
  border: 1px solid var(--fc-border);
  background: var(--fc-surface);
  font-size: 13.5px;
}
.fc-ev-select {
  padding: 9px 12px;
  border-radius: 9px;
  border: 1px solid var(--fc-border);
  background: var(--fc-surface);
  font-size: 13.5px;
}
.fc-ev-summary {
  font-size: 13px;
  color: var(--fc-muted);
  margin-bottom: 14px;
}
.fc-ev-empty {
  padding: 28px;
  text-align: center;
  border: 1px dashed var(--fc-border);
  border-radius: 12px;
}
.fc-ev-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
.fc-ev-card {
  background: var(--fc-bg);
  border: 1px solid var(--fc-border);
  border-radius: 14px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.fc-ev-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
}
.fc-ev-batch {
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--fc-observatory);
  color: #8DE0F5;
  font-weight: 700;
}
.fc-ev-status {
  color: var(--fc-warn-fg);
  background: var(--fc-warn-bg);
  padding: 2px 8px;
  border-radius: 999px;
  font-weight: 600;
}
.fc-ev-title {
  margin: 0 !important;
  font-size: 15px !important;
}
.fc-ev-meta {
  font-size: 12.5px;
  color: var(--fc-ink);
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.fc-ev-meta span {
  color: var(--fc-muted);
}
.fc-ev-thumb-btn {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: 1px solid var(--fc-border);
  border-radius: 10px;
  overflow: hidden;
  background: #FFFFFF;
  cursor: zoom-in;
}
.fc-ev-thumb-btn img {
  display: block;
  width: 100%;
  max-height: 280px;
  object-fit: cover;
  object-position: top;
}
.fc-ev-zoom-tip {
  display: block;
  padding: 6px 10px;
  font-size: 12px;
  font-weight: 600;
  color: var(--fc-brand-dark);
  background: var(--fc-mist);
}
.fc-ev-caption {
  margin: 0;
  font-size: 12.5px;
  color: var(--fc-muted);
}
.fc-ev-obs {
  margin: 0;
  padding-left: 18px;
  font-size: 12.5px;
  color: var(--fc-ink);
}
.fc-lightbox {
  position: fixed;
  inset: 0;
  background: rgba(15, 30, 38, 0.8);
  z-index: 120;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}
.fc-lightbox-card {
  width: 100%;
  max-width: 980px;
  max-height: 92vh;
  background: var(--fc-surface);
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.fc-lightbox-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid var(--fc-border);
}
.fc-lightbox-img-wrap {
  overflow: auto;
  padding: 16px;
  background: #F3F6F8;
  text-align: center;
}
.fc-lightbox-img-wrap img {
  max-width: 100%;
  height: auto;
  border-radius: 8px;
}
.fc-lightbox-foot {
  margin: 0;
  padding: 10px 16px;
  font-size: 12px;
  color: var(--fc-muted);
  border-top: 1px solid var(--fc-border);
}
@media (max-width: 780px) {
  .fc-ev-grid {
    grid-template-columns: 1fr;
  }
}
</style>
