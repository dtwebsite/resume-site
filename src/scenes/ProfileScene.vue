<script setup lang="ts">
import { computed } from 'vue'
import SceneFrame from '@/ui/SceneFrame.vue'
import TopNav from '@/ui/TopNav.vue'
import PixelWindow from '@/ui/PixelWindow.vue'
import ResumeDocument from '@/ui/ResumeDocument.vue'
import { pastWorks, pdfFileName } from '@/data/resume'
import Hero from '@/sprites/Hero.vue'
import { badges, profile } from '@/data/profile'
import { career, education } from '@/data/career'
import { ageOn } from '@/lib/age'

const age = computed(() => ageOn(profile.birthday, new Date()))
const idNo = profile.birthday.replace(/-/g, '')
const sourceUrl = 'https://github.com/dtwebsite/resume-site'
const hasAdventure = career.length > 0 || education.length > 0
const pdfUrl = import.meta.env.BASE_URL + pdfFileName
</script>

<template>
  <div>
    <SceneFrame class="screen-only">
      <TopNav />
      <div data-testid="profile-grid" class="h-full overflow-y-auto grid md:grid-cols-2 gap-3 p-4 pt-12 font-cjk text-ink content-start">
        <PixelWindow title="角色卡">
          <div class="flex gap-4 items-start">
            <Hero :size="96" />
            <dl class="text-base leading-6">
              <div data-testid="profile-idno">IDNo. {{ idNo }}</div>
              <div>{{ profile.name }}／{{ profile.title }}</div>
              <div>生日 {{ profile.birthday }}（{{ age }} 歲）</div>
              <div>經驗：{{ profile.experience }}</div>
              <div>出身：{{ profile.hometown }}</div>
              <div>
                Email：<a data-testid="profile-email" class="underline" :href="'mailto:' + profile.email">{{ profile.email }}</a>
              </div>
              <div>
                GitHub：<a data-testid="profile-github" class="underline" :href="profile.github" target="_blank" rel="noopener">{{ profile.github }}</a>
                <a data-testid="profile-source" class="underline ml-2" :href="sourceUrl" target="_blank" rel="noopener">原始碼</a>
              </div>
            </dl>
          </div>
          <div class="mt-2 flex gap-2">
            <a
              data-testid="profile-pdf"
              :href="pdfUrl"
              download="Dennis-履歷.pdf"
              class="bg-hilite border-4 border-win-border rounded-[10px] px-3 py-2 min-h-[40px] text-sm font-bold"
            >下載 PDF 履歷</a>
            <RouterLink
              data-testid="profile-resume-preview"
              to="/resume"
              class="bg-win-bg border-4 border-win-border rounded-[10px] px-3 py-2 min-h-[40px] text-sm"
            >線上預覽</RouterLink>
          </div>
          <!-- 過去作品只用產業代稱，不放客戶名稱與網址 -->
          <h3 class="mt-2 inline-block bg-hilite border-2 border-win-border rounded px-2 text-sm font-bold">過去作品</h3>
          <ul data-testid="profile-past-works" class="mt-1 grid grid-cols-2 gap-x-3 text-xs leading-4">
            <li v-for="w in pastWorks" :key="w.name">
              <span class="font-bold">{{ w.name }}</span><span class="ml-1 opacity-70">{{ w.tech }}</span>
            </li>
          </ul>
        </PixelWindow>

        <PixelWindow v-if="hasAdventure" title="冒險紀錄">
          <ul data-testid="adventure-log" class="space-y-2">
            <li v-for="c in [...career, ...education]" :key="c.period + c.org">
              <div class="text-sm font-bold">{{ c.org }}｜{{ c.role }}<span class="font-normal text-xs ml-2">{{ c.period }}</span></div>
              <p v-if="c.summary" class="text-xs leading-5">{{ c.summary }}</p>
            </li>
          </ul>
        </PixelWindow>

        <PixelWindow title="徽章盒" class="md:col-span-2">
          <!-- 技能全部直接顯示：面試官不用點擊就能看完整技術清單 -->
          <div data-testid="badge-box" class="grid md:grid-cols-3 gap-x-4 gap-y-3">
            <section v-for="b in badges" :key="b.id" :data-testid="'badge-' + b.id">
              <h3 class="inline-block bg-hilite border-2 border-win-border rounded px-2 text-sm font-bold">{{ b.name }}</h3>
              <p class="text-xs leading-5 mt-1">{{ b.desc }}</p>
              <ul class="flex flex-wrap gap-1.5 mt-1">
                <li v-for="s in b.skills" :key="s" class="border-2 border-win-inner rounded px-2 text-sm">{{ s }}</li>
              </ul>
            </section>
          </div>
        </PixelWindow>
      </div>
    </SceneFrame>
    <!-- 在角色卡按 Ctrl+P 也印出同一份 A4 履歷 -->
    <ResumeDocument class="print-only" />
  </div>
</template>
