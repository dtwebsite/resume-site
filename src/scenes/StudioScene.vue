<script setup lang="ts">
import { computed, ref } from 'vue'
import SceneFrame from '@/ui/SceneFrame.vue'
import TopNav from '@/ui/TopNav.vue'
import PixelWindow from '@/ui/PixelWindow.vue'
import DialogBox from '@/ui/DialogBox.vue'
import Desk from '@/sprites/Desk.vue'
import Worker from '@/sprites/Worker.vue'
import { stations, desks, steps, whyPoints } from '@/data/studio'
import { studioStats, builtBy } from '@/data/studioStats'

const step = ref(0)
const current = computed(() => steps[step.value])
const log = computed(() => steps.slice(0, step.value + 1).flatMap((s) => s.log))
const colors: Record<string, string> = { planner: '#E0503C', author: '#3878D0', critic: '#8858C8', tester: '#38A858' }

function next() {
  if (step.value < steps.length - 1) step.value++
}
function restart() {
  step.value = 0
}
</script>

<template>
  <SceneFrame bg="#7860A8">
    <template #default="{ isMobile }">
      <TopNav />
      <div
        :class="isMobile ? 'p-3 pt-12 flex flex-col gap-3' : 'p-6 pt-14 flex flex-col gap-3 h-full'"
        data-testid="scene-studio"
      >
        <ol
          class="flex gap-2 font-cjk text-sm"
          :class="isMobile ? 'overflow-x-auto pb-1' : ''"
          data-testid="studio-stations"
        >
          <li
            v-for="(s, i) in stations"
            :key="s"
            :data-testid="'studio-station-' + i"
            :data-lit="i <= current.station ? 'true' : 'false'"
            class="shrink-0 rounded-md border-4 px-3 py-1 whitespace-nowrap"
            :class="
              i === current.station
                ? 'bg-hilite text-ink border-win-border'
                : i < current.station
                  ? 'bg-win-inner text-ink border-win-border'
                  : 'bg-win-bg/40 text-win-bg border-win-inner'
            "
          >
            {{ i + 1 }}. {{ s }}
          </li>
        </ol>

        <div :class="isMobile ? 'flex flex-col gap-3' : 'flex gap-4 flex-1 min-h-0'">
          <div :class="isMobile ? 'grid grid-cols-2 gap-3' : 'grid grid-cols-2 gap-4 flex-1 content-start'">
            <div
              v-for="d in desks"
              :key="d.id"
              :data-testid="'studio-desk-' + d.id"
              :data-active="current.desk === d.id ? 'true' : 'false'"
              class="relative bg-[#A890D8] rounded-md p-2 flex flex-col items-center font-cjk text-ink"
            >
              <div
                v-if="current.desk === d.id"
                data-testid="studio-bubble"
                class="bg-win-bg border-4 border-win-border rounded-[10px] px-2 py-1 text-sm mb-1 text-center"
              >
                {{ current.bubble }}
              </div>
              <div v-else class="mb-1 h-8" />
              <Worker :color="colors[d.id]" :size="isMobile ? 40 : 56" />
              <Desk :lit="current.desk === d.id" :size="isMobile ? 56 : 80" />
              <div class="text-sm">{{ d.role }}</div>
              <div class="font-pixel text-[10px]">{{ d.agent }}</div>
            </div>
          </div>

          <div :class="isMobile ? 'flex flex-col gap-3' : 'w-[420px] flex flex-col gap-3'">
            <details v-if="isMobile" data-testid="studio-log-panel">
              <summary class="font-cjk text-win-bg min-h-[40px] flex items-center cursor-pointer">電腦紀錄</summary>
              <PixelWindow title="電腦紀錄">
                <ul data-testid="studio-log" class="text-sm space-y-1">
                  <li v-for="(l, i) in log" :key="i">{{ l }}</li>
                </ul>
              </PixelWindow>
            </details>
            <PixelWindow v-else title="電腦紀錄">
              <ul data-testid="studio-log" class="text-sm space-y-1">
                <li v-for="(l, i) in log" :key="i">{{ l }}</li>
              </ul>
            </PixelWindow>

            <div data-testid="studio-why">
              <PixelWindow title="為什麼厲害">
                <ul class="text-sm space-y-1 list-disc pl-4">
                  <li v-for="w in whyPoints" :key="w">{{ w }}</li>
                </ul>
              </PixelWindow>
            </div>
          </div>
        </div>

        <div v-if="step === steps.length - 1" data-testid="studio-finale">
          <slot name="finale">
            <PixelWindow title="成果">
              <ul class="text-sm space-y-1">
                <li v-for="(st, i) in studioStats" :key="st.label" :data-testid="'studio-stat-' + i">
                  <span>{{ st.label }}</span>：<strong>{{ st.value }}</strong>
                  <span class="block text-xs opacity-70">來源：{{ st.source }}</span>
                </li>
              </ul>
              <a
                :href="builtBy.url"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="studio-built-by"
                class="inline-flex items-center min-h-[44px] mt-2 underline text-sm"
              >{{ builtBy.text }}</a>
            </PixelWindow>
          </slot>
        </div>

        <div class="flex gap-2 items-stretch" :class="isMobile ? '' : 'mt-auto'">
          <div class="flex-1">
            <DialogBox :text="current.narration" :speaker="'第 ' + step + ' 步'" />
          </div>
          <div class="flex flex-col gap-2 justify-center">
            <span class="sr-only" data-testid="studio-step">{{ step }}</span>
            <button
              type="button"
              data-testid="studio-next"
              aria-label="下一步"
              class="min-w-[48px] min-h-[44px] bg-win-bg border-4 border-win-border rounded-[10px] font-cjk text-ink disabled:opacity-40"
              :disabled="step >= steps.length - 1"
              @click="next"
            >▼</button>
            <button
              type="button"
              data-testid="studio-restart"
              class="min-w-[48px] min-h-[44px] px-2 bg-win-bg border-4 border-win-border rounded-[10px] font-cjk text-ink"
              @click="restart"
            >重來</button>
          </div>
        </div>
      </div>
    </template>
  </SceneFrame>
</template>
