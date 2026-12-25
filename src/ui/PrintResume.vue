<script setup lang="ts">
import { badges, profile } from '@/data/profile'
import { career, education } from '@/data/career'
import { houseContent, houseMeta, type HouseId } from '@/data/houses'

const ids = Object.keys(houseMeta) as HouseId[]
</script>

<template>
  <article class="print-resume font-sans text-black bg-white p-8" data-testid="print-resume">
    <h1 class="text-3xl font-bold">{{ profile.name }}</h1>
    <p class="text-lg">{{ profile.title }}</p>
    <p class="mt-2 text-sm">
      Email：{{ profile.email }}　GitHub：{{ profile.github }}<br />
      出身：{{ profile.hometown }}　經驗：{{ profile.experience }}
    </p>

    <h2 class="text-xl font-bold mt-5 border-b border-black">技能</h2>
    <ul class="text-sm mt-1">
      <li v-for="b in badges" :key="b.id"><strong>{{ b.name }}</strong>：{{ b.skills.join('、') }}</li>
    </ul>

    <template v-if="career.length">
      <h2 class="text-xl font-bold mt-5 border-b border-black">工作經歷</h2>
      <ul class="text-sm mt-1">
        <li v-for="c in career" :key="c.period + c.org">{{ c.period }} {{ c.org }} {{ c.role }}：{{ c.summary }}</li>
      </ul>
    </template>
    <template v-if="education.length">
      <h2 class="text-xl font-bold mt-5 border-b border-black">學歷</h2>
      <ul class="text-sm mt-1">
        <li v-for="c in education" :key="c.period + c.org">{{ c.period }} {{ c.org }} {{ c.role }}：{{ c.summary }}</li>
      </ul>
    </template>

    <h2 class="text-xl font-bold mt-5 border-b border-black">作品</h2>
    <ul class="text-sm mt-1">
      <li v-for="id in ids" :key="id"><strong>{{ houseMeta[id].name }}</strong>：{{ houseContent[id].oneLiner }}</li>
      <li><strong>AI Studio</strong>：自建 AI 開發辦公室，需求拆單、AI 寫程式、雙軸審查、測試把關、自動合併。</li>
    </ul>
  </article>
</template>
