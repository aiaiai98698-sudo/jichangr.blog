<script setup lang="ts">
import { ref, computed } from 'vue'
import { ALL_CLIENTS } from '../../utils/data'

const clientA = ref('clash-verge-rev')
const clientB = ref('shadowrocket')
const clientC = ref('hiddify')

const selected = computed(() => {
  return [clientA.value, clientB.value, clientC.value]
    .map((slug) => ALL_CLIENTS.find((c) => c.slug === slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c))
})
</script>

<template>
  <div class="fc-tool-panel">
    <div class="fc-cc-selects">
      <label class="fc-field">
        <span>客户端 A</span>
        <select v-model="clientA">
          <option v-for="c in ALL_CLIENTS" :key="c.slug" :value="c.slug">{{ c.name }}</option>
        </select>
      </label>
      <label class="fc-field">
        <span>客户端 B</span>
        <select v-model="clientB">
          <option v-for="c in ALL_CLIENTS" :key="c.slug" :value="c.slug">{{ c.name }}</option>
        </select>
      </label>
      <label class="fc-field">
        <span>客户端 C</span>
        <select v-model="clientC">
          <option v-for="c in ALL_CLIENTS" :key="c.slug" :value="c.slug">{{ c.name }}</option>
        </select>
      </label>
    </div>

    <div class="fc-cc-table-wrap">
      <table class="fc-cc-table">
        <thead>
          <tr>
            <th>对比维度</th>
            <th v-for="c in selected" :key="c.slug"><a :href="`/clients/${c.slug}/`">{{ c.name }}</a></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>支持系统</td>
            <td v-for="c in selected" :key="c.slug">{{ c.platforms.join(', ') }}</td>
          </tr>
          <tr>
            <td>CPU 架构</td>
            <td v-for="c in selected" :key="c.slug">{{ c.architectures.join(', ') }}</td>
          </tr>
          <tr>
            <td>核心内核</td>
            <td v-for="c in selected" :key="c.slug"><code>{{ c.cores.join(' / ') }}</code></td>
          </tr>
          <tr>
            <td>协议支持</td>
            <td v-for="c in selected" :key="c.slug">{{ c.protocols.join(' · ') }}</td>
          </tr>
          <tr>
            <td>订阅格式</td>
            <td v-for="c in selected" :key="c.slug">{{ c.subscriptionFormats.join(' / ') }}</td>
          </tr>
          <tr>
            <td>授权与来源</td>
            <td v-for="c in selected" :key="c.slug">{{ c.license }}（{{ c.officialSource }}）</td>
          </tr>
          <tr>
            <td>维护提醒</td>
            <td v-for="c in selected" :key="c.slug" style="white-space:normal;min-width:200px">{{ c.maintenanceNote }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.fc-tool-panel { background: var(--fc-bg); border: 1px solid var(--fc-border); border-radius: 16px; padding: 20px; margin: 16px 0; }
.fc-cc-selects { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-bottom: 14px; }
.fc-field { display: flex; flex-direction: column; gap: 5px; font-size: 13px; font-weight: 700; }
.fc-field select { padding: 9px 10px; border-radius: 9px; border: 1px solid var(--fc-border); background: var(--fc-surface); font-size: 13.5px; }
.fc-cc-table-wrap { overflow-x: auto; }
.fc-cc-table { display: table !important; width: 100%; border-collapse: collapse; background: var(--fc-surface); }
@media (max-width: 720px) {
  .fc-cc-selects { grid-template-columns: 1fr; }
}
</style>
