<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import SceneFrame from '@/ui/SceneFrame.vue'
import PixelWindow from '@/ui/PixelWindow.vue'
import MenuList from '@/ui/MenuList.vue'
import DialogBox from '@/ui/DialogBox.vue'
import Hero from '@/sprites/Hero.vue'
import TitleBackdrop from '@/sprites/TitleBackdrop.vue'
import { ageOn } from '@/lib/age'
import { profile } from '@/data/profile'

const router = useRouter()
const age = ageOn(profile.birthday, new Date())

const entries = [
  { id: 'start', label: '開始冒險', to: '/world', hint: '走進作品小鎮，逐間參觀 Dennis 做過的系統。' },
  { id: 'profile', label: '快速看履歷', to: '/profile', hint: '不想玩也沒關係，直接看角色卡：技能、經歷與聯絡方式。' },
  { id: 'studio', label: '直接看代表作', to: '/studio', hint: '前往 AI Studio 研究所，看 AI 員工如何把一張需求做到合併。' },
]
const items = entries.map(({ id, label }) => ({ id, label }))
const cursor = ref(0)
const hint = computed(() => entries[cursor.value].hint)
const menuRef = ref<{ $el: HTMLElement } | null>(null)

function go(id: string) {
  const e = entries.find((x) => x.id === id)
  if (e) router.push(e.to)
}

onMounted(() => menuRef.value?.$el?.focus({ preventScroll: true }))
</script>

<template>
  <SceneFrame bg="#78B8F0">
    <template #default="{ isMobile }">
      <div v-if="!isMobile" class="absolute inset-0 font-cjk text-ink" data-testid="title-desktop">
        <TitleBackdrop />
        <div class="absolute top-16 left-0 right-0 text-center">
          <h1 class="title-text text-8xl font-pixel tracking-widest" data-testid="title-name">DENNIS</h1>
          <p class="inline-block mt-4 px-6 py-2 bg-roof-red text-white text-2xl rounded border-4 border-white" data-testid="title-badge">網頁工程師 冒險記</p>
        </div>
        <div class="absolute left-20 top-72 w-80">
          <PixelWindow title="角色資料">
            <dl class="leading-8 text-base">
              <div>生日：{{ profile.birthday }}</div>
              <div data-testid="title-level">Lv.{{ age }}</div>
              <div>經驗：{{ profile.experience }}</div>
              <div>出身：{{ profile.hometown }}</div>
            </dl>
          </PixelWindow>
        </div>
        <div class="absolute left-1/2 -translate-x-1/2 top-80"><Hero :size="160" /></div>
        <div class="absolute right-20 top-72 w-80">
          <PixelWindow><MenuList ref="menuRef" v-model="cursor" :items="items" class="text-xl" @select="go" /></PixelWindow>
        </div>
        <div class="absolute left-20 right-20 bottom-8"><DialogBox :text="hint" /></div>
      </div>

      <div v-else class="relative flex flex-col items-center gap-4 p-4 font-cjk text-ink" data-testid="title-mobile">
        <TitleBackdrop />
        <div class="relative text-center">
          <h1 class="title-text text-5xl font-pixel tracking-widest" data-testid="title-name">DENNIS</h1>
          <p class="inline-block mt-3 px-4 py-1 bg-roof-red text-white text-base rounded border-2 border-white" data-testid="title-badge">網頁工程師 冒險記</p>
        </div>
        <div class="relative"><Hero :size="96" /></div>
        <div class="relative w-full">
          <PixelWindow><MenuList ref="menuRef" v-model="cursor" :items="items" class="text-lg" @select="go" /></PixelWindow>
        </div>
        <div class="relative w-full">
          <PixelWindow title="角色資料">
            <dl class="leading-7 text-base">
              <div>生日：{{ profile.birthday }}</div>
              <div data-testid="title-level">Lv.{{ age }}</div>
              <div>經驗：{{ profile.experience }}</div>
              <div>出身：{{ profile.hometown }}</div>
            </dl>
          </PixelWindow>
        </div>
        <div class="relative w-full"><DialogBox :text="hint" /></div>
      </div>
    </template>
  </SceneFrame>
</template>

<style scoped>
.title-text {
  color: #f8d030;
  -webkit-text-stroke: 3px #484878;
  paint-order: stroke fill;
  text-shadow: 4px 4px 0 #484878;
}
</style>
