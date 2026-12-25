<script setup lang="ts">
// A4 履歷文件：#/resume 預覽、PDF 產生（scripts/build-pdf.mjs）與列印共用。
// 網頁字型（思源黑體）在 ResumeScene 載入，見該檔說明。
import Hero from '@/sprites/Hero.vue'
import { badges, profile } from '@/data/profile'
import { career, education } from '@/data/career'
import { houseContent, houseMeta, type HouseId } from '@/data/houses'
import { aiPitch, pastWorks, siteUrl } from '@/data/resume'
import { ageOn } from '@/lib/age'

const ids = Object.keys(houseMeta) as HouseId[]
const age = ageOn(profile.birthday, new Date())
const githubShort = profile.github.replace('https://', '')
const siteShort = siteUrl.replace('https://', '').replace(/\/$/, '')
</script>

<template>
  <article class="resume" data-testid="print-resume">
    <!-- 第 1 頁 -->
    <section class="page">
      <header class="head">
        <div class="avatar"><Hero :size="64" /></div>
        <div class="who">
          <h1 class="name">DENNIS</h1>
          <p class="title">{{ profile.title }}｜Laravel・Vue・AI 協作開發</p>
          <p class="meta">
            {{ profile.experience }}　{{ age }} 歲　{{ profile.hometown }}
          </p>
        </div>
        <ul class="contact">
          <li><span>Email</span><a :href="'mailto:' + profile.email">{{ profile.email }}</a></li>
          <li><span>GitHub</span><a :href="profile.github">{{ githubShort }}</a></li>
          <li><span>互動履歷</span><a :href="siteUrl">{{ siteShort }}</a></li>
        </ul>
      </header>

      <section class="pitch" data-testid="resume-ai">
        <p class="tag">★ {{ aiPitch.tag }}：AI STUDIO</p>
        <h2 class="headline">{{ aiPitch.headline }}</h2>
        <p class="sub">{{ aiPitch.sub }}</p>
        <div class="facts">
          <div v-for="f in aiPitch.facts" :key="f.label" class="fact">
            <strong>{{ f.value }}</strong>
            <span>{{ f.label }}</span>
            <small>{{ f.note }}</small>
          </div>
        </div>
        <ol class="flow">
          <li v-for="(s, i) in aiPitch.flow" :key="s"><b>{{ i + 1 }}</b>{{ s }}</li>
        </ol>
        <p class="note">{{ aiPitch.meta }}　<i>資料來源：{{ aiPitch.source }}</i></p>
      </section>

      <div class="cols">
        <div>
          <h3 class="sec">工作經歷</h3>
          <ul class="timeline">
            <li v-for="c in career" :key="c.period + c.org">
              <div class="row"><b>{{ c.org }}</b><em>{{ c.period }}</em></div>
              <div class="role">{{ c.role }}</div>
              <p v-if="c.summary">{{ c.summary }}</p>
            </li>
          </ul>
          <template v-if="education.length">
            <h3 class="sec">學歷</h3>
            <ul class="timeline">
              <li v-for="c in education" :key="c.period + c.org">
                <div class="row"><b>{{ c.org }}</b><em>{{ c.period }}</em></div>
                <div class="role">{{ c.role }}</div>
              </li>
            </ul>
          </template>
        </div>
        <div>
          <h3 class="sec">技能</h3>
          <div v-for="b in badges" :key="b.id" class="skill">
            <b>{{ b.name }}</b>
            <ul><li v-for="s in b.skills" :key="s">{{ s }}</li></ul>
          </div>
        </div>
      </div>
    </section>

    <!-- 第 2 頁 -->
    <section class="page">
      <h3 class="sec">作品</h3>
      <p class="intro">以下系統皆在互動履歷網站中以虛構資料重現，可直接操作：{{ siteShort }}</p>
      <div class="works">
        <div class="work star">
          <div class="row"><b>AI Studio：AI 開發辦公室</b></div>
          <p>自建多代理人派工平台：需求拆單、AI 寫程式、雙軸審查、測試把關、自動合併，並累積第二大腦經驗記憶，越做越懂專案。</p>
          <ul class="chips"><li>Claude Code</li><li>Codex</li><li>Node.js</li><li>SQLite</li><li>Playwright</li></ul>
        </div>
        <div v-for="id in ids" :key="id" class="work">
          <div class="row"><b>{{ houseMeta[id].name }}</b></div>
          <p>{{ houseContent[id].oneLiner }}</p>
          <ul class="feat">
            <li v-for="f in houseContent[id].features.slice(0, 3)" :key="f">{{ f }}</li>
          </ul>
          <ul class="chips"><li v-for="t in houseContent[id].tech" :key="t">{{ t }}</li></ul>
        </div>
        <!-- 7 套作品後右下角空一格，過去作品放這裡 -->
        <div class="work past-card">
          <div class="row"><b>過去作品</b></div>
          <ul class="past" data-testid="resume-past-works">
            <li v-for="w in pastWorks" :key="w.name"><b>{{ w.name }}</b><span>{{ w.tech }}</span></li>
          </ul>
        </div>
      </div>
      <footer class="foot">示範系統資料皆為虛構，不對應任何真實客戶。　{{ siteShort }}</footer>
    </section>
  </article>
