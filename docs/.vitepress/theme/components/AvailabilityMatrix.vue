<script setup lang="ts">
import { computed } from 'vue'
import { ALL_AVAILABILITY } from '../utils/data'

const props = defineProps<{ brandSlug?: string }>()

const records = computed(() => {
  if (!props.brandSlug) return ALL_AVAILABILITY
  return ALL_AVAILABILITY.filter((a) => a.brandSlug === props.brandSlug)
})

function statusText(st: string): { label: string; cls: string } {
  if (st === 'verified') return { label: '截图多数解锁', cls: 'st-ok' }
  if (st === 'partial') return { label: '分地区/条件解锁', cls: 'st-warn' }
  if (st === 'user_supplied') return { label: '资料记载支持（该图未测）', cls: 'st-info' }
  return { label: '该批次未测试 (Not Tested)', cls: 'st-muted' }
}
</script>

<template>
  <div v-if="records.length > 0" class="fc-avail-wrap">
    <div v-for="rec in records" :key="rec.brandSlug" class="fc-observatory">
      <div class="fc-observatory-header">
        <div>
          <h3 class="fc-observatory-title">
            Service Availability Matrix · {{ rec.brandName }} 流媒体与 AI 实测解锁矩阵
          </h3>
          <div class="fc-observatory-meta">
            测试日期：<span class="tabular-nums">{{ rec.testedAt }}</span> · 环境：{{ rec.conditions }}
          </div>
        </div>
        <span class="fc-obs-badge">MEASURED · 原始截图可追溯</span>
      </div>

      <div class="fc-avail-grid">
        <div v-for="(val, key) in rec.platforms" :key="key" class="fc-avail-card">
          <div class="fc-avail-top">
            <strong>{{ key }}</strong>
            <span class="fc-avail-pill" :class="statusText(val.status).cls">{{ statusText(val.status).label }}</span>
          </div>
          <p class="fc-avail-detail">{{ val.detail }}</p>
        </div>
      </div>

      <div class="fc-obs-caveat">
        说明：流媒体与 AI 解锁状态随落地 IP 策略、平台风控与运营商通道动态变化；“仅APP”或“送中(CN)”均按原始测试截图如实披露。
      </div>
    </div>
  </div>
</template>

<style scoped>
.fc-avail-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}
.fc-avail-card {
  background: var(--fc-observatory-surface);
  border: 1px solid var(--fc-observatory-border);
  border-radius: 12px;
  padding: 12px 14px;
}
.fc-avail-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
  font-size: 13.5px;
}
.fc-avail-pill {
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
}
.st-ok { background: rgba(19, 111, 72, 0.35); color: #8EF0C0; }
.st-warn { background: rgba(235, 141, 110, 0.25); color: #FBC7B6; }
.st-info { background: rgba(23, 108, 131, 0.35); color: #8DE0F5; }
.st-muted { background: rgba(255, 255, 255, 0.08); color: #A6BDC6; }
.fc-avail-detail {
  margin: 0;
  font-size: 12.5px;
  color: #C4D9E0;
  line-height: 1.55;
}
@media (max-width: 860px) {
  .fc-avail-grid {
    grid-template-columns: 1fr;
  }
}
</style>
