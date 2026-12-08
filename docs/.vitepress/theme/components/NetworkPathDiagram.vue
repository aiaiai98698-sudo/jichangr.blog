<script setup lang="ts">
defineProps<{
  title?: string
  modeLabel?: string
}>()
</script>

<template>
  <figure class="fc-observatory" aria-label="网络路径原理示意图">
    <div class="fc-observatory-header">
      <div>
        <h3 class="fc-observatory-title">{{ title || 'Network Path Observatory · 中转与专线传输路径原理示意' }}</h3>
        <div class="fc-observatory-meta">数据性质：网络传输原理教学示意图（非具体品牌物理拓扑实测）</div>
      </div>
      <span class="fc-obs-badge">{{ modeLabel || '原理示意 · Conceptual Diagram' }}</span>
    </div>

    <svg viewBox="0 0 820 210" width="820" height="210" style="width:100%;height:auto;display:block" role="img" aria-label="终端设备经国内入口、跨境通道至海外落地与目标服务的原理示意图">
      <rect x="0" y="0" width="820" height="210" rx="12" fill="#12232B"/>
      <path d="M168 105 L248 105" stroke="#6EC2D8" stroke-width="2.5" stroke-dasharray="6 4"/>
      <path d="M402 105 L502 105" stroke="#EB8D6E" stroke-width="4"/>
      <path d="M648 105 L704 65" stroke="#42B9D6" stroke-width="2"/>
      <path d="M648 105 L704 145" stroke="#42B9D6" stroke-width="2"/>

      <rect x="20" y="66" width="148" height="78" rx="12" fill="#1B333E" stroke="#366274"/>
      <text x="94" y="96" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="700">用户终端设备</text>
      <text x="94" y="116" text-anchor="middle" fill="#9EB9C4" font-size="11">PC/Mac/iOS/路由器</text>
      <text x="94" y="132" text-anchor="middle" fill="#8DE0F5" font-size="10">VLESS / SS / Trojan</text>

      <rect x="248" y="66" width="154" height="78" rx="12" fill="#1B333E" stroke="#366274"/>
      <text x="325" y="96" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="700">国内入口中转节点</text>
      <text x="325" y="116" text-anchor="middle" fill="#9EB9C4" font-size="11">电信 / 联通 / 移动 BGP</text>
      <text x="325" y="132" text-anchor="middle" fill="#8DE0F5" font-size="10">决定本地接入质量</text>

      <text x="452" y="92" text-anchor="middle" fill="#F9B8A3" font-size="11" font-weight="700">IEPL / IPLC 专线</text>
      <text x="452" y="124" text-anchor="middle" fill="#9EB9C4" font-size="10">或公网优化转发</text>

      <rect x="502" y="66" width="146" height="78" rx="12" fill="#1B333E" stroke="#EB8D6E"/>
      <text x="575" y="96" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="700">海外落地出口</text>
      <text x="575" y="116" text-anchor="middle" fill="#9EB9C4" font-size="11">HK / JP / SG / TW / US</text>
      <text x="575" y="132" text-anchor="middle" fill="#F9B8A3" font-size="10">决定 IP 类型与解锁地区</text>

      <rect x="704" y="34" width="98" height="58" rx="10" fill="#1B333E" stroke="#366274"/>
      <text x="753" y="60" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">AI 办公平台</text>
      <text x="753" y="77" text-anchor="middle" fill="#8DE0F5" font-size="10">ChatGPT / Claude</text>

      <rect x="704" y="118" width="98" height="58" rx="10" fill="#1B333E" stroke="#366274"/>
      <text x="753" y="144" text-anchor="middle" fill="#FFFFFF" font-size="12" font-weight="700">流媒体与网页</text>
      <text x="753" y="161" text-anchor="middle" fill="#8DE0F5" font-size="10">Netflix / YouTube</text>
    </svg>
    <figcaption class="fc-obs-caveat">
      提示：单一测速截图无法逆向证明服务商是否全程使用物理 IEPL/IPLC；入口容量、并发负载与落地 IP 纯净度共同决定终端体感。
    </figcaption>
  </figure>
</template>
