<script setup lang="ts">
import { computed, ref } from 'vue'
import SceneFrame from '@/ui/SceneFrame.vue'
import TopNav from '@/ui/TopNav.vue'
import PixelWindow from '@/ui/PixelWindow.vue'
import PrintResume from '@/ui/PrintResume.vue'
import Hero from '@/sprites/Hero.vue'
import { badges, profile } from '@/data/profile'
import { career, education } from '@/data/career'
import { ageOn } from '@/lib/age'

const age = computed(() => ageOn(profile.birthday, new Date()))
const idNo = profile.birthday.replace(/-/g, '')
const sourceUrl = 'https://github.com/dtwebsite/resume-site'
const hasAdventure = career.length > 0 || education.length > 0
const activeId = ref<string | null>(null)
const active = computed(() => badges.find((b) => b.id === activeId.value) ?? null)

function print() {
  window.print()
}
</script>

<template>
  <div>
    <SceneFrame class="screen-only">
      <TopNav />
      <div class="h-full overflow-y-auto grid md:grid-cols-2 gap-4 p-6 pt-14 font-cjk text-ink content-start">
        <PixelWindow title="角色卡">
          <div class="flex gap-4 items-start">
            <Hero :size="96" />
            <dl class="text-base leading-7">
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
              </div>
              <div>
                <a data-testid="profile-source" class="underline" :href="sourceUrl" target="_blank" rel="noopener">原始碼</a>
              </div>
            </dl>
          </div>
          <button
            type="button"
            data-testid="profile-print"
            class="mt-3 bg-win-bg border-4 border-win-border rounded-[10px] px-3 py-2 min-h-[40px] text-sm"
            @click="print"
          >列印履歷</button>
        </PixelWindow>

        <PixelWindow title="徽章盒">
          <div data-testid="badge-box">
            <div class="flex flex-wrap gap-2">
              <button
                v-for="b in badges"
                :key="b.id"
                type="button"
                :data-testid="'badge-' + b.id"
                :aria-pressed="activeId === b.id"
                class="border-4 border-win-border rounded-[10px] px-3 py-2 min-h-[40px] text-sm"
                :class="activeId === b.id ? 'bg-hilite' : 'bg-win-bg'"
                @click="activeId = activeId === b.id ? null : b.id"
              >{{ b.name }}</button>
            </div>
            <div v-if="active" class="mt-3" data-testid="badge-detail">
              <p class="text-sm">{{ active.desc }}</p>
              <ul class="flex flex-wrap gap-2 mt-2">
                <li v-for="s in active.skills" :key="s" class="border-2 border-win-inner rounded px-2 text-sm">{{ s }}</li>
              </ul>
            </div>
          </div>
        </PixelWindow>

        <PixelWindow v-if="hasAdventure" title="冒險紀錄" class="md:col-span-2">
          <ul data-testid="adventure-log" class="text-sm leading-6">
            <li v-for="c in [...career, ...education]" :key="c.period + c.org">
              {{ c.period }} {{ c.org }} {{ c.role }}：{{ c.summary }}
            </li>
          </ul>
        </PixelWindow>
      </div>
    </SceneFrame>
    <PrintResume class="print-only" />
  </div>
</template>
