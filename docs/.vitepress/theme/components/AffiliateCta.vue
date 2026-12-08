<script setup lang="ts">
import { computed } from 'vue'
import { getAffiliateBySlug, getBrandBySlug } from '../utils/data'
import PromoCopyButton from './PromoCopyButton.vue'

const props = defineProps<{
  slug: string
  label?: string
  showOfferLink?: boolean
}>()

const aff = computed(() => getAffiliateBySlug(props.slug))
const brand = computed(() => getBrandBySlug(props.slug))
</script>

<template>
  <div v-if="aff && brand" class="fc-cta-box" data-pagefind-ignore>
    <div class="fc-cta-head">
      <div>
        <div class="fc-cta-title">
          {{ label || `${brand.name} 资料与转达入口` }}
          <span v-if="brand.recordStatus === 'historical'" class="fc-hist-tag">历史档案（非当前推荐）</span>
        </div>
        <p class="fc-cta-desc">
          {{ aff.disclosure }} 本站非该品牌官方，具体套餐价格、可用性与退款条款以品牌官网结算页面为准。
        </p>
      </div>
      <div class="fc-cta-actions">
        <PromoCopyButton
          v-if="brand.coupons.length > 0"
          :code="brand.coupons[0].code"
          :note="brand.coupons[0].note"
        />
        <a
          v-if="showOfferLink !== false && brand.offerUrl"
          :href="brand.offerUrl"
          class="fc-btn fc-btn-outline"
        >
          查看转达详情
        </a>
        <a
          v-if="aff.primaryUrl"
          :href="aff.primaryUrl"
          :target="aff.target"
          :rel="aff.rel"
          class="fc-btn fc-btn-primary"
        >
          前往 {{ brand.name }} 入口
        </a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fc-cta-box {
  margin: 22px 0;
  padding: 18px 20px;
  border-radius: 14px;
  border: 1px solid var(--fc-border);
  background: linear-gradient(180deg, #FFFFFF 0%, #F4F9FB 100%);
}
.fc-cta-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
}
.fc-cta-title {
  font-weight: 800;
  font-size: 15.5px;
  color: var(--fc-ink);
  display: flex;
  align-items: center;
  gap: 8px;
}
.fc-hist-tag {
  font-size: 11.5px;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--fc-warn-bg);
  color: var(--fc-warn-fg);
}
.fc-cta-desc {
  margin: 6px 0 0;
  font-size: 12.5px;
  color: var(--fc-muted);
  max-width: 620px;
}
.fc-cta-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
</style>
