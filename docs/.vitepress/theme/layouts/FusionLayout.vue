<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useData } from 'vitepress'
import FusionHeader from '../components/FusionHeader.vue'
import FusionFooter from '../components/FusionFooter.vue'
import ReadingProgress from '../components/ReadingProgress.vue'
import BackToTop from '../components/BackToTop.vue'
import BreadcrumbNav from '../components/BreadcrumbNav.vue'
import ArticleMeta from '../components/ArticleMeta.vue'
import PagefindSearchModal from '../components/PagefindSearchModal.vue'

const { page, frontmatter } = useData()
const searchOpen = ref(false)
const mouseX = ref('50%')
const mouseY = ref('20%')

const isHome = computed(() => frontmatter.value.layout === 'home' || page.value.relativePath === 'index.md')
const isNotFound = computed(() => page.value.isNotFound || frontmatter.value.is404 === true || page.value.relativePath === '404.md')
const showToc = computed(() => !isHome.value && !isNotFound.value && frontmatter.value.toc !== false && (page.value.headers?.length ?? 0) > 0)

const pagefindCategory = computed(() => {
  const p = page.value.relativePath || ''
  if (p.startsWith('research/') || p.startsWith('brands/')) return '品牌评测'
  if (p.startsWith('clients/') || p.startsWith('compatibility/')) return '客户端'
  if (p.startsWith('fusion/')) return '融合场景'
  if (p.startsWith('pricing/') || p.startsWith('recommend/')) return '推荐与价格'
  if (p.startsWith('network/') || p.startsWith('lab/')) return '网络与实验'
  if (p.startsWith('support/') || p.startsWith('tools/')) return '排障与工具'
  if (p.startsWith('offers/')) return '商业转达'
  return '平台与治理'
})

function handleMouseMove(e: MouseEvent) {
  if (window.innerWidth <= 1024) return
  mouseX.value = `${e.clientX}px`
  mouseY.value = `${e.clientY}px`
}

onMounted(() => {
  window.addEventListener('mousemove', handleMouseMove, { passive: true })
})
onUnmounted(() => {
  window.removeEventListener('mousemove', handleMouseMove)
})
</script>

<template>
  <div class="fc-shell" :style="{ '--mouse-x': mouseX, '--mouse-y': mouseY }">
    <div class="fc-spotlight-layer" aria-hidden="true" />
    <ReadingProgress v-if="!isHome && !isNotFound" />
    <FusionHeader @open-search="searchOpen = true" />

    <main class="fc-main">
      <!-- 首页画布 -->
      <div v-if="isHome" class="fc-home-canvas vp-doc" data-pagefind-body>
        <Content />
      </div>

      <!-- 404 页面（兼容 VitePress page.isNotFound 与 404.md） -->
      <div v-else-if="isNotFound" class="fc-container" style="padding-top: 48px; padding-bottom: 64px">
        <div class="fc-doc-main vp-doc">
          <Content v-if="page.relativePath === '404.md'" />
          <template v-else>
            <h1>404 — 未找到您访问的页面</h1>
            <p>您请求的 URL 在机场融（jichangr.blog）当前静态站点中不存在或已变更。</p>
            <ul>
              <li><a href="/">返回机场融首页</a></li>
              <li><a href="/brands/">浏览 33 家机场品牌数据库</a></li>
              <li><a href="/compatibility/">查询融合兼容性矩阵</a></li>
              <li><a href="/sitemap/">查看全站 HTML 网站地图</a></li>
            </ul>
          </template>
        </div>
      </div>

      <!-- 标准专题 / 长文 / 工具布局 -->
      <div v-else class="fc-doc-layout" :class="{ 'no-toc': !showToc }">
        <article class="fc-doc-main vp-doc" data-pagefind-body>
          <span class="fc-sr-filter" data-pagefind-filter="栏目">{{ pagefindCategory }}</span>
          <BreadcrumbNav />
          <ArticleMeta v-if="frontmatter.showMeta !== false" />
          <Content />
        </article>

        <aside v-if="showToc" class="fc-doc-aside" aria-label="本页目录" data-pagefind-ignore>
          <div class="fc-toc-title">本页目录</div>
          <ul class="fc-toc-list">
            <li
              v-for="h in page.headers"
              :key="h.slug"
              class="fc-toc-item"
              :class="`level-${h.level}`"
            >
              <a :href="`#${h.slug}`">{{ h.title }}</a>
              <ul v-if="h.children && h.children.length" class="fc-toc-sub">
                <li v-for="c in h.children" :key="c.slug" class="fc-toc-item level-3">
                  <a :href="`#${c.slug}`">{{ c.title }}</a>
                </li>
              </ul>
            </li>
          </ul>
        </aside>
      </div>
    </main>

    <FusionFooter />
    <BackToTop />
    <PagefindSearchModal :open="searchOpen" @close="searchOpen = false" />
  </div>
</template>

<style scoped>
.fc-toc-title {
  font-size: 13px;
  font-weight: 800;
  color: var(--fc-ink);
  margin-bottom: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--fc-border);
}
.fc-toc-list,
.fc-toc-sub {
  list-style: none;
  margin: 0;
  padding: 0;
}
.fc-toc-item a {
  display: block;
  padding: 4px 0;
  font-size: 12.5px;
  line-height: 1.45;
  color: var(--fc-muted);
}
.fc-toc-item a:hover {
  color: var(--fc-brand);
}
.fc-toc-sub {
  padding-left: 12px;
  border-left: 1px solid var(--fc-border);
  margin: 2px 0 4px 2px;
}
</style>
