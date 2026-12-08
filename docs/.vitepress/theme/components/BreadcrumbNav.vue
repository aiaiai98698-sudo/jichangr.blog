<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

const { frontmatter } = useData()
const crumbs = computed(() => {
  if (Array.isArray(frontmatter.value.breadcrumbs)) {
    return frontmatter.value.breadcrumbs as Array<{ label: string; href: string }>
  }
  return []
})
</script>

<template>
  <nav v-if="crumbs.length > 0" class="fc-breadcrumb" aria-label="面包屑导航" data-pagefind-ignore>
    <a href="/">首页</a>
    <template v-for="(c, idx) in crumbs" :key="c.href">
      <span class="fc-bc-sep">/</span>
      <a v-if="idx < crumbs.length - 1" :href="c.href">{{ c.label }}</a>
      <span v-else class="fc-bc-current">{{ c.label }}</span>
    </template>
  </nav>
</template>

<style scoped>
.fc-breadcrumb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--fc-muted);
  margin-bottom: 14px;
}
.fc-bc-sep {
  color: var(--fc-border);
}
.fc-bc-current {
  color: var(--fc-ink);
  font-weight: 600;
}
</style>
