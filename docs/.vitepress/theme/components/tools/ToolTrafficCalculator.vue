<script setup lang="ts">
import { ref, computed } from 'vue'

const devices = ref<number | string>(2)
const aiHoursDaily = ref<number | string>(2)
const hdVideoHoursDaily = ref<number | string>(1)
const uhdVideoHoursDaily = ref<number | string>(0.5)
const syncGbMonthly = ref<number | string>(15)
const multiplier = ref<number | string>(1)

const err = computed(() => {
  const vals = [devices.value, aiHoursDaily.value, hdVideoHoursDaily.value, uhdVideoHoursDaily.value, syncGbMonthly.value, multiplier.value]
  if (vals.some((v) => v === '' || v === null)) return '所有数值不能为空（无需求请填 0）。'
  const d = Number(devices.value)
  const m = Number(multiplier.value)
  if (Number.isNaN(d) || d < 1 || d > 50) return '设备数量须在 1–50 台之间。'
  if (Number.isNaN(m) || m < 1 || m > 10) return '流量倍率须在 1–10 倍之间。'
  if ([aiHoursDaily.value, hdVideoHoursDaily.value, uhdVideoHoursDaily.value, syncGbMonthly.value].some((v) => Number(v) < 0 || Number.isNaN(Number(v)))) {
    return '时长与同步容量不可为负数。'
  }
  return ''
})

const estimate = computed(() => {
  if (err.value) return null
  const d = Number(devices.value)
  const aiGb = Number(aiHoursDaily.value) * 0.12 * 30 * Math.min(d, 3)
  const hdGb = Number(hdVideoHoursDaily.value) * 1.8 * 30
  const uhdGb = Number(uhdVideoHoursDaily.value) * 6.5 * 30
  const sync = Number(syncGbMonthly.value)
  const rawTotal = aiGb + hdGb + uhdGb + sync
  const billedTotal = rawTotal * Number(multiplier.value)
  return {
    rawTotal: Math.round(rawTotal),
    billedTotal: Math.round(billedTotal),
    recommendedBuffer: Math.ceil((billedTotal * 1.2) / 10) * 10
  }
})
</script>

<template>
  <div class="fc-tool-panel">
    <div class="fc-tc-grid">
      <label class="fc-field"><span>同时使用设备数</span><input v-model="devices" type="number" min="1" max="50" /></label>
      <label class="fc-field"><span>日均 AI 办公/网页（小时）</span><input v-model="aiHoursDaily" type="number" min="0" max="24" step="0.5" /></label>
      <label class="fc-field"><span>日均 1080P 视频（小时）</span><input v-model="hdVideoHoursDaily" type="number" min="0" max="24" step="0.5" /></label>
      <label class="fc-field"><span>日均 4K 流媒体（小时）</span><input v-model="uhdVideoHoursDaily" type="number" min="0" max="24" step="0.5" /></label>
      <label class="fc-field"><span>每月大文件/代码同步（GB）</span><input v-model="syncGbMonthly" type="number" min="0" max="5000" /></label>
      <label class="fc-field"><span>假设节点流量倍率（x）</span><input v-model="multiplier" type="number" min="1" max="10" step="0.5" /></label>
    </div>

    <div v-if="err" class="fc-tool-err">{{ err }}</div>
    <div v-else-if="estimate" class="fc-tc-out">
      <div class="fc-tc-stat"><span>预估实际消耗流量</span><strong class="tabular-nums">{{ estimate.rawTotal }} GB/月</strong></div>
      <div class="fc-tc-stat"><span>按 {{ multiplier }}x 倍率折算扣费</span><strong class="tabular-nums">{{ estimate.billedTotal }} GB/月</strong></div>
      <div class="fc-tc-stat"><span>建议预留 20% 余量档位</span><strong class="tabular-nums">{{ estimate.recommendedBuffer }} GB/月</strong></div>
    </div>
    <div v-if="estimate && !err" class="fc-tc-next">
      <a :href="`/tools/budget-calculator/?gb=${estimate.recommendedBuffer}`" class="fc-btn fc-btn-primary">
        带着 {{ estimate.recommendedBuffer }} GB/月 需求一键筛选预算方案 →
      </a>
    </div>
    <p class="fc-tool-note">声明：本工具仅作个人消费前的理论估算，不代表任何机场后台真实计量，视频码率随平台编码差异波动较大。</p>
  </div>
</template>

<style scoped>
.fc-tool-panel { background: var(--fc-bg); border: 1px solid var(--fc-border); border-radius: 16px; padding: 20px; margin: 16px 0; }
.fc-tc-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-bottom: 14px; }
.fc-field { display: flex; flex-direction: column; gap: 5px; font-size: 13px; font-weight: 700; }
.fc-field input { padding: 9px 10px; border-radius: 9px; border: 1px solid var(--fc-border); background: var(--fc-surface); font-size: 13.5px; }
.fc-tool-err { padding: 12px; border-radius: 10px; background: var(--fc-danger-bg); color: var(--fc-danger-fg); font-size: 13px; font-weight: 600; }
.fc-tc-out { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-bottom: 10px; }
.fc-tc-stat { background: var(--fc-surface); border: 1px solid var(--fc-border); border-radius: 12px; padding: 14px; }
.fc-tc-stat span { display: block; font-size: 12px; color: var(--fc-muted); }
.fc-tc-stat strong { display: block; margin-top: 4px; font-size: 20px; color: var(--fc-brand-dark); }
.fc-tc-next { margin: 8px 0 12px; display: flex; flex-wrap: wrap; gap: 10px; }
.fc-tool-note { font-size: 12px; color: var(--fc-muted); margin: 0; }
@media (max-width: 720px) { .fc-tc-grid, .fc-tc-out { grid-template-columns: 1fr; } }
</style>
