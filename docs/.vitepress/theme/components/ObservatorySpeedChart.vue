<script setup lang="ts">
import { ref, computed } from 'vue'
import { ALL_PERF_TEXT_20261019 } from '../utils/data'

const props = defineProps<{
  defaultSlug?: string
  allowSwitch?: boolean
}>()

const activeSlug = ref(props.defaultSlug || 'guangsuyun')

const currentRecord = computed(() => {
  return ALL_PERF_TEXT_20261019.find((r) => r.slug === activeSlug.value) || ALL_PERF_TEXT_20261019[0]
})

const maxSpeed = computed(() => {
  const vals = currentRecord.value?.metrics.map((m) => m.downloadMbps) || [600]
  return Math.max(600, ...vals)
})
</script>

<template>
  <section v-if="currentRecord" class="fc-observatory" aria-label="Fusion Network Observatory 历史文字测速记录">
    <div class="fc-observatory-header">
      <div>
        <h3 class="fc-observatory-title">
          Fusion Network Observatory · {{ currentRecord.brandName }} 历史文字测速记录
        </h3>
        <div class="fc-observatory-meta">
          记录日期：<span class="tabular-nums">{{ currentRecord.date }}</span> · 条件：{{ currentRecord.condition }}
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <span class="fc-obs-badge is-warn">USER_SUPPLIED · 历史文字档案（非独立实测排名）</span>
        <select
          v-if="allowSwitch !== false"
          v-model="activeSlug"
          aria-label="切换查看历史文字记录品牌"
          style="background:#1B333E;color:#FAFCFD;border:1px solid #2C4A57;border-radius:8px;padding:5px 10px;font-size:12.5px"
        >
          <option v-for="item in ALL_PERF_TEXT_20261019" :key="item.slug" :value="item.slug">
            {{ item.brandName }}
          </option>
        </select>
      </div>
    </div>

    <div>
      <div v-for="m in currentRecord.metrics" :key="m.region" class="fc-obs-bar-row">
        <div><strong>{{ m.region }}</strong></div>
        <div class="fc-obs-bar-track">
          <div class="fc-obs-bar-fill" :style="{ width: `${Math.min(100, (m.downloadMbps / maxSpeed) * 100)}%` }" />
        </div>
        <div class="tabular-nums" style="text-align:right">
          {{ m.latencyMs }}ms · <strong>{{ m.downloadMbps }} Mbps</strong>
        </div>
      </div>
    </div>

    <div class="fc-obs-caveat">
      <strong>数据局限声明：</strong>以上数值摘自用户提供档案中的 <code>2026-10-19</code> 历史文字表（原文标注“非晚高峰”），未附原始测试工具与截图；不得当作本站独立实时性能或跨品牌排名依据。如需核查原始截图证据，请前往 <a href="/lab/" style="color:#8DE0F5">网络证据实验室</a>。
    </div>
  </section>
</template>
