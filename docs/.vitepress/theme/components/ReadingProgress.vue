<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const progress = ref(0)

function onScroll() {
  const doc = document.documentElement
  const total = doc.scrollHeight - doc.clientHeight
  if (total <= 0) {
    progress.value = 0
    return
  }
  progress.value = Math.min(100, Math.max(0, (window.scrollY / total) * 100))
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <div class="fc-progress-track" aria-hidden="true">
    <div class="fc-progress-bar" :style="{ width: `${progress}%` }" />
  </div>
</template>

<style scoped>
.fc-progress-track {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  z-index: 90;
  pointer-events: none;
}
.fc-progress-bar {
  height: 100%;
  background: linear-gradient(90deg, var(--fc-brand), var(--fc-accent));
  transition: width 0.08s linear;
}
</style>
