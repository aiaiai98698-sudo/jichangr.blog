<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'

const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ (e: 'close'): void }>()

interface SearchHit {
  url: string
  title: string
  excerpt: string
  category: string
}

const query = ref('')
const activeCat = ref('all')
const loading = ref(false)
const unavailable = ref(false)
const results = ref<SearchHit[]>([])
const inputEl = ref<HTMLInputElement | null>(null)
let pfInstance: any = null

const quickKeywords = ['光速云', 'Clash Verge Rev', 'Shadowrocket', '多设备', 'VLESS', 'IEPL', '年付机场', '节点超时', 'AI办公']

const categories = [
  { id: 'all', label: '全部', pfLabel: '' },
  { id: 'research', label: '品牌评测', pfLabel: '品牌评测' },
  { id: 'clients', label: '客户端', pfLabel: '客户端' },
  { id: 'fusion', label: '融合场景', pfLabel: '融合场景' },
  { id: 'pricing', label: '推荐与价格', pfLabel: '推荐与价格' },
  { id: 'network', label: '网络与实验', pfLabel: '网络与实验' },
  { id: 'support', label: '排障与工具', pfLabel: '排障与工具' },
  { id: 'offers', label: '商业转达', pfLabel: '商业转达' }
]

function detectCategory(url: string): string {
  if (url.startsWith('/research/') || url.startsWith('/brands/')) return 'research'
  if (url.startsWith('/clients/') || url.startsWith('/compatibility/')) return 'clients'
  if (url.startsWith('/fusion/')) return 'fusion'
  if (url.startsWith('/pricing/') || url.startsWith('/recommend/')) return 'pricing'
  if (url.startsWith('/network/') || url.startsWith('/lab/')) return 'network'
  if (url.startsWith('/support/') || url.startsWith('/tools/')) return 'support'
  if (url.startsWith('/offers/')) return 'offers'
  return 'other'
}

async function ensurePagefind() {
  if (pfInstance) return pfInstance
  try {
    const pfUrl = '/pagefind/pagefind.js'
    const mod = await import(/* @vite-ignore */ pfUrl)
    await mod.options({ excerptLength: 24 })
    pfInstance = mod
    unavailable.value = false
    return pfInstance
  } catch {
    unavailable.value = true
    return null
  }
}

async function runSearch() {
  const q = query.value.trim()
  if (!q) {
    results.value = []
    return
  }
  loading.value = true
  try {
    const pf = await ensurePagefind()
    if (!pf) {
      results.value = []
      return
    }
    const catObj = categories.find((c) => c.id === activeCat.value)
    const searchOpts = catObj && catObj.pfLabel ? { filters: { 栏目: [catObj.pfLabel] } } : undefined
    const search = await pf.search(q, searchOpts)
    const slice = search.results.slice(0, 24)
    const loaded = await Promise.all(slice.map((r: any) => r.data()))
    // Discard stale results if query or filter changed while loading
    if (query.value.trim() !== q) return
    results.value = loaded.map((d: any) => ({
      url: d.url,
      title: d.meta?.title || d.url,
      excerpt: d.excerpt || '',
      category: detectCategory(d.url)
    }))
  } finally {
    loading.value = false
  }
}

watch(
  () => props.open,
  async (val) => {
    if (val) {
      await nextTick()
      inputEl.value?.focus()
      ensurePagefind()
    }
  }
)

watch([query, activeCat], () => {
  runSearch()
})

function filteredResults() {
  if (activeCat.value === 'all') return results.value
  return results.value.filter((r) => r.category === activeCat.value)
}

