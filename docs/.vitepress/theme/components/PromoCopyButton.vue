<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps<{
  code: string
  note?: string
}>()

const copied = ref(false)

async function copyCode() {
  try {
    await navigator.clipboard.writeText(props.code)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 1800)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <button
    type="button"
    class="fc-promo-btn"
    :title="note || '点击复制优惠码'"
    @click="copyCode"
  >
    <span class="fc-promo-label">优惠码</span>
    <code class="fc-promo-code">{{ code }}</code>
    <span class="fc-promo-status">{{ copied ? '已复制' : '复制' }}</span>
  </button>
</template>

<style scoped>
.fc-promo-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 11px;
  border-radius: 9px;
  border: 1px dashed var(--fc-accent);
  background: var(--fc-accent-soft);
  color: var(--fc-ink);
  font-size: 12.5px;
  cursor: pointer;
}
.fc-promo-btn:hover {
  background: #FBE4DA;
}
.fc-promo-label {
  color: #9A4123;
  font-weight: 700;
}
.fc-promo-code {
  font-family: var(--fc-font-mono);
  font-weight: 800;
  color: #183A46;
  background: #FFFFFF;
  padding: 1px 6px;
  border-radius: 5px;
}
.fc-promo-status {
  font-size: 11.5px;
  color: var(--fc-brand-dark);
  font-weight: 700;
}
</style>
