<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const visible = ref(false)
function checkScroll() {
  visible.value = window.scrollY > 420
}
function scrollTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
onMounted(() => window.addEventListener('scroll', checkScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', checkScroll))
</script>

<template>
  <button
    v-show="visible"
    type="button"
    class="fc-back-top"
    aria-label="返回顶部"
    data-pagefind-ignore
    @click="scrollTop"
  >
    ↑ 顶部
  </button>
</template>

<style scoped>
.fc-back-top {
  position: fixed;
  right: 22px;
  bottom: 24px;
  z-index: 50;
  padding: 9px 14px;
  border-radius: 999px;
  border: 1px solid var(--fc-border);
  background: var(--fc-surface);
  color: var(--fc-brand-dark);
  font-size: 13px;
  font-weight: 700;
  box-shadow: var(--fc-shadow-md);
  cursor: pointer;
}
.fc-back-top:hover {
  background: var(--fc-brand);
  color: #FFFFFF;
}
</style>