function selectQuick(kw: string) {
  query.value = kw
  runSearch()
}
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="fc-modal-backdrop" role="dialog" aria-modal="true" aria-label="全站中文搜索" @click.self="emit('close')">
      <div class="fc-search-modal">
        <div class="fc-search-head">
          <input
            ref="inputEl"
            v-model="query"
            type="search"
            class="fc-search-input"
            placeholder="搜索品牌、客户端、协议、套餐或故障（如：光速云、Clash Verge Rev、IEPL）..."
          />
          <button type="button" class="fc-search-close" @click="emit('close')">ESC 关闭</button>
        </div>

        <div class="fc-search-cats">
          <button
            v-for="cat in categories"
            :key="cat.id"
            type="button"
            class="fc-cat-chip"
            :class="{ 'is-active': activeCat === cat.id }"
            @click="activeCat = cat.id"
          >
            {{ cat.label }}
          </button>
        </div>

        <div class="fc-search-body">
          <div v-if="unavailable" class="fc-search-notice">
            当前处于开发预览或尚未生成 Pagefind 索引，请运行 <code>npm run build && npm run preview</code> 后使用完整中文全文检索。
          </div>

          <div v-else-if="!query.trim()" class="fc-search-empty">
            <p class="fc-search-tip">常用检索词点击直达：</p>
            <div class="fc-quick-tags">
              <button v-for="kw in quickKeywords" :key="kw" type="button" class="fc-quick-tag" @click="selectQuick(kw)">
                {{ kw }}
              </button>
            </div>
          </div>

          <div v-else-if="loading" class="fc-search-notice">正在检索中...</div>

          <div v-else-if="filteredResults().length === 0" class="fc-search-empty">
            <p>未找到与「<strong>{{ query }}</strong>」匹配的条目。</p>
            <p class="fc-search-tip">可尝试切换分类筛选，或前往 <a href="/brands/" @click="emit('close')">全部 33 家品牌库</a> / <a href="/compatibility/" @click="emit('close')">兼容性中心</a>。</p>
          </div>

          <ul v-else class="fc-result-list">
            <li v-for="item in filteredResults()" :key="item.url" class="fc-result-item">
              <a :href="item.url" class="fc-result-link" @click="emit('close')">
                <div class="fc-result-title">{{ item.title }}</div>
                <div class="fc-result-url">{{ item.url }}</div>
                <p class="fc-result-excerpt" v-html="item.excerpt" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.fc-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(21, 40, 49, 0.56);
  backdrop-filter: blur(4px);
  z-index: 100;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 64px 16px 24px;
}
.fc-search-modal {
  width: 100%;
  max-width: 760px;
  max-height: calc(100vh - 96px);
  background: var(--fc-surface);
  border: 1px solid var(--fc-border);
  border-radius: 18px;
  box-shadow: 0 24px 60px rgba(15, 35, 45, 0.25);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.fc-search-head {
  display: flex;
  gap: 10px;
  padding: 14px 16px;
  border-bottom: 1px solid var(--fc-border);
}
.fc-search-input {
  flex: 1;
  min-width: 0;
  border: 1px solid var(--fc-border);
  border-radius: 10px;
  padding: 10px 14px;
  font-size: 15px;
  color: var(--fc-ink);
  background: var(--fc-bg);
}
.fc-search-input:focus {
  outline: 2px solid var(--fc-brand);
  border-color: var(--fc-brand);
}
.fc-search-close {
  border: 1px solid var(--fc-border);
  background: var(--fc-mist);
  color: var(--fc-ink);
  border-radius: 10px;
  padding: 0 12px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}
.fc-search-cats {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 10px 16px;
  border-bottom: 1px solid var(--fc-border);
  background: var(--fc-bg);
}
.fc-cat-chip {
  border: 1px solid var(--fc-border);
  background: var(--fc-surface);
  color: var(--fc-muted);
  border-radius: 999px;
  padding: 4px 11px;
  font-size: 12px;
  cursor: pointer;
}
.fc-cat-chip.is-active {
  background: var(--fc-brand);
  border-color: var(--fc-brand);
  color: #FFFFFF;
}
.fc-search-body {
  overflow-y: auto;
  padding: 16px;
}
.fc-search-notice,
.fc-search-empty {
  padding: 18px;
  text-align: center;
  color: var(--fc-muted);
  font-size: 14px;
}
.fc-quick-tags {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 10px;
}
.fc-quick-tag {
  border: 1px solid var(--fc-border);
  background: var(--fc-mist);
  color: var(--fc-brand-dark);
  border-radius: 8px;
  padding: 5px 12px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.fc-result-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.fc-result-link {
  display: block;
  padding: 12px 14px;
  border: 1px solid var(--fc-border);
  border-radius: 12px;
  color: var(--fc-ink);
}
.fc-result-link:hover {
  background: var(--fc-mist);
  border-color: var(--fc-brand);
}
.fc-result-title {
  font-weight: 700;
  font-size: 15px;
  color: var(--fc-brand-dark);
}
.fc-result-url {
  font-family: var(--fc-font-mono);
  font-size: 11.5px;
  color: var(--fc-muted);
  margin-top: 2px;
}
.fc-result-excerpt {
  margin: 6px 0 0;
  font-size: 13px;
  color: var(--fc-ink);
}
.fc-result-excerpt :deep(mark) {
  background: #FDE5DC;
  color: #9A3316;
  padding: 0 2px;
  border-radius: 3px;
}
</style>
