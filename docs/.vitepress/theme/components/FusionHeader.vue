<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vitepress'
import { PRIMARY_NAV, SITE_CONFIG } from '../../config/site'

const emit = defineEmits<{ (e: 'open-search'): void }>()
const route = useRoute()
const openMenu = ref<string | null>(null)
const mobileOpen = ref(false)
const expandedMobileGroup = ref<string | null>(null)

function toggleMobile() {
  mobileOpen.value = !mobileOpen.value
}

function closeAll() {
  openMenu.value = null
  mobileOpen.value = false
}

function handleKey(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    emit('open-search')
  } else if (e.key === 'Escape') {
    closeAll()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKey)
})
onUnmounted(() => {
  window.removeEventListener('keydown', handleKey)
})
</script>

<template>
  <header class="fc-header" data-pagefind-ignore>
    <div class="fc-header-inner">
      <a href="/" class="fc-brand-link" aria-label="机场融 JichangR 首页" @click="closeAll">
        <img src="/brand/horizontal-logo.svg" alt="机场融 JichangR" width="210" height="44" />
      </a>

      <nav class="fc-desktop-nav" aria-label="主导航">
        <ul class="fc-nav-list">
          <li
            v-for="item in PRIMARY_NAV"
            :key="item.href"
            class="fc-nav-item"
            :class="{ 'is-open': openMenu === item.href }"
            @mouseenter="openMenu = item.href"
            @mouseleave="openMenu = null"
          >
            <a
              :href="item.href"
              class="fc-nav-trigger"
              :aria-current="route.path.startsWith(item.href) ? 'page' : undefined"
            >
              <span>{{ item.label }}</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>

            <div class="fc-nav-dropdown" role="menu">
              <div class="fc-nav-dropdown-panel">
                <a
                  v-for="sub in item.children"
                  :key="sub.href"
                  :href="sub.href"
                  class="fc-nav-sublink"
                  @click="closeAll"
                >
                  <span class="fc-nav-sublink-title">{{ sub.label }}</span>
                  <span v-if="sub.desc" class="fc-nav-sublink-desc">{{ sub.desc }}</span>
                </a>
              </div>
            </div>
          </li>
        </ul>
      </nav>

      <div class="fc-header-actions">
        <button
          type="button"
          class="fc-search-btn"
          aria-label="全站搜索"
          @click="emit('open-search')"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2" />
            <path d="M20 20L16.5 16.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
          <span class="fc-search-label">搜索</span>
          <kbd class="fc-kbd">⌘K</kbd>
        </button>

        <a href="/offers/" class="fc-btn fc-btn-primary fc-desktop-only-btn">机场转达</a>

        <button
          type="button"
          class="fc-mobile-only fc-burger-btn"
          :aria-expanded="mobileOpen"
          aria-label="打开导航菜单"
          @click="toggleMobile"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path v-if="!mobileOpen" d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            <path v-else d="M6 6l12 12M18 6l-12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
        </button>
      </div>
    </div>

    <!-- 移动端抽屉菜单 -->
    <div v-if="mobileOpen" class="fc-mobile-drawer">
      <div class="fc-mobile-drawer-inner">
        <div class="fc-mobile-quick">
          <a href="/offers/" class="fc-btn fc-btn-primary" @click="closeAll">机场转达入口</a>
          <a href="/compatibility/" class="fc-btn fc-btn-outline" @click="closeAll">兼容性中心</a>
        </div>
        <div v-for="item in PRIMARY_NAV" :key="item.href" class="fc-mobile-group">
          <div class="fc-mobile-group-head">
            <a :href="item.href" class="fc-mobile-parent-link" @click="closeAll">{{ item.label }}</a>
            <button
              type="button"
              class="fc-mobile-expand"
              :aria-expanded="expandedMobileGroup === item.href"
              @click="expandedMobileGroup = expandedMobileGroup === item.href ? null : item.href"
            >
              {{ expandedMobileGroup === item.href ? '收起' : '展开' }}
            </button>
          </div>
          <div v-if="expandedMobileGroup === item.href" class="fc-mobile-sublist">
            <a
              v-for="sub in item.children"
              :key="sub.href"
              :href="sub.href"
              class="fc-mobile-subitem"
              @click="closeAll"
            >
              {{ sub.label }}
            </a>
          </div>
        </div>
        <div class="fc-mobile-meta">
          编辑联系：<a :href="SITE_CONFIG.telegramUrl" target="_blank" rel="noopener">{{ SITE_CONFIG.telegramHandle }}</a>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.fc-brand-link {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
}
.fc-brand-link img {
  display: block;
  height: 40px;
  width: auto;
}
.fc-header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}
.fc-search-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
  border-radius: 10px;
  border: 1px solid var(--fc-border);
  background: var(--fc-surface);
  color: var(--fc-muted);
  font-size: 13px;
  cursor: pointer;
}
.fc-search-btn:hover {
  border-color: var(--fc-brand);
  color: var(--fc-ink);
}
.fc-kbd {
  font-family: var(--fc-font-mono);
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--fc-mist);
  color: var(--fc-brand-dark);
}
.fc-desktop-only-btn {
  padding: 8px 14px;
  font-size: 13px;
}
.fc-burger-btn {
  padding: 8px;
  border-radius: 9px;
  border: 1px solid var(--fc-border);
  background: var(--fc-surface);
  color: var(--fc-ink);
  cursor: pointer;
}
.fc-mobile-drawer {
  position: fixed;
  top: var(--fc-header-height);
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(250, 252, 253, 0.98);
  backdrop-filter: blur(12px);
  z-index: 80;
  overflow-y: auto;
  border-top: 1px solid var(--fc-border);
}
.fc-mobile-drawer-inner {
  padding: 18px 20px 48px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.fc-mobile-quick {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 6px;
}
.fc-mobile-group {
  background: var(--fc-surface);
  border: 1px solid var(--fc-border);
  border-radius: 12px;
  padding: 10px 14px;
}
.fc-mobile-group-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.fc-mobile-parent-link {
  font-weight: 700;
  font-size: 15px;
  color: var(--fc-ink);
}
.fc-mobile-expand {
  border: 1px solid var(--fc-border);
  background: var(--fc-mist);
  color: var(--fc-brand-dark);
  border-radius: 7px;
  padding: 4px 10px;
  font-size: 12px;
  cursor: pointer;
}
.fc-mobile-sublist {
  margin-top: 10px;
  padding-top: 8px;
  border-top: 1px dashed var(--fc-border);
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.fc-mobile-subitem {
  font-size: 13.5px;
  color: var(--fc-muted);
  padding: 4px 0;
}
.fc-mobile-meta {
  font-size: 12.5px;
  color: var(--fc-muted);
  padding-top: 8px;
}
@media (max-width: 1080px) {
  .fc-desktop-only-btn,
  .fc-kbd {
    display: none;
  }
}
</style>
