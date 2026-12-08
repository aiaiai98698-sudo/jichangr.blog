<script setup lang="ts">
import { SITE_CONFIG } from '../../config/site'
</script>

<template>
  <section class="fc-hero">
    <div class="fc-hero-left">
      <div class="fc-hero-eyebrow">
        <span class="fc-dot" />
        <span>Fusion Canvas · 全场景网络与跨平台兼容性研究平台</span>
      </div>
      <h1 class="fc-hero-h1">机场推荐、跨平台客户端兼容与深度网络评测</h1>
      <p class="fc-hero-sub">
        {{ SITE_CONFIG.slogan }} {{ SITE_CONFIG.subtitle }}
      </p>
      <p class="fc-hero-desc">
        机场融（JichangR）整合 <strong>33 家品牌档案</strong>、<strong>237 条套餐与规格记录</strong>、<strong>24 款六大平台代理客户端</strong>与 <strong>24 张原始测试截图证据</strong>，帮助你在电脑、手机、平板与软路由之间理清协议、订阅与预算边界。
      </p>
      <div class="fc-hero-ctas">
        <a href="/recommend/" class="fc-btn fc-btn-primary">浏览综合机场推荐</a>
        <a href="/compatibility/" class="fc-btn fc-btn-accent">查询客户端兼容性</a>
        <a href="/research/guangsuyun/" class="fc-btn fc-btn-outline">光速云万字旗舰评测</a>
      </div>
      <div class="fc-hero-stats tabular-nums">
        <div class="fc-stat-item"><strong>33</strong><span>品牌档案</span></div>
        <div class="fc-stat-item"><strong>24</strong><span>全平台客户端</span></div>
        <div class="fc-stat-item"><strong>264</strong><span>兼容性关系</span></div>
        <div class="fc-stat-item"><strong>24</strong><span>原始实测截图</span></div>
      </div>
    </div>

    <div class="fc-hero-right" aria-label="设备互联概念插图">
      <div class="fc-hero-visual-card">
        <div class="fc-visual-top">
          <span>FUSION TOPOLOGY CONCEPT</span>
          <span class="fc-visual-tag">概念示意图</span>
        </div>
        <svg viewBox="0 0 460 320" width="460" height="320" class="fc-hero-svg" role="img" aria-label="设备、客户端、协议与场景融合连接概念插图">
          <rect x="0" y="0" width="460" height="320" rx="16" fill="#152831"/>
          <!-- Grid -->
          <path d="M0 80H460M0 160H460M0 240H460M115 0V320M230 0V320M345 0V320" stroke="#223D49" stroke-width="1"/>
          <!-- Flow Lines -->
          <path d="M96 76 C 165 76, 175 156, 230 156" stroke="#42B9D6" stroke-width="2.5" fill="none" class="fc-svg-flow"/>
          <path d="M96 160 L 230 160" stroke="#176C83" stroke-width="2.5" fill="none" class="fc-svg-flow"/>
          <path d="M96 244 C 165 244, 175 164, 230 164" stroke="#42B9D6" stroke-width="2.5" fill="none" class="fc-svg-flow"/>
          <path d="M230 156 C 290 156, 300 92, 364 92" stroke="#EB8D6E" stroke-width="2.5" fill="none" class="fc-svg-flow"/>
          <path d="M230 164 C 290 164, 300 228, 364 228" stroke="#6EC2D8" stroke-width="2.5" fill="none" class="fc-svg-flow"/>

          <!-- Left Devices -->
          <rect x="24" y="52" width="96" height="46" rx="10" fill="#1C3743" stroke="#366274"/>
          <text x="72" y="73" text-anchor="middle" fill="#FAFCFD" font-size="12" font-weight="700">PC / Mac</text>
          <text x="72" y="89" text-anchor="middle" fill="#8CC5D6" font-size="10">Clash Verge Rev</text>

          <rect x="24" y="137" width="96" height="46" rx="10" fill="#1C3743" stroke="#366274"/>
          <text x="72" y="158" text-anchor="middle" fill="#FAFCFD" font-size="12" font-weight="700">iOS / Android</text>
          <text x="72" y="174" text-anchor="middle" fill="#8CC5D6" font-size="10">小火箭 / FlClash</text>

          <rect x="24" y="221" width="96" height="46" rx="10" fill="#1C3743" stroke="#366274"/>
          <text x="72" y="242" text-anchor="middle" fill="#FAFCFD" font-size="12" font-weight="700">OpenWrt</text>
          <text x="72" y="258" text-anchor="middle" fill="#8CC5D6" font-size="10">OpenClash / Nikki</text>

          <!-- Center Fusion Core -->
          <circle cx="230" cy="160" r="38" fill="#176C83" stroke="#8DE0F5" stroke-width="2" class="fc-svg-pulse"/>
          <text x="230" y="156" text-anchor="middle" fill="#FFFFFF" font-size="13" font-weight="800">协议融合</text>
          <text x="230" y="173" text-anchor="middle" fill="#D5F1F8" font-size="10">VLESS / SS / Hy2</text>

          <!-- Right Scenarios -->
          <rect x="336" y="64" width="104" height="56" rx="12" fill="#213C47" stroke="#EB8D6E"/>
          <text x="388" y="88" text-anchor="middle" fill="#FFFFFF" font-size="12.5" font-weight="700">AI 办公协同</text>
          <text x="388" y="106" text-anchor="middle" fill="#F9B8A3" font-size="10">ChatGPT / Claude</text>

          <rect x="336" y="200" width="104" height="56" rx="12" fill="#213C47" stroke="#42B9D6"/>
          <text x="388" y="224" text-anchor="middle" fill="#FFFFFF" font-size="12.5" font-weight="700">流媒体 &amp; 多端</text>
          <text x="388" y="242" text-anchor="middle" fill="#9BD7E6" font-size="10">Netflix / YouTube</text>
        </svg>
        <p class="fc-visual-note">
          注：本图仅为品牌融合概念插图，不代表任何具体机场实际网络拓扑或实时设备在线状态。
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.fc-hero {
  display: grid;
  grid-template-columns: 1.15fr 0.95fr;
  gap: 28px;
  align-items: center;
  padding: 28px;
  background: var(--fc-surface);
  border: 1px solid var(--fc-border);
  border-radius: 22px;
  box-shadow: var(--fc-shadow-sm);
  margin-bottom: 24px;
}
.fc-hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px;
  border-radius: 999px;
  background: var(--fc-mist);
  color: var(--fc-brand-dark);
  font-size: 12.5px;
  font-weight: 700;
}
.fc-dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--fc-accent);
}
.fc-hero-h1 {
  margin: 14px 0 10px;
  font-size: clamp(1.85rem, 3vw, 2.5rem);
  line-height: 1.24;
  font-weight: 800;
  color: var(--fc-ink);
}
.fc-hero-sub {
  margin: 0 0 10px;
  font-size: 16px;
  font-weight: 700;
  color: var(--fc-brand);
}
.fc-hero-desc {
  margin: 0 0 20px;
  font-size: 14.5px;
  color: var(--fc-muted);
}
.fc-hero-ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 20px;
}
.fc-hero-stats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  padding-top: 14px;
  border-top: 1px solid var(--fc-border);
}
.fc-stat-item strong {
  display: block;
  font-size: 20px;
  color: var(--fc-brand-dark);
}
.fc-stat-item span {
  font-size: 12px;
  color: var(--fc-muted);
}
.fc-hero-visual-card {
  background: #F4F9FB;
  border: 1px solid var(--fc-border);
  border-radius: 16px;
  padding: 14px;
}
.fc-visual-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11px;
  font-family: var(--fc-font-mono);
  color: var(--fc-muted);
  margin-bottom: 8px;
}
.fc-visual-tag {
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--fc-mist);
  color: var(--fc-brand-dark);
  font-weight: 700;
}
.fc-hero-svg {
  width: 100%;
  height: auto;
  display: block;
}
.fc-visual-note {
  margin: 8px 0 0;
  font-size: 11.5px;
  color: var(--fc-muted);
}
@media (max-width: 980px) {
  .fc-hero {
    grid-template-columns: 1fr;
    padding: 20px;
  }
}
@media (max-width: 520px) {
  .fc-hero-stats {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
