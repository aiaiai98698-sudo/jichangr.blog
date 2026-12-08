<script setup lang="ts">
import { ref, computed } from 'vue'
import { ALL_PLATFORMS } from '../../utils/data'

const selectedDevices = ref<string[]>(['windows', 'ios'])
const needRouter = computed(() => selectedDevices.value.includes('openwrt'))
const needIosPaid = computed(() => selectedDevices.value.includes('ios'))

const checklist = computed(() => {
  if (selectedDevices.value.length === 0) return []
  const items: string[] = [
    `已选择 ${selectedDevices.value.length} 类终端设备，下单前请区分“不限设备安装”与“同时在线并发 IP 数限制”。`
  ]
  if (needRouter.value) {
    items.push('包含 OpenWrt 软路由：必须选择明确提供 Clash YAML 或 sing-box/Base64 第三方订阅的品牌，避免纯专属客户端品牌。')
  }
  if (needIosPaid.value) {
    items.push('包含 iPhone / iPad：第三方通用客户端（Shadowrocket/Stash/QX）通常需外区 App Store 账号购买，或选用 Hiddify / Streisand / Karing 等免费选项，或核对品牌自研客户端是否提供稳定 iOS 安装方式。')
  }
  if (selectedDevices.value.includes('macos')) {
    items.push('包含 macOS：下载桌面客户端前务必确认本机为 Apple Silicon (arm64) 还是 Intel (x86_64) 架构。')
  }
  if (selectedDevices.value.includes('linux')) {
    items.push('包含 Linux：确认是否需要无图形界面透明代理（v2rayA / sing-box），以及 DEB/RPM/AppImage 格式。')
  }
  items.push('若机场节点使用 VLESS 或 AnyTLS（如光速云部分节点），跨端客户端须统一使用 Mihomo、Xray 或 sing-box 较新内核，防止部分节点无法识别。')
  return items
})
</script>

<template>
  <div class="fc-tool-panel">
    <div class="fc-md-checks">
      <label v-for="p in ALL_PLATFORMS" :key="p.platformId" class="fc-md-chip">
        <input v-model="selectedDevices" type="checkbox" :value="p.platformId" />
        <span>{{ p.name }}</span>
      </label>
    </div>

    <div v-if="selectedDevices.length === 0" class="fc-tool-empty">
      请至少勾选 1 类设备以生成购买前核查清单（不自动替你指定单一品牌）。
    </div>

    <div v-else class="fc-md-result">
      <h4>多设备购买前必须核对的条件清单（{{ selectedDevices.length }} 类终端）</h4>
      <ul>
        <li v-for="(item, idx) in checklist" :key="idx">{{ item }}</li>
      </ul>
      <div class="fc-md-links">
        <a href="/compatibility/">前往兼容性矩阵筛选对应客户端支持 →</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fc-tool-panel { background: var(--fc-bg); border: 1px solid var(--fc-border); border-radius: 16px; padding: 20px; margin: 16px 0; }
.fc-md-checks { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 14px; }
.fc-md-chip { display: inline-flex; align-items: center; gap: 6px; padding: 8px 13px; background: var(--fc-surface); border: 1px solid var(--fc-border); border-radius: 10px; font-size: 13.5px; font-weight: 600; cursor: pointer; }
.fc-tool-empty { padding: 20px; text-align: center; border: 1px dashed var(--fc-border); border-radius: 12px; color: var(--fc-muted); }
.fc-md-result { background: var(--fc-surface); border: 1px solid var(--fc-border); border-radius: 12px; padding: 16px; }
.fc-md-result h4 { margin: 0 0 10px; color: var(--fc-brand-dark); }
.fc-md-links { margin-top: 10px; font-weight: 700; font-size: 13.5px; }
</style>
