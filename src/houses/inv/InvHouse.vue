<script setup lang="ts">
import { computed, ref } from 'vue'
import HouseLayout from '../HouseLayout.vue'
import { formatMoney } from '@/lib/money'
import { lines, subtotal, applyDiscount, due, DEPOSIT_CENTS, type Discount } from './logic'

const AMOUNT: Discount = { kind: 'amount', value: 100_000 }
const PERCENT: Discount = { kind: 'percent', value: 5 }

const invoiced = ref(false)
const discount = ref<Discount>(AMOUNT)
const receipts = ref<number[]>([])
const narration = ref('帳單怪出現了！牠的 HP 就是未收餘額。請選擇指令。')

const sub = computed(() => subtotal(lines))
const total = computed(() => applyDiscount(sub.value, discount.value))
const owed = computed(() => due(total.value, receipts.value))
const defeated = computed(() => invoiced.value && owed.value === 0)
const hasPaid = computed(() => receipts.value.length > 0)
const hpPct = computed(() => (total.value === 0 ? 0 : Math.round((owed.value / total.value) * 100)))
const discountLabel = computed(() => (discount.value.kind === 'amount' ? '折 $1,000' : '折 5%'))

function toInvoice() {
  if (invoiced.value) return
  invoiced.value = true
  narration.value = '報價單已轉為發票！接下來可以收訂金。'
}
function payDeposit() {
  if (!invoiced.value) {
    narration.value = '還沒轉為發票，無法收款。'
    return
  }
  if (hasPaid.value) {
    narration.value = '訂金已經收過了，請直接收齊餘額。'
    return
  }
  const amt = Math.min(DEPOSIT_CENTS, owed.value)
  receipts.value = [amt]
  narration.value = `收到訂金 ${formatMoney(amt)}，開立收據，帳單怪的 HP 減少了！`
}
function payRest() {
  if (!invoiced.value) {
    narration.value = '還沒轉為發票，無法收款。'
    return
  }
  const rest = owed.value
  if (rest === 0) return
  receipts.value = [...receipts.value, rest]
  narration.value = `收齊餘額 ${formatMoney(rest)}，帳單怪被打倒了！`
}
function toggleDiscount() {
  if (hasPaid.value) return
  discount.value = discount.value.kind === 'amount' ? PERCENT : AMOUNT
  narration.value = `折扣切換為「${discountLabel.value}」，總額變為 ${formatMoney(total.value)}。`
}
</script>

<template>
  <HouseLayout id="inv" :narration="narration">
    <div class="grid md:grid-cols-2 gap-4 font-cjk text-ink">
      <div class="flex flex-col gap-3">
        <div data-testid="inv-enemy" class="bg-win-bg border-4 border-win-border rounded-[10px] p-3">
          <p class="text-lg">帳單怪 <span v-if="defeated" data-testid="inv-defeated">（已被打倒）</span></p>
          <div class="h-4 border-2 border-win-border bg-white" role="progressbar" aria-label="帳單怪 HP" :aria-valuenow="hpPct">
            <div data-testid="inv-hp-bar" class="h-full bg-red-500" :style="{ width: hpPct + '%' }" />
          </div>
          <p class="text-sm" data-testid="inv-hp">HP {{ formatMoney(owed) }} / {{ formatMoney(total) }}</p>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" data-testid="inv-to-invoice" class="bg-win-bg border-4 border-win-border rounded-[10px] px-3 py-2 min-h-10 disabled:opacity-50" :disabled="invoiced" @click="toInvoice">轉為發票</button>
          <button type="button" data-testid="inv-deposit" class="bg-win-bg border-4 border-win-border rounded-[10px] px-3 py-2 min-h-10 disabled:opacity-50" :disabled="defeated" @click="payDeposit">收訂金</button>
          <button type="button" data-testid="inv-pay-rest" class="bg-win-bg border-4 border-win-border rounded-[10px] px-3 py-2 min-h-10 disabled:opacity-50" :disabled="defeated" @click="payRest">收齊餘額</button>
          <button type="button" data-testid="inv-toggle-discount" class="bg-win-bg border-4 border-win-border rounded-[10px] px-3 py-2 min-h-10 disabled:opacity-50" :disabled="hasPaid" @click="toggleDiscount">切換折扣（{{ discountLabel }}）</button>
        </div>
      </div>

      <div class="bg-white border-4 border-win-border rounded-[10px] p-3 text-sm" data-testid="inv-doc">
        <p class="text-base mb-2" data-testid="inv-doc-title">{{ invoiced ? '發票' : '報價單' }}</p>
        <ul class="space-y-1">
          <li v-for="l in lines" :key="l.name" class="flex justify-between gap-2">
            <span>{{ l.name }}<template v-if="l.qty > 1"> × {{ l.qty }}</template></span>
            <span>{{ formatMoney(l.qty * l.unitCents) }}</span>
          </li>
        </ul>
        <hr class="my-2" />
        <p class="flex justify-between"><span>小計</span><span data-testid="inv-subtotal">{{ formatMoney(sub) }}</span></p>
        <p class="flex justify-between"><span>折扣（{{ discountLabel }}）</span><span>-{{ formatMoney(sub - total) }}</span></p>
        <p class="flex justify-between"><span>總額</span><span data-testid="inv-total">{{ formatMoney(total) }}</span></p>
        <p class="flex justify-between"><span>已收</span><span data-testid="inv-paid">{{ formatMoney(total - owed) }}</span></p>
        <p class="flex justify-between"><span>未收餘額</span><span data-testid="inv-due">{{ formatMoney(owed) }}</span></p>
        <p class="mt-1" data-testid="inv-receipt-count">收據 {{ receipts.length }} 張</p>
      </div>
    </div>
  </HouseLayout>
</template>
