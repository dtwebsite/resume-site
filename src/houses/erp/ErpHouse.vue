<script setup lang="ts">
import { computed, ref } from 'vue'
import HouseLayout from '../HouseLayout.vue'
import { formatMoney } from '@/lib/money'
import { initialStock, sell, toCustomOrder, lowStock, LOW_THRESHOLD, type Stock } from './logic'

const stock = ref<Stock>(initialStock())
const selected = ref<string | null>(null)
const narration = ref('打開珠寶背包了。請選擇一個格子。')

const low = computed(() => lowStock(stock.value))
const current = computed(() => stock.value.items.find((i) => i.sku === selected.value) ?? null)
const recent = computed(() => [...stock.value.movements].reverse())

function pick(sku: string) {
  selected.value = sku
  const it = stock.value.items.find((i) => i.sku === sku)!
  narration.value = `選取了「${it.name}」，庫存 ${it.qty}。可以售出或轉為訂製單。`
}
function run(action: () => Stock, ok: (s: Stock) => string) {
  try {
    stock.value = action()
    narration.value = ok(stock.value)
  } catch (e) {
    narration.value = `無法執行：${(e as Error).message}。`
  }
}
function doSell() {
  const it = current.value
  if (!it) return
  run(
    () => sell(stock.value, it.sku, 1),
    (s) => {
      const left = s.items.find((i) => i.sku === it.sku)!.qty
      return `售出「${it.name}」1 件，剩餘 ${left}。${left <= LOW_THRESHOLD ? '庫存偏低，請留意補貨！' : ''}`
    },
  )
}
function doCustom() {
  const it = current.value
  if (!it) return
  run(
    () => toCustomOrder(stock.value, it.sku),
    () => `已將「${it.name}」轉為訂製單，並保留 1 件底材。`,
  )
}
const btn = 'bg-win-bg border-4 border-win-border rounded-[10px] px-3 py-2 min-h-10 disabled:opacity-50'
</script>

<template>
  <HouseLayout id="erp" :narration="narration">
    <div class="grid md:grid-cols-2 gap-4 font-cjk text-ink">
      <div class="flex flex-col gap-3">
        <div class="grid grid-cols-3 gap-2" data-testid="erp-grid">
          <button
            v-for="i in stock.items"
            :key="i.sku"
            type="button"
            :data-testid="`erp-slot-${i.sku}`"
            :class="[btn, 'flex flex-col items-center text-sm', selected === i.sku ? 'border-red-500' : '']"
            :aria-pressed="selected === i.sku"
            @click="pick(i.sku)"
          >
            <span>{{ i.name }}</span>
            <span :data-testid="`erp-qty-${i.sku}`">{{ i.qty }}</span>
            <span v-if="low.includes(i.sku)" :data-testid="`erp-low-${i.sku}`" class="text-red-600">低庫存</span>
          </button>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" data-testid="erp-sell" :class="btn" :disabled="!current" @click="doSell">售出</button>
          <button type="button" data-testid="erp-custom" :class="btn" :disabled="!current" @click="doCustom">轉為訂製單</button>
        </div>
        <p v-if="current" class="text-sm" data-testid="erp-selected">{{ current.name }}，單價 {{ formatMoney(current.priceCents) }}</p>
        <p v-if="low.length" class="text-sm text-red-600" data-testid="erp-low-warning">低庫存警示：{{ low.length }} 項</p>
      </div>
      <div class="flex flex-col gap-3 text-sm">
        <div class="bg-white border-4 border-win-border rounded-[10px] p-3">
          <p class="text-base mb-1">進銷存紀錄（<span data-testid="erp-movement-count">{{ stock.movements.length }}</span> 筆）</p>
          <ul class="space-y-1" data-testid="erp-movements">
            <li v-for="(m, idx) in recent" :key="idx">{{ m.type === 'sale' ? '售出' : '訂製' }} {{ m.sku }} × {{ m.qty }}</li>
          </ul>
        </div>
        <div class="bg-white border-4 border-win-border rounded-[10px] p-3">
          <p class="text-base mb-1">訂製單</p>
          <ul class="space-y-1" data-testid="erp-custom-orders">
            <li v-for="o in stock.customOrders" :key="o.id" data-testid="erp-custom-item">#{{ o.id }} {{ o.name }}</li>
          </ul>
        </div>
      </div>
    </div>
  </HouseLayout>
</template>
