<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { ALL_COMPATIBILITY, ALL_PLATFORMS, formatCompatibilityLabel } from '../../utils/data'

const selectedOs = ref('windows')
const selectedClient = ref('clash-verge-rev')
const onlySupported = ref(false)

onMounted(() => {
  if (typeof window === 'undefined') return
  const params = new URLSearchParams(window.location.search)
  const osParam = params.get('os')
  if (osParam && ALL_PLATFORMS.some((p) => p.platformId === osParam)) {
    selectedOs.value = osParam
    onOsChange()
  }
  const clientParam = params.get('client')
  if (clientParam && clientOptions.value.some((c) => c.id === clientParam)) {
    selectedClient.value = clientParam
  }
})

const platformOptions = ALL_PLATFORMS
const clientOptions = computed(() => {
  const map: Record<string, { id: string; name: string }[]> = {
    windows: [
      { id: 'clash-verge-rev', name: 'Clash Verge Rev' },
      { id: 'v2rayn', name: 'v2rayN' },
      { id: 'flclash', name: 'FlClash' },
      { id: 'hiddify', name: 'Hiddify' }
    ],
    macos: [
      { id: 'clash-verge-rev', name: 'Clash Verge Rev' },
      { id: 'flclash', name: 'FlClash' },
      { id: 'stash', name: 'Stash' },
      { id: 'v2rayn', name: 'v2rayN' }
    ],
    android: [
      { id: 'flclash', name: 'FlClash' },
      { id: 'v2rayng', name: 'v2rayNG' },
      { id: 'hiddify', name: 'Hiddify' }
    ],
    ios: [
      { id: 'shadowrocket', name: 'Shadowrocket (小火箭)' },
      { id: 'stash', name: 'Stash' },
      { id: 'hiddify', name: 'Hiddify' }
    ],
    linux: [
      { id: 'clash-verge-rev', name: 'Clash Verge Rev' },
      { id: 'flclash', name: 'FlClash' },
      { id: 'v2rayn', name: 'v2rayN' }
    ],
    openwrt: [
      { id: 'openclash', name: 'OpenClash' }
    ]
  }
  return map[selectedOs.value] || map.windows
})

function onOsChange() {
  const opts = clientOptions.value
  if (!opts.some((c) => c.id === selectedClient.value)) {
    selectedClient.value = opts[0]?.id || 'clash-verge-rev'
  }
}

const results = computed(() => {
  return ALL_COMPATIBILITY.filter((r) => {
    if (r.clientId !== selectedClient.value) return false
    if (onlySupported.value && r.compatibilityStatus !== 'vendor_supported' && r.compatibilityStatus !== 'verified') {
      return false
    }
    return true
  })
})

const compareHref = computed(() => {
  const top3 = Array.from(new Set(results.value.map((r) => r.slug))).slice(0, 3)
  return top3.length > 0 ? `/tools/brand-compare/?brands=${top3.join(',')}` : '/tools/brand-compare/'
})
</script>

<template>
  <div class="fc-tool-panel">
    <div class="fc-tool-bar">
      <label class="fc-field">
        <span>1. 选择操作系统</span>
        <select v-model="selectedOs" @change="onOsChange">
          <option v-for="p in platformOptions" :key="p.platformId" :value="p.platformId">{{ p.name }}</option>
        </select>
      </label>
      <label class="fc-field">
        <span>2. 选择第三方客户端</span>
        <select v-model="selectedClient">
          <option v-for="c in clientOptions" :key="c.id" :value="c.id">{{ c.name }}</option>
        </select>
      </label>
      <label class="fc-check-field">
        <input v-model="onlySupported" type="checkbox" />
        <span>仅看品牌资料明确支持</span>
      </label>
    </div>

    <div class="fc-tool-note">
      提示：本工具仅依据公开资料与归档矩阵查询，不采集任何私人订阅链接或账户令牌。未知状态绝不标绿。
      <a v-if="results.length > 0" :href="compareHref" style="margin-left: 10px; font-weight: 700">
        带前 {{ Math.min(3, results.length) }} 项筛选品牌进入三方横评 →
      </a>
    </div>

    <div v-if="results.length === 0" class="fc-tool-empty">
      当前筛选条件下暂无匹配结果（部分客户端仅针对全部品牌返回条件性/未测试状态）。请取消勾选「仅看明确支持」以查看条件性或专属客户端限制。
    </div>

    <div v-else class="fc-tool-list">
      <div v-for="r in results" :key="r.compatId" class="fc-tool-row">
        <div>
          <a :href="`/research/${r.slug}/`"><strong>{{ r.brandName }}</strong></a>
          <span class="fc-row-meta"> · 协议背景：{{ r.protocolContext }}</span>
          <p class="fc-row-cond">{{ r.conditions }}</p>
        </div>
        <span class="fc-pill" :class="`tone-${formatCompatibilityLabel(r.compatibilityStatus).tone}`">
          {{ formatCompatibilityLabel(r.compatibilityStatus).text }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fc-tool-panel { background: var(--fc-bg); border: 1px solid var(--fc-border); border-radius: 16px; padding: 20px; margin: 16px 0; }
.fc-tool-bar { display: flex; flex-wrap: wrap; gap: 14px; align-items: flex-end; margin-bottom: 12px; }
.fc-field { display: flex; flex-direction: column; gap: 5px; font-size: 13px; font-weight: 700; color: var(--fc-ink); min-width: 190px; }
.fc-field select { padding: 9px 12px; border-radius: 9px; border: 1px solid var(--fc-border); background: var(--fc-surface); font-size: 13.5px; }
.fc-check-field { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; cursor: pointer; padding-bottom: 8px; }
.fc-tool-note { font-size: 12.5px; color: var(--fc-muted); margin-bottom: 14px; }
.fc-tool-empty { padding: 24px; text-align: center; border: 1px dashed var(--fc-border); border-radius: 12px; color: var(--fc-muted); }
.fc-tool-list { display: flex; flex-direction: column; gap: 10px; max-height: 520px; overflow-y: auto; }
.fc-tool-row { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; padding: 12px 14px; background: var(--fc-surface); border: 1px solid var(--fc-border); border-radius: 12px; }
.fc-row-meta { font-size: 12px; color: var(--fc-muted); }
.fc-row-cond { margin: 4px 0 0; font-size: 12.5px; color: var(--fc-ink); }
.fc-pill { padding: 3px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; white-space: nowrap; }
.tone-success { background: var(--fc-ok-bg); color: var(--fc-ok-fg); }
.tone-info { background: var(--fc-info-bg); color: var(--fc-info-fg); }
.tone-warn { background: var(--fc-warn-bg); color: var(--fc-warn-fg); }
.tone-danger { background: var(--fc-danger-bg); color: var(--fc-danger-fg); }
.tone-muted { background: var(--fc-neutral-bg); color: var(--fc-neutral-fg); }
</style>
