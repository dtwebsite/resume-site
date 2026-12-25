<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { houseMeta, houseContent, type HouseId } from '@/data/houses'
import DialogBox from '@/ui/DialogBox.vue'
import PixelWindow from '@/ui/PixelWindow.vue'

const props = defineProps<{ id: HouseId; narration: string }>()
const router = useRouter()
const showFeatures = ref(false)
const meta = houseMeta[props.id]
const content = houseContent[props.id]
</script>

<template>
  <div class="relative flex flex-col gap-3 p-4 pt-14 min-h-[800px] max-md:min-h-screen font-cjk text-ink" data-testid="house-layout">
    <header class="flex flex-wrap items-center gap-2">
      <button
        type="button"
        data-testid="back-to-map"
        class="bg-win-bg border-4 border-win-border rounded-[10px] px-3 py-1"
        @click="router.push('/world')"
      >回地圖</button>
      <h1 class="text-2xl" data-testid="house-title">{{ meta.name }}</h1>
      <ul class="flex flex-wrap gap-1 text-xs" data-testid="house-tech">
        <li v-for="t in content.tech" :key="t" class="bg-win-bg border-2 border-win-border rounded px-2 py-0.5">{{ t }}</li>
      </ul>
    </header>

    <section class="flex-1" data-testid="house-play"><slot /></section>

    <DialogBox :text="narration" />

    <div class="flex items-center justify-between gap-2">
      <button
        type="button"
        data-testid="house-features-toggle"
        class="bg-win-bg border-4 border-win-border rounded-[10px] px-3 py-1"
        @click="showFeatures = true"
      >功能清單</button>
      <span class="text-xs" data-testid="house-fictional">示範資料皆為虛構</span>
    </div>

    <div v-if="showFeatures" class="absolute inset-0 z-20 grid place-items-center bg-black/50 p-4" data-testid="house-features-modal">
      <div class="max-w-xl w-full">
        <PixelWindow title="功能清單">
          <ul class="list-disc pl-5 space-y-1 text-sm" data-testid="house-features-list">
            <li v-for="f in content.features" :key="f" data-testid="house-feature">{{ f }}</li>
          </ul>
          <button
            type="button"
            data-testid="house-features-close"
            class="mt-3 bg-win-bg border-4 border-win-border rounded-[10px] px-3 py-1"
            @click="showFeatures = false"
          >關閉</button>
        </PixelWindow>
      </div>
    </div>
  </div>
</template>
