<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import HouseLayout from '../HouseLayout.vue'
import { formatMoney } from '@/lib/money'
import { tenants, slotsFor, book, price, type Slot } from './logic'

const DATE = '2026-12-26'

const tenantIdx = ref(0)
const coachId = ref(tenants[0].coaches[0].id)
const serviceId = ref(tenants[0].services[0].id)
const packageLeft = ref(tenants.map((t) => t.packageLeft))
const slots = ref<Slot[]>(slotsFor(coachId.value, DATE))
const selectedId = ref<string | null>(null)
const narration = ref('請先選擇教練與服務，再點選可用的時段。')

const tenant = computed(() => tenants[tenantIdx.value])
const service = computed(() => tenant.value.services.find((s) => s.id === serviceId.value) ?? tenant.value.services[0])
const left = computed(() => packageLeft.value[tenantIdx.value])
const quote = computed(() => price(service.value, left.value))

// 切換教練時重新載入該教練的時段（已預約的時段由 bookedByCoach 保存）
const bookedByCoach = ref<Record<string, string[]>>({})
function load() {
  const booked = bookedByCoach.value[coachId.value] ?? []
  slots.value = slotsFor(coachId.value, DATE).map((s) => (booked.includes(s.id) ? { ...s, booked: true } : s))
  selectedId.value = null
}
watch(coachId, load)

function selectTenant(i: number) {
  if (i === tenantIdx.value) return
  tenantIdx.value = i
  coachId.value = tenants[i].coaches[0].id
  serviceId.value = tenants[i].services[0].id
  load()
  narration.value = `切換到「${tenants[i].brand}」，配色與服務項目已更新。`
}
function pick(s: Slot) {
  if (s.booked) {
    narration.value = `${s.time} 已被預約，請改選其他時段。`
    return
  }
  selectedId.value = s.id
  narration.value = `已選擇 ${s.time}，確認服務後請按「付款並預約」。`
}
function pay() {
  if (!selectedId.value) {
    narration.value = '還沒選擇時段，無法付款。'
    return
  }
  const id = selectedId.value
  try {
    const q = quote.value
    slots.value = book(slots.value, id)
    bookedByCoach.value = { ...bookedByCoach.value, [coachId.value]: [...(bookedByCoach.value[coachId.value] ?? []), id] }
    if (q.usePackage) packageLeft.value = packageLeft.value.map((n, i) => (i === tenantIdx.value ? n - 1 : n))
    selectedId.value = null
    narration.value = q.usePackage
      ? `預約成功！已扣一次套票，付款 ${formatMoney(0)}。`
      : `預約成功！已付款 ${formatMoney(q.pay)}。`
  } catch (e) {
    narration.value = e instanceof Error ? `預約失敗：${e.message}` : '預約失敗。'
  }
}
</script>

<template>
  <HouseLayout id="book" :narration="narration">
    <div class="flex flex-col gap-3 font-cjk text-ink" data-testid="book-root" :data-tenant="tenant.id" :style="{ '--brand': tenant.color }">
      <div class="flex flex-wrap gap-2">
        <button
          v-for="(t, i) in tenants"
          :key="t.id"
          type="button"
          :data-testid="`book-tenant-${t.id}`"
          class="border-4 border-win-border rounded-[10px] px-3 py-2 min-h-10"
          :style="i === tenantIdx ? { background: t.color, color: '#fff' } : {}"
          @click="selectTenant(i)"
        >{{ t.brand }}</button>
      </div>

      <div class="border-4 rounded-[10px] p-3" :style="{ borderColor: tenant.color }" data-testid="book-panel">
        <p class="text-lg" data-testid="book-brand" :style="{ color: tenant.color }">{{ tenant.brand }}</p>
        <div class="grid sm:grid-cols-2 gap-2 my-2 text-sm">
          <label class="flex flex-col gap-1">教練
            <select v-model="coachId" data-testid="book-coach" class="border-2 border-win-border rounded px-2 py-2 bg-white">
              <option v-for="c in tenant.coaches" :key="c.id" :value="c.id">{{ c.name }}</option>
            </select>
          </label>
          <label class="flex flex-col gap-1">服務
            <select v-model="serviceId" data-testid="book-service" class="border-2 border-win-border rounded px-2 py-2 bg-white">
              <option v-for="s in tenant.services" :key="s.id" :value="s.id">{{ s.name }}（{{ formatMoney(s.cents) }}）</option>
            </select>
          </label>
        </div>

        <p class="text-sm mb-1">日期 {{ DATE }}</p>
        <ul class="grid grid-cols-2 sm:grid-cols-3 gap-2" data-testid="book-slots">
          <li v-for="s in slots" :key="s.id">
            <button
              type="button"
              :data-testid="`book-slot-${s.time.slice(0, 2)}`"
              :data-booked="s.booked"
              class="w-full border-4 border-win-border rounded-[10px] px-2 py-2 min-h-10"
              :class="s.booked ? 'bg-gray-300 text-gray-600' : 'bg-white'"
              :style="s.id === selectedId ? { background: tenant.color, color: '#fff' } : {}"
              :disabled="s.booked"
              @click="pick(s)"
            >{{ s.time }} {{ s.booked ? '已預約' : s.id === selectedId ? '已選取' : '可預約' }}</button>
          </li>
        </ul>

        <div class="mt-3 text-sm flex flex-col gap-1">
          <p data-testid="book-package">剩餘套票 {{ left }} 次</p>
          <p data-testid="book-pay">應付 {{ formatMoney(quote.pay) }}{{ quote.usePackage ? '（使用套票）' : '' }}</p>
          <button
            type="button"
            data-testid="book-pay-btn"
            class="border-4 border-win-border rounded-[10px] px-3 py-2 min-h-10 text-white disabled:opacity-50"
            :style="{ background: tenant.color }"
            :disabled="!selectedId"
            @click="pay"
          >付款並預約</button>
        </div>
      </div>
    </div>
  </HouseLayout>
</template>
