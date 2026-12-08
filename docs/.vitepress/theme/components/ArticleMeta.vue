<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import { SITE_CONFIG } from '../../config/site'
import { formatDataStatusLabel } from '../utils/data'

const { frontmatter } = useData()

function formatDate(val: unknown): string {
  if (!val) return '2026-12-08'
  if (val instanceof Date && !Number.isNaN(val.getTime())) {
    return val.toISOString().slice(0, 10)
  }
  const s = String(val).trim()
  const m = s.match(/^(\d{4}-\d{2}-\d{2})/)
  return m ? m[1] : s
}

const editor = computed(() => frontmatter.value.editor || SITE_CONFIG.defaultEditor)
const publishedAt = computed(() => formatDate(frontmatter.value.publishedAt))
const updatedAt = computed(() => formatDate(frontmatter.value.updatedAt))
const checkedAt = computed(() => formatDate(frontmatter.value.checkedAt))
const dataStatus = computed(() => frontmatter.value.dataStatus || '')
</script>

<template>
  <div class="fc-article-meta" data-pagefind-ignore>
    <span>编辑：<strong>{{ editor }}</strong></span>
    <span>发布：<time class="tabular-nums">{{ publishedAt }}</time></span>
    <span>更新：<time class="tabular-nums">{{ updatedAt }}</time></span>
    <span>数据核实：<time class="tabular-nums">{{ checkedAt }}</time></span>
    <span v-if="dataStatus" class="fc-meta-pill">{{ formatDataStatusLabel(dataStatus) }}</span>
  </div>
</template>

<style scoped>
.fc-article-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 18px;
  padding: 10px 14px;
  margin-bottom: 22px;
  border-radius: 10px;
  background: var(--fc-bg);
  border: 1px solid var(--fc-border);
  font-size: 12.5px;
  color: var(--fc-muted);
}
.fc-meta-pill {
  padding: 2px 9px;
  border-radius: 999px;
  background: var(--fc-mist);
  color: var(--fc-brand-dark);
  font-weight: 700;
}
</style>
