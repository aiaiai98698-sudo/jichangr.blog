<script setup lang="ts">
import { ref, computed } from 'vue'
import { ALL_BRANDS, ALL_AVAILABILITY } from '../../utils/data'

const targetPlatform = ref('ChatGPT')
const onlyMeasured = ref(false)

const platforms = ['ChatGPT', 'Claude', 'Gemini', 'Netflix', 'Disney+', 'YouTube', 'TikTok']

const rows = computed(() => {
  return ALL_BRANDS.filter((b) => b.recordStatus !== 'historical').map((b) => {
    const measuredRec = ALL_AVAILABILITY.find((a) => a.brandSlug === b.slug)
    let statusLabel = '未提供实测（Not Tested / Unknown）'
    let detail = '无统一逐项实测截图；仅凭资料摘要不能断定长期解锁。'
    let isMeasured = false

    if (measuredRec) {
      const keyMap: Record<string, string> = { ChatGPT: 'OpenAI / ChatGPT', Claude: 'Claude', Gemini: 'Gemini', Netflix: 'Netflix', 'Disney+': 'Disney+', YouTube: 'YouTube', TikTok: 'TikTok' }
      const pInfo = (measuredRec.platforms as any)[keyMap[targetPlatform.value]]
      if (pInfo && pInfo.status !== 'not_tested' && pInfo.status !== 'user_supplied') {
        isMeasured = true
        statusLabel = `实测记录（${measuredRec.testedAt}）`
        detail = pInfo.detail
      } else if (pInfo) {
        statusLabel = '截图未测该项'
        detail = pInfo.detail
      }
    } else if (b.aiStreamingVendorNote.supported.some((x) => x.includes(targetPlatform.value))) {
      statusLabel = '用户/品牌资料记载支持（未独立实测）'
      detail = '来源为文本资料汇总，缺少本平台实测截图。'
    } else if (b.aiStreamingVendorNote.conditional.some((x) => x.includes(targetPlatform.value))) {
      statusLabel = '资料记载视节点而定'
      detail = '需根据具体地区节点筛选并受平台风控影响。'
    }

    return { brand: b, isMeasured, statusLabel, detail }
  }).filter((r) => !onlyMeasured.value || r.isMeasured)
})
</script>

<template>
  <div class="fc-tool-panel">
    <div class="fc-as-bar">
      <label class="fc-field">
        <span>选择目标 AI 或流媒体平台</span>
        <select v-model="targetPlatform">
          <option v-for="p in platforms" :key="p" :value="p">{{ p }}</option>
        </select>
      </label>
      <label class="fc-check">
        <input v-model="onlyMeasured" type="checkbox" />
        <span>仅显示有原始实测截图的品牌</span>
      </label>
    </div>

    <p class="fc-tool-note">
      真实性提示：流媒体与 AI 访问高度受落地 IP、账号地区、测试时间与平台风控策略制约；未测状态绝不自动判定为可用。
    </p>

    <div v-if="rows.length === 0" class="fc-tool-empty">
      当前已归档的原始解锁截图尚未覆盖该平台，请取消勾选「仅显示有原始实测截图」查看品牌文本记录。
    </div>

    <div v-else class="fc-as-list">
      <div v-for="r in rows" :key="r.brand.slug" class="fc-as-row">
        <div>
          <a :href="r.brand.reviewUrl"><strong>{{ r.brand.name }}</strong></a>
          <p class="fc-as-detail">{{ r.detail }}</p>
        </div>
        <span class="fc-as-pill" :class="r.isMeasured ? 'is-measured' : 'is-note'">{{ r.statusLabel }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fc-tool-panel { background: var(--fc-bg); border: 1px solid var(--fc-border); border-radius: 16px; padding: 20px; margin: 16px 0; }
.fc-as-bar { display: flex; flex-wrap: wrap; gap: 14px; align-items: flex-end; margin-bottom: 10px; }
.fc-field { display: flex; flex-direction: column; gap: 5px; font-size: 13px; font-weight: 700; min-width: 220px; }
.fc-field select { padding: 9px 10px; border-radius: 9px; border: 1px solid var(--fc-border); background: var(--fc-surface); font-size: 13.5px; }
.fc-check { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; padding-bottom: 8px; cursor: pointer; }
.fc-tool-note { font-size: 12.5px; color: var(--fc-muted); margin-bottom: 12px; }
.fc-tool-empty { padding: 22px; text-align: center; border: 1px dashed var(--fc-border); border-radius: 12px; }
.fc-as-list { display: flex; flex-direction: column; gap: 8px; max-height: 460px; overflow-y: auto; }
.fc-as-row { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; background: var(--fc-surface); border: 1px solid var(--fc-border); border-radius: 12px; padding: 12px 14px; }
.fc-as-detail { margin: 4px 0 0; font-size: 12.5px; color: var(--fc-muted); }
.fc-as-pill { font-size: 11.5px; font-weight: 700; padding: 3px 9px; border-radius: 999px; white-space: nowrap; }
.is-measured { background: var(--fc-ok-bg); color: var(--fc-ok-fg); }
.is-note { background: var(--fc-neutral-bg); color: var(--fc-neutral-fg); }
</style>
