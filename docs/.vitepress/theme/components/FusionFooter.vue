<script setup lang="ts">
import { SITE_CONFIG } from '../../config/site'
</script>

<template>
  <footer class="fc-footer" data-pagefind-ignore>
    <div class="fc-container fc-footer-grid">
      <!-- 第一栏：品牌识别及网站定位 -->
      <div class="fc-footer-col">
        <a href="/" class="fc-footer-logo">
          <img src="/brand/logo-dark.svg" alt="机场融 JichangR" width="210" height="44" />
        </a>
        <p class="fc-footer-slogan">{{ SITE_CONFIG.slogan }}</p>
        <p class="fc-footer-desc">
          机场融（JichangR）聚焦多设备连接、全平台客户端兼容、网络协议线路、AI 办公与流媒体场景研究，将可追溯数据底座与透明消费决策相结合。
        </p>
      </div>

      <!-- 第二栏：快捷导航 -->
      <div class="fc-footer-col">
        <h3 class="fc-footer-heading">快捷导航</h3>
        <ul class="fc-footer-links">
          <li><a href="/recommend/">机场推荐</a></li>
          <li><a href="/research/">品牌研究（33家）</a></li>
          <li><a href="/fusion/">融合场景研究</a></li>
          <li><a href="/clients/">全平台客户端中心</a></li>
          <li><a href="/pricing/">套餐价格数据库</a></li>
          <li><a href="/network/">网络线路与协议知识</a></li>
          <li><a href="/support/">教程与故障诊断</a></li>
          <li><a href="/compatibility/">融合兼容性中心</a></li>
          <li><a href="/tools/">消费决策工具</a></li>
          <li><a href="/lab/">网络证据实验室</a></li>
        </ul>
      </div>

      <!-- 第三栏：关于、可信度及联系方式 -->
      <div class="fc-footer-col">
        <h3 class="fc-footer-heading">可信度与联系</h3>
        <ul class="fc-footer-links">
          <li><a href="/about/">关于机场融</a></li>
          <li><a href="/editorial-policy/">编辑原则</a></li>
          <li><a href="/methodology/">评测与兼容性方法</a></li>
          <li><a href="/disclosure/">商业推广披露</a></li>
          <li><a href="/intel/">风险与运营情报</a></li>
          <li><a href="/privacy/">隐私政策</a></li>
          <li><a href="/terms/">网站使用条款</a></li>
          <li><a href="/changelog/">数据与内容更新记录</a></li>
          <li><a href="/sitemap/">HTML 网站地图</a></li>
          <li><a href="/contact/">内容纠错与联系</a></li>
        </ul>
        <div class="fc-footer-tg">
          <span>编辑部 Telegram：</span>
          <a :href="SITE_CONFIG.telegramUrl" target="_blank" rel="noopener noreferrer">
            {{ SITE_CONFIG.telegramHandle }}
          </a>
          <p class="fc-footer-tg-note">仅作本站内容纠错与网站事务联络，非任何被推广品牌官方客服。</p>
        </div>
      </div>
    </div>

    <div class="fc-container fc-footer-bottom">
      <span>Copyright © {{ SITE_CONFIG.copyrightYear }} {{ SITE_CONFIG.brandCn }} {{ SITE_CONFIG.brandEn }} ({{ SITE_CONFIG.domain }})</span>
      <span class="fc-footer-disclosure">{{ SITE_CONFIG.commercialDisclosure }}</span>
    </div>
  </footer>
</template>

<style scoped>
.fc-footer {
  background: var(--fc-observatory);
  color: #D2E3EA;
  padding: 48px 0 28px;
  border-top: 1px solid var(--fc-observatory-border);
}
.fc-footer-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr;
  gap: 36px;
}
.fc-footer-logo img {
  display: block;
  height: 44px;
  width: auto;
}
.fc-footer-slogan {
  margin: 14px 0 8px;
  font-weight: 700;
  font-size: 15px;
  color: #FFFFFF;
}
.fc-footer-desc {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.7;
  color: #9EB9C4;
}
.fc-footer-heading {
  margin: 0 0 12px;
  font-size: 14px;
  font-weight: 700;
  color: #FFFFFF;
  letter-spacing: 0.4px;
}
.fc-footer-links {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 7px 14px;
}
.fc-footer-links a {
  color: #B4CBD4;
  font-size: 13px;
}
.fc-footer-links a:hover {
  color: #FFFFFF;
}
.fc-footer-tg {
  margin-top: 14px;
  padding: 10px 12px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--fc-observatory-border);
  border-radius: 10px;
  font-size: 13px;
}
.fc-footer-tg a {
  color: #8DE0F5;
  font-weight: 700;
}
.fc-footer-tg-note {
  margin: 4px 0 0;
  font-size: 11.5px;
  color: #8CA8B3;
}
.fc-footer-bottom {
  margin-top: 32px;
  padding-top: 18px;
  border-top: 1px solid var(--fc-observatory-border);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px;
  font-size: 12.5px;
  color: #94B0BB;
}
.fc-footer-disclosure {
  max-width: 680px;
}
@media (max-width: 900px) {
  .fc-footer-grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}
@media (max-width: 520px) {
  .fc-footer-links {
    grid-template-columns: 1fr;
  }
}
</style>
