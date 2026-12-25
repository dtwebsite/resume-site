<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import SceneFrame from '@/ui/SceneFrame.vue'
import TopNav from '@/ui/TopNav.vue'
import DialogBox from '@/ui/DialogBox.vue'
import House from '@/sprites/House.vue'
import Tree from '@/sprites/Tree.vue'
import { useProgress } from '@/stores/progress'
import { buildings, buildingInfo, buildingPath, type BuildingId } from '@/data/world'

const router = useRouter()
const progress = useProgress()
const selected = ref<BuildingId | null>(null)
const info = computed(() => (selected.value ? buildingInfo(selected.value) : null))

function select(id: BuildingId) {
  selected.value = id
  progress.visit(id)
}
function enter() {
  if (selected.value) router.push(buildingPath(selected.value))
}

const trees = [
  [20, 20], [70, 60], [20, 300], [60, 560], [1200, 40], [1210, 560], [700, 40], [440, 640],
  [1150, 640], [300, 80], [980, 640], [760, 640],
]
</script>

<template>
  <SceneFrame>
    <template #default="{ isMobile }">
      <TopNav />
      <div
        class="absolute top-14 right-2 z-10 bg-win-bg border-4 border-win-border rounded-[10px] px-3 py-1 font-cjk text-sm text-ink"
        data-testid="world-count"
      >探索 {{ progress.visited.length }} / {{ progress.total }}</div>

      <div :class="isMobile ? 'pt-24 pb-64' : 'absolute inset-0'">
        <div :class="isMobile ? 'overflow-x-auto' : 'absolute inset-0'" data-testid="world-map-scroll">
          <div class="relative bg-grass" style="width: 1280px; height: 800px">
            <div class="absolute left-0 right-0 bg-path" style="top: 400px; height: 40px" />
            <div class="absolute bg-path" style="left: 620px; top: 200px; width: 40px; height: 240px" />
            <div class="absolute bg-water rounded-[40px]" style="left: 20px; top: 650px; width: 200px; height: 110px" />
            <Tree v-for="(t, i) in trees" :key="i" class="absolute" :style="{ left: t[0] + 'px', top: t[1] + 'px' }" :size="56" />
            <button
              v-for="b in buildings"
              :key="b.id"
              type="button"
              class="absolute flex flex-col items-center font-cjk text-sm text-ink"
              :class="selected === b.id ? 'outline outline-4 outline-hilite' : ''"
              :style="{ left: b.x + 'px', top: b.y + 'px' }"
              :aria-label="buildingInfo(b.id).name"
              :data-testid="'world-building-' + b.id"
              @click="select(b.id)"
            >
              <House :roof="buildingInfo(b.id).roof" :size="b.id === 'studio' ? 140 : 96" />
              <span class="bg-win-bg border-2 border-win-border rounded px-1">{{ buildingInfo(b.id).name }}</span>
              <span v-if="progress.visited.includes(b.id)" class="text-xs bg-hilite px-1 rounded">已探索</span>
            </button>
          </div>
        </div>

        <ul v-if="isMobile" class="grid grid-cols-2 gap-2 p-3 font-cjk text-sm" data-testid="world-list">
          <li v-for="b in buildings" :key="b.id">
            <button
              type="button"
              class="w-full min-h-[44px] bg-win-bg border-4 border-win-border rounded-[10px] px-2 text-ink"
              :data-testid="'world-list-' + b.id"
              @click="select(b.id)"
            >{{ buildingInfo(b.id).name }}</button>
          </li>
        </ul>
      </div>

      <div
        :class="isMobile ? 'fixed bottom-0 left-0 right-0 z-20 p-2' : 'absolute bottom-4 left-6 right-6 z-20'"
        class="flex flex-col gap-2"
      >
        <div
          v-if="progress.allVisited"
          class="bg-hilite border-4 border-win-border rounded-[10px] px-3 py-2 font-cjk text-ink text-sm"
          data-testid="world-congrats"
        >恭喜！你已探索全部 9 棟建築，感謝你看完這座小鎮。</div>
        <template v-if="info">
          <DialogBox :speaker="info.name" :text="info.oneLiner" />
          <button
            type="button"
            class="self-end min-h-[44px] bg-win-bg border-4 border-win-border rounded-[10px] px-4 font-cjk text-ink"
            data-testid="world-enter"
            @click="enter"
          >▶ 進去看看</button>
        </template>
        <DialogBox v-else text="點選一棟建築，看看裡面有什麼。" />
      </div>
    </template>
  </SceneFrame>
</template>