</template>

<style scoped>
.resume {
  --ink: #303030;
  --navy: #484878;
  --sky: #a8b8e8;
  --gold: #f8d030;
  --red: #e0503c;
  --blue: #3878d0;
  color: var(--ink);
  background: #fff;
  font-family: 'Noto Sans TC', 'Noto Sans CJK TC', 'PingFang TC', 'Microsoft JhengHei', 'WenQuanYi Zen Hei', sans-serif;
  font-size: 9.5pt;
  line-height: 1.5;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}
.page {
  width: 210mm;
  min-height: 297mm;
  padding: 10mm 12mm;
  box-sizing: border-box;
  margin: 0 auto;
  break-after: page;
  background: #fff;
}
.page:last-child { break-after: auto; }
a { color: inherit; text-decoration: none; }

.head {
  display: flex;
  align-items: center;
  gap: 5mm;
  background: var(--navy);
  color: #fff;
  border-radius: 3mm;
  padding: 5mm 6mm;
  border-bottom: 2mm solid var(--gold);
}
.avatar { background: #fff; border-radius: 2mm; padding: 1.5mm; line-height: 0; }
.who { flex: 1; }
.name { font-family: 'Press Start 2P', monospace; font-size: 20pt; letter-spacing: 1pt; margin: 0 0 2mm; color: var(--gold); }
.title { font-size: 11pt; font-weight: 700; margin: 0; }
.meta { font-size: 9pt; margin: 1mm 0 0; opacity: 0.85; }
.contact { list-style: none; margin: 0; padding: 0; font-size: 8.5pt; }
.contact li { display: flex; gap: 2mm; }
.contact span { color: var(--gold); min-width: 14mm; }

.pitch {
  margin-top: 4mm;
  border: 0.8mm solid var(--navy);
  border-radius: 3mm;
  padding: 3mm 4.5mm;
  background: linear-gradient(135deg, #fffbe6 0%, #eef2ff 100%);
  position: relative;
}
.tag { display: inline-block; background: var(--gold); color: var(--ink); font-weight: 700; font-size: 8.5pt; padding: 0.5mm 2.5mm; border-radius: 1mm; margin: 0; }
.headline { font-size: 15pt; line-height: 1.3; margin: 1.5mm 0 1mm; color: var(--navy); }
.sub { margin: 0; font-size: 9.5pt; }
.facts { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3mm; margin-top: 2.5mm; }
.fact { background: #fff; border: 0.5mm solid var(--sky); border-radius: 2mm; padding: 1.5mm 1mm; text-align: center; }
.fact strong { display: block; font-size: 15pt; color: var(--red); line-height: 1.2; }
.fact span { display: block; font-weight: 700; font-size: 9pt; }
.fact small { display: block; font-size: 7.5pt; color: #666; }
.flow { list-style: none; display: flex; gap: 1.5mm; padding: 0; margin: 2.5mm 0 0; }
.flow li { flex: 1; text-align: center; background: var(--navy); color: #fff; font-size: 8.5pt; font-weight: 700; padding: 1.2mm 0; border-radius: 1mm; position: relative; }
.flow li b { color: var(--gold); margin-right: 1mm; }
.flow li:not(:last-child)::after { content: '▶'; position: absolute; right: -1.6mm; top: 50%; transform: translateY(-50%); color: var(--gold); font-size: 6pt; }
.note { margin: 1.5mm 0 0; font-size: 7.5pt; color: #555; }
.note i { font-style: normal; color: #888; }

.cols { display: grid; grid-template-columns: 1.35fr 1fr; gap: 6mm; margin-top: 4mm; }
.sec {
  font-size: 11pt;
  color: var(--navy);
  border-bottom: 0.6mm solid var(--navy);
  padding-bottom: 0.8mm;
  margin: 0 0 2.5mm;
}
.sec::before { content: '■ '; color: var(--red); }
.cols > div > .sec:not(:first-child) { margin-top: 3mm; }
.timeline { list-style: none; margin: 0; padding: 0 0 0 3mm; border-left: 0.6mm solid var(--sky); }
.timeline li { position: relative; margin-bottom: 1.8mm; }
.timeline li::before { content: ''; position: absolute; left: -4.4mm; top: 1.4mm; width: 2mm; height: 2mm; background: var(--gold); border: 0.4mm solid var(--navy); }
.row { display: flex; justify-content: space-between; gap: 2mm; align-items: baseline; }
.row em { font-style: normal; font-size: 8pt; color: #666; white-space: nowrap; }
.role { font-size: 8.5pt; color: var(--blue); font-weight: 700; }
.timeline p { margin: 0.3mm 0 0; font-size: 8.3pt; line-height: 1.45; }
.skill { margin-bottom: 2mm; }
.skill b { display: inline-block; background: var(--gold); padding: 0 1.8mm; border-radius: 0.8mm; font-size: 8.5pt; }
.skill ul, .chips { list-style: none; display: flex; flex-wrap: wrap; gap: 1mm; padding: 0; margin: 1mm 0 0; }
.skill li, .chips li { border: 0.35mm solid var(--sky); border-radius: 0.8mm; padding: 0 1.3mm; font-size: 8pt; }

.intro { margin: 0 0 3mm; font-size: 9pt; color: #555; }
.works { display: grid; grid-template-columns: 1fr 1fr; gap: 3.5mm; }
.work { border: 0.4mm solid var(--sky); border-radius: 2mm; padding: 3mm; break-inside: avoid; }
.work.star { grid-column: span 2; border: 0.8mm solid var(--navy); background: #fffbe6; }
.work p { margin: 1mm 0 0; font-size: 8.8pt; }
.feat { margin: 1mm 0 0; padding-left: 4mm; font-size: 8pt; color: #444; }
.past { list-style: none; padding: 0; margin: 1.5mm 0 0; }
.past li { display: flex; justify-content: space-between; gap: 2mm; font-size: 8.5pt; padding: 0.6mm 0; border-bottom: 0.3mm dashed var(--sky); }
.past li:last-child { border-bottom: 0; }
.past span { font-size: 8pt; color: #666; white-space: nowrap; }
.foot { margin-top: 5mm; font-size: 7.5pt; color: #888; text-align: center; }

@media screen {
  .page { box-shadow: 0 2mm 6mm rgba(0, 0, 0, 0.25); margin-bottom: 8mm; }
}
@page { size: A4; margin: 0; }
</style>
