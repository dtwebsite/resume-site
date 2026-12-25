<script setup lang="ts">
import { computed, ref } from 'vue'
import HouseLayout from '../HouseLayout.vue'
import { formatMoney } from '@/lib/money'
import {
  ALL_SKILLS, ALL_LANGUAGES, candidates, jobs, filterCandidates, quote,
} from './logic'

const skills = ref<string[]>([])
const languages = ref<string[]>([])
const minYears = ref(0)
const selectedId = ref<string | null>(null)
const jobId = ref<string | null>(null)
const narration = ref('求職者圖鑑已開啟。請勾選條件篩選，再選一位求職者配對職缺。')

const shown = computed(() =>
  filterCandidates(candidates, {
    skills: skills.value,
    languages: languages.value,
    minYears: Number.isFinite(minYears.value) ? minYears.value : 0,
  }),
)
const selected = computed(() => candidates.find((c) => c.id === selectedId.value) ?? null)
const job = computed(() => jobs.find((j) => j.id === jobId.value) ?? null)
const price = computed(() => (selected.value && job.value ? quote(selected.value, job.value) : null))

function toggle(list: string[], v: string): string[] {
  return list.includes(v) ? list.filter((x) => x !== v) : [...list, v]
}
function afterFilter() {
  if (selectedId.value && !shown.value.some((c) => c.id === selectedId.value)) {
    selectedId.value = null
    jobId.value = null
  }
  narration.value = shown.value.length === 0
    ? '圖鑑中找不到符合條件的求職者，請放寬條件。'
    : `篩選完成，圖鑑中有 ${shown.value.length} 位符合條件的求職者。`
}
function toggleSkill(s: string) { skills.value = toggle(skills.value, s); afterFilter() }
function toggleLang(l: string) { languages.value = toggle(languages.value, l); afterFilter() }
function pick(id: string) {
  selectedId.value = id
  jobId.value = null
  const c = candidates.find((x) => x.id === id)!
  narration.value = `已選擇求職者「${c.name}」，請選擇要配對的職缺。`
}
function pickJob(id: string) {
  if (!selected.value) return
  jobId.value = id
  const j = jobs.find((x) => x.id === id)!
  narration.value = `「${selected.value.name}」配對「${j.title}」，報價 ${formatMoney(quote(selected.value, j))}。`
}
</script>

<template>
  <HouseLayout id="hire" :narration="narration">
    <div class="grid md:grid-cols-[1fr_18rem] gap-4 font-cjk text-ink">
      <div class="flex flex-col gap-3">
        <div class="bg-win-bg border-4 border-win-border rounded-[10px] p-3 text-sm space-y-2">
          <div class="flex flex-wrap gap-2 items-center">
            <span>技能</span>
            <label v-for="s in ALL_SKILLS" :key="s" class="flex items-center gap-1 min-h-10 px-1">
              <input type="checkbox" :data-testid="'hire-skill-' + s" :checked="skills.includes(s)" @change="toggleSkill(s)" />{{ s }}
            </label>
          </div>
          <div class="flex flex-wrap gap-2 items-center">
            <span>語言</span>
            <label v-for="l in ALL_LANGUAGES" :key="l" class="flex items-center gap-1 min-h-10 px-1">
              <input type="checkbox" :data-testid="'hire-lang-' + l" :checked="languages.includes(l)" @change="toggleLang(l)" />{{ l }}
            </label>
          </div>
          <label class="flex items-center gap-2 min-h-10">最低年資
            <input v-model.number="minYears" type="number" min="0" max="20" data-testid="hire-min-years" class="w-20 border-2 border-win-border px-1 min-h-10" @change="afterFilter" />
          </label>
        </div>
        <p class="text-sm" data-testid="hire-count">符合 {{ shown.length }} 位</p>
        <ul class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2" data-testid="hire-list">
          <li v-for="c in shown" :key="c.id">
            <button
              type="button"
              data-testid="hire-card"
              :data-id="c.id"
              class="w-full text-left bg-white border-4 rounded-[10px] p-2 min-h-10 text-sm"
              :class="selectedId === c.id ? 'border-hilite' : 'border-win-border'"
              @click="pick(c.id)"
            >
              <span class="block text-base">{{ c.name }}</span>
              <span class="block">年資 {{ c.years }} 年</span>
              <span class="block">{{ c.skills.join('、') }}</span>
              <span class="block">{{ c.languages.join('、') }}</span>
            </button>
          </li>
        </ul>
        <p v-if="shown.length === 0" data-testid="hire-empty" class="text-sm">沒有符合條件的求職者</p>
      </div>

      <div class="bg-win-bg border-4 border-win-border rounded-[10px] p-3 text-sm space-y-2" data-testid="hire-match">
        <p class="text-base">配對職缺</p>
        <p v-if="!selected" data-testid="hire-hint">請先從圖鑑選一位求職者。</p>
        <template v-else>
          <p data-testid="hire-selected">{{ selected.name }}</p>
          <div class="flex flex-col gap-2">
            <button
              v-for="j in jobs" :key="j.id" type="button"
              :data-testid="'hire-job-' + j.id"
              class="bg-white border-4 rounded-[10px] px-3 py-2 min-h-10 text-left"
              :class="jobId === j.id ? 'border-hilite' : 'border-win-border'"
              @click="pickJob(j.id)"
            >{{ j.title }}（需 {{ j.required.join('、') }}）</button>
          </div>
        </template>
        <p v-if="price !== null" class="text-base" data-testid="hire-quote">報價 {{ formatMoney(price) }}</p>
      </div>
    </div>
  </HouseLayout>
</template>
