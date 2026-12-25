<script setup lang="ts">
import { computed, ref } from 'vue'
import HouseLayout from '../HouseLayout.vue'
import { assign, complete, invoice, overdue, isoDate, type Job, type Stage } from './logic'

const WORKERS = [
  { id: '阿木', name: '阿木師傅' },
  { id: '小河', name: '小河師傅' },
]
const COLUMNS: { stage: Stage; label: string }[] = [
  { stage: 'pending', label: '待派工' },
  { stage: 'working', label: '施工中' },
  { stage: 'done', label: '已完工' },
  { stage: 'invoiced', label: '已開發票' },
]

const today = isoDate(new Date())
function daysAgo(n: number): string {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return isoDate(d)
}

const jobs = ref<Job[]>([
  { id: 'j1', title: '屋頂防水修繕', stage: 'pending' },
  { id: 'j2', title: '廚房水管更換', stage: 'pending' },
  { id: 'j3', title: '舊案：外牆粉刷', stage: 'invoiced', workerId: '阿木', invoicedOn: daysAgo(45) },
])
const workerOf = ref<Record<string, string>>({})
const narration = ref('派工看板開啟。請為待派工的工程單選擇工人。')

const overdueJobs = computed(() => overdue(jobs.value, today))

function update(id: string, fn: (j: Job) => Job, ok: (j: Job) => string) {
  const idx = jobs.value.findIndex((j) => j.id === id)
  if (idx < 0) return
  try {
    const next = fn(jobs.value[idx])
    jobs.value = jobs.value.map((j, i) => (i === idx ? next : j))
    narration.value = ok(next)
  } catch (e) {
    narration.value = (e as Error).message
  }
}
function selectedWorker(id: string) {
  return workerOf.value[id] ?? WORKERS[0].id
}
function doAssign(id: string) {
  const w = selectedWorker(id)
  update(id, (j) => assign(j, w), (j) => `已指派 ${j.workerId} 承接「${j.title}」，工程單移至施工中。`)
}
function doComplete(id: string) {
  update(id, complete, (j) => `「${j.title}」完工，完工報告已產生，移至已完工。`)
}
function doInvoice(id: string) {
  update(id, (j) => invoice(j, today), (j) => `已為「${j.title}」開立發票，等待客戶付款。`)
}
const inStage = (s: Stage) => jobs.value.filter((j) => j.stage === s)
</script>

<template>
  <HouseLayout id="eng" :narration="narration">
    <div class="font-cjk text-ink flex flex-col gap-3">
      <p
        data-testid="eng-overdue-alert"
        :data-active="overdueJobs.length > 0"
        class="border-4 border-win-border rounded-[10px] px-3 py-2"
        :class="overdueJobs.length > 0 ? 'bg-hilite' : 'bg-win-bg opacity-60'"
      >
        欠款提醒：<span data-testid="eng-overdue-count">{{ overdueJobs.length }}</span> 張發票逾 30 天未收款
      </p>
      <div class="grid grid-cols-1 md:grid-cols-4 gap-3">
        <section v-for="c in COLUMNS" :key="c.stage" :data-testid="`eng-col-${c.stage}`" class="bg-win-bg border-4 border-win-border rounded-[10px] p-2 min-h-24">
          <h3 class="text-base mb-2">{{ c.label }}（{{ inStage(c.stage).length }}）</h3>
          <ul class="space-y-2">
            <li v-for="j in inStage(c.stage)" :key="j.id" :data-testid="`eng-card-${j.id}`" class="bg-white border-2 border-win-border rounded p-2 text-sm">
              <p>{{ j.title }}</p>
              <p v-if="j.workerId">工人：{{ j.workerId }}</p>
              <p v-if="j.report" :data-testid="`eng-report-${j.id}`">{{ j.report }}</p>
              <p v-if="j.invoicedOn">發票日：{{ j.invoicedOn }}</p>
              <p v-if="overdueJobs.some((o) => o.id === j.id)" class="font-bold">逾期未收款</p>
              <template v-if="j.stage === 'pending'">
                <select
                  :data-testid="`eng-worker-${j.id}`"
                  :aria-label="`${j.title} 派工對象`"
                  class="border-2 border-win-border bg-white min-h-10 w-full mt-1"
                  :value="selectedWorker(j.id)"
                  @change="workerOf[j.id] = ($event.target as HTMLSelectElement).value"
                >
                  <option v-for="w in WORKERS" :key="w.id" :value="w.id">{{ w.name }}</option>
                </select>
                <button type="button" :data-testid="`eng-assign-${j.id}`" class="bg-win-bg border-4 border-win-border rounded-[10px] px-3 py-2 min-h-10 mt-1 w-full" @click="doAssign(j.id)">指派工人</button>
              </template>
              <button v-else-if="j.stage === 'working'" type="button" :data-testid="`eng-complete-${j.id}`" class="bg-win-bg border-4 border-win-border rounded-[10px] px-3 py-2 min-h-10 mt-1 w-full" @click="doComplete(j.id)">完工</button>
              <button v-else-if="j.stage === 'done'" type="button" :data-testid="`eng-invoice-${j.id}`" class="bg-win-bg border-4 border-win-border rounded-[10px] px-3 py-2 min-h-10 mt-1 w-full" @click="doInvoice(j.id)">開發票</button>
            </li>
          </ul>
        </section>
      </div>
    </div>
  </HouseLayout>
</template>
