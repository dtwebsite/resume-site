<script setup lang="ts">
import { computed, ref } from 'vue'
import HouseLayout from '../HouseLayout.vue'
import { dispatch, report, type RepairCall, type Technician } from './logic'

const REGIONS = ['北嶺', '南灣', '東原', '西谷']
const CATEGORIES = ['水電', '電器', '門窗', '網路']
const TEMPLATES = [
  { title: '廚房水管漏水', category: '水電', region: '北嶺' },
  { title: '冷氣無法啟動', category: '電器', region: '南灣' },
  { title: '大門鎖芯卡死', category: '門窗', region: '東原' },
  { title: '網路時斷時續', category: '網路', region: '西谷' },
]

const technicians = ref<Technician[]>([
  { id: 't1', name: '阿木', region: '北嶺', load: 1 },
  { id: 't2', name: '小河', region: '北嶺', load: 0 },
  { id: 't3', name: '大山', region: '南灣', load: 0 },
  { id: 't4', name: '長風', region: '東原', load: 2 },
  { id: 't5', name: '細雨', region: '西谷', load: 0 },
])
const calls = ref<RepairCall[]>([])
const nextTemplate = ref(0)
const narration = ref('維修指揮中心開啟。請點「報案」接收一張新的維修單。')

const counts = computed(() => report(calls.value))
const maxCount = computed(() => Math.max(1, ...CATEGORIES.map((c) => counts.value[c] ?? 0)))
const techOf = (id?: string) => technicians.value.find((x) => x.id === id)
const techsIn = (r: string) =>
  technicians.value.map((t) => (t.region === r ? t.name + '(' + t.load + ')' : '')).filter(Boolean).join('、') || '無'

function newCall() {
  const tpl = TEMPLATES[nextTemplate.value % TEMPLATES.length]
  const n = calls.value.length + 1
  nextTemplate.value++
  calls.value = [...calls.value, { id: 'c' + n, ...tpl, status: 'open' }]
  narration.value = `新報案：${tpl.region}「${tpl.title}」，請派工。`
}
function patch(id: string, fn: (c: RepairCall) => RepairCall) {
  calls.value = calls.value.map((c) => (c.id === id ? fn(c) : c))
}
function doDispatch(id: string) {
  const c = calls.value.find((x) => x.id === id)
  if (!c || c.status !== 'open') return
  try {
    const tech = dispatch(c, technicians.value)
    tech.load++
    patch(id, (x) => ({ ...x, status: 'dispatched', technicianId: tech.id }))
    narration.value = `已派工：${tech.name}（${tech.region}，手上 ${tech.load} 件）前往處理「${c.title}」。`
  } catch (e) {
    narration.value = (e as Error).message
  }
}
function doDone(id: string) {
  const c = calls.value.find((x) => x.id === id)
  if (!c || c.status !== 'dispatched') return
  const tech = techOf(c.technicianId)
  if (tech) tech.load = Math.max(0, tech.load - 1)
  patch(id, (x) => ({ ...x, status: 'done' }))
  narration.value = `「${c.title}」已完工，${c.category}類完工件數加一。`
}
const statusLabel = { open: '待派工', dispatched: '處理中', done: '已完工' } as const
const btn = 'bg-win-bg border-4 border-win-border rounded-[10px] px-3 py-2 min-h-10'
</script>

<template>
  <HouseLayout id="fix" :narration="narration">
    <div class="font-cjk text-ink flex flex-col gap-3">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-2" data-testid="fix-map">
        <div v-for="r in REGIONS" :key="r" :data-testid="'fix-region-' + r" class="bg-win-bg border-4 border-win-border rounded-[10px] p-2 text-sm">
          <h3 class="text-base">{{ r }}</h3>
          <p>技工：{{ techsIn(r) }}</p>
          <p>待處理：{{ calls.filter((c) => c.region === r && c.status !== 'done').length }} 件</p>
        </div>
      </div>
      <button type="button" data-testid="fix-new-call" :class="btn" @click="newCall">報案</button>
      <ul class="space-y-2">
        <li v-for="c in calls" :key="c.id" :data-testid="'fix-call-' + c.id" class="bg-white border-2 border-win-border rounded p-2 text-sm">
          <p>{{ c.region }}・{{ c.category }}：{{ c.title }}</p>
          <p :data-testid="'fix-status-' + c.id">{{ statusLabel[c.status] }}<template v-if="c.technicianId">（{{ techOf(c.technicianId)?.name }}）</template></p>
          <button v-if="c.status === 'open'" type="button" :data-testid="'fix-dispatch-' + c.id" :class="btn" @click="doDispatch(c.id)">派工</button>
          <button v-else-if="c.status === 'dispatched'" type="button" :data-testid="'fix-done-' + c.id" :class="btn" @click="doDone(c.id)">完工</button>
        </li>
      </ul>
      <section class="bg-win-bg border-4 border-win-border rounded-[10px] p-2" data-testid="fix-chart">
        <h3 class="text-base mb-2">各類別完工件數</h3>
        <div v-for="cat in CATEGORIES" :key="cat" class="flex items-center gap-2 text-sm mb-1">
          <span class="w-12">{{ cat }}</span>
          <span class="bg-hilite h-4 inline-block" :style="{ width: ((counts[cat] ?? 0) / maxCount) * 60 + '%' }" />
          <span :data-testid="'fix-count-' + cat">{{ counts[cat] ?? 0 }}</span>
        </div>
      </section>
    </div>
  </HouseLayout>
</template>
