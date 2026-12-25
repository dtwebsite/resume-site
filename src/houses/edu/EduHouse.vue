<script setup lang="ts">
import { computed, ref } from 'vue'
import HouseLayout from '../HouseLayout.vue'
import PixelWindow from '@/ui/PixelWindow.vue'
import { countries, requiredDocs, schools, students } from './logic'

const studentId = ref(students[0].id)
// 每位學生的學歷所在國家可獨立切換
const eduCountry = ref<Record<string, string>>(
  Object.fromEntries(students.map((s) => [s.id, s.educationCountry])),
)
const narration = ref('請選擇一位學生，三間學校的申請文件清單會依學歷所在國家即時變化。')

const student = computed(() => students.find((s) => s.id === studentId.value)!)
const country = computed(() => eduCountry.value[studentId.value])
const lists = computed(() =>
  schools.map((sc) => ({ school: sc, docs: requiredDocs(sc, country.value) })),
)

function pickStudent(id: string) {
  studentId.value = id
  const s = students.find((x) => x.id === id)!
  narration.value = `已選擇${s.name}，國籍為${s.nationality}，學歷所在國家為${eduCountry.value[id]}；文件要求以學歷所在國家為準。`
}
function pickCountry(c: string) {
  eduCountry.value[studentId.value] = c
  const total = schools.reduce((n, sc) => n + requiredDocs(sc, c).length, 0)
  narration.value = `已將${student.value.name}的學歷所在國家切換為${c}，三間學校共需 ${total} 份文件。`
}
</script>

<template>
  <HouseLayout id="edu" :narration="narration">
    <div class="flex flex-col gap-3 font-cjk text-ink">
      <PixelWindow title="學生">
        <div class="flex flex-wrap gap-2">
          <button
            v-for="s in students"
            :key="s.id"
            type="button"
            :data-testid="`edu-student-${s.id}`"
            :aria-pressed="s.id === studentId"
            class="border-4 border-win-border rounded-[10px] px-3 py-1 min-h-[40px] text-sm"
            :class="s.id === studentId ? 'bg-hilite' : 'bg-win-bg'"
            @click="pickStudent(s.id)"
          >{{ s.id === studentId ? '▶ ' : '' }}{{ s.name }}（國籍：{{ s.nationality }}）</button>
        </div>
        <div class="mt-3 flex flex-wrap items-center gap-2 text-sm">
          <span>學歷所在國家：</span>
          <button
            v-for="c in countries"
            :key="c"
            type="button"
            :data-testid="`edu-country-${c}`"
            :aria-pressed="c === country"
            class="border-4 border-win-border rounded-[10px] px-3 py-1 min-h-[40px]"
            :class="c === country ? 'bg-hilite' : 'bg-win-bg'"
            @click="pickCountry(c)"
          >{{ c }}</button>
        </div>
      </PixelWindow>

      <div class="grid gap-3 md:grid-cols-3">
        <PixelWindow v-for="l in lists" :key="l.school.id" :title="l.school.name">
          <p class="text-sm mb-1" :data-testid="`edu-count-${l.school.id}`">需要 {{ l.docs.length }} 份文件</p>
          <ul class="list-disc pl-5 space-y-1 text-sm" :data-testid="`edu-docs-${l.school.id}`">
            <li v-for="d in l.docs" :key="d" data-testid="edu-doc">{{ d }}</li>
          </ul>
        </PixelWindow>
      </div>
    </div>
  </HouseLayout>
</template>
