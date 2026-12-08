<script setup lang="ts">
import { ref, computed } from 'vue'

const os = ref('desktop')
const symptom = ref('sub_fail')

const guideMap: Record<string, { title: string; steps: string[]; link: string }> = {
  sub_fail: {
    title: '订阅导入失败 / 获取超时排查',
    steps: [
      '核对复制的订阅链接是否完整，并确认该品牌套餐支持第三方订阅（例如隐形人、SOGO云等专属客户端品牌不提供 Clash/小火箭链接）。',
      '若本地系统已有旧代理开启但节点失效，先关闭系统代理后再尝试更新订阅，避免“套娃”导致拉取超时。',
      '核对设备系统时间是否准确（误差超过 90 秒会导致 TLS 握手与订阅验证失败）。',
      '若接口返回格式错误，确认机场下发的是 Clash YAML 还是 Base64 URI，避免把纯 Base64 节点列表直接拖入仅认 YAML 的配置框。'
    ],
    link: '/support/subscription-failed/'
  },
  format_err: {
    title: '订阅格式不兼容 / 节点全部无法识别',
    steps: [
      '确认客户端内核版本：VLESS 与 AnyTLS 节点需使用 Mihomo、Xray 或最新版 sing-box 内核；已停更的原版 Clash 或旧版 Potatso 会直接报错或忽略节点。',
      '在客户端内检查协议字段（Shadowsocks / VLESS / Trojan / Hysteria 2 / AnyTLS）是否被当前软件版本支持。',
      '若使用快狸等对第三方订阅有条件限制的品牌，核对当前套餐是否仅限一次性订阅导入。'
    ],
    link: '/support/format-incompatible/'
  },
  node_timeout: {
    title: '节点测速有延迟但网页/AI 工具超时',
    steps: [
      '核对浏览器是否绕过了系统代理，或命令行工具（如 Codex CLI、Git、Python）未走代理：在桌面端建议开启 TUN 虚拟网卡模式。',
      '检查 DNS 分流配置（Fake-IP 与 Redir-Host）是否与本地网络冲突，尝试刷新系统 DNS 缓存。',
      '对照原始测速特征：同一机场下可能存在个别 0B 或高延迟异常节点（如 HK02 故障），手动切换同地区其他专线节点测试。'
    ],
    link: '/support/node-timeout/'
  },
  unstable: {
    title: '晚高峰波动、频繁断流或跨端互踢',
    steps: [
      '核查账户是否存在“同时在线设备数”或“并发 IP”限制：部分标称不限设备的套餐若多端同时下载仍可能触发临时限流。',
      '对比不同运营商路由表现（如联通/电信/移动三网入口差异），尝试更换对应的中转入口组。',
      'Hysteria 2 等基于 UDP 的协议若遇本地运营商 QoS 限速，可切换为 VLESS/Trojan/SS 等 TCP/TLS 传输节点对比。'
    ],
    link: '/support/multi-device-issues/'
  }
}

const currentGuide = computed(() => guideMap[symptom.value] || guideMap.sub_fail)
</script>

<template>
  <div class="fc-tool-panel">
    <div class="fc-tr-bar">
      <label class="fc-field">
        <span>使用终端类型</span>
        <select v-model="os">
          <option value="desktop">Windows / macOS / Linux 桌面端</option>
          <option value="mobile">iPhone / Android 移动端</option>
          <option value="router">OpenWrt 软路由环境</option>
        </select>
      </label>
      <label class="fc-field">
        <span>遇到的问题症状</span>
        <select v-model="symptom">
          <option value="sub_fail">订阅链接导入失败 / 拉取超时</option>
          <option value="format_err">配置报错 / 节点协议不识别</option>
          <option value="node_timeout">节点连接后网页或 AI 工具超时</option>
          <option value="unstable">晚高峰卡顿或跨设备掉线</option>
        </select>
      </label>
    </div>

    <div class="fc-tr-card">
      <h4>{{ currentGuide.title }}</h4>
      <p v-if="os === 'router'" class="fc-tr-router-note">
        软路由特别提示：OpenWrt 部署 OpenClash / PassWall2 / Nikki 前务必确认固件防火墙后端（fw3 vs fw4）及版本要求（Nikki 需 OpenWrt 24.10+）。
      </p>
      <ol>
        <li v-for="(s, idx) in currentGuide.steps" :key="idx">{{ s }}</li>
      </ol>
      <a :href="currentGuide.link" class="fc-tr-link">阅读完整排错指南 →</a>
    </div>
  </div>
</template>

<style scoped>
.fc-tool-panel { background: var(--fc-bg); border: 1px solid var(--fc-border); border-radius: 16px; padding: 20px; margin: 16px 0; }
.fc-tr-bar { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-bottom: 14px; }
.fc-field { display: flex; flex-direction: column; gap: 5px; font-size: 13px; font-weight: 700; }
.fc-field select { padding: 9px 10px; border-radius: 9px; border: 1px solid var(--fc-border); background: var(--fc-surface); font-size: 13.5px; }
.fc-tr-card { background: var(--fc-surface); border: 1px solid var(--fc-border); border-radius: 12px; padding: 16px; }
.fc-tr-card h4 { margin: 0 0 10px; color: var(--fc-brand-dark); }
.fc-tr-router-note { padding: 8px 12px; background: var(--fc-warn-bg); color: var(--fc-warn-fg); border-radius: 8px; font-size: 12.5px; }
.fc-tr-link { display: inline-block; margin-top: 8px; font-weight: 700; font-size: 13.5px; }
@media (max-width: 640px) { .fc-tr-bar { grid-template-columns: 1fr; } }
</style>
