// 個人資料（本人已同意公開）。年齡與 Lv 一律由 birthday 依今天日期計算，不寫死。
export const profile = {
  name: 'Dennis',
  title: '全端網頁工程師',
  birthday: '1994-11-24',
  experience: 'Web 開發 10 年以上',
  hometown: '台灣 台中',
  email: 'a0981038610@gmail.com',
  github: 'https://github.com/dtwebsite',
} as const

export type BadgeKind = 'MAIN' | 'SUB' | 'GEAR' | 'SPECIAL'

export interface SkillBadge {
  id: string
  name: string
  kind: BadgeKind
  desc: string
  skills: string[]
}

export const badges: SkillBadge[] = [
  { id: 'backend', name: '後端', kind: 'MAIN', desc: 'Laravel 為主力，十年以上 PHP 開發，商業系統的 API、權限、排程與報表。', skills: ['PHP', 'Laravel', 'CodeIgniter 3', 'REST API', 'Queue / Redis', 'PDF / Excel', 'Google Apps Script'] },
  { id: 'frontend', name: '前端', kind: 'MAIN', desc: '從 jQuery 一路走到 Vue 3 + TypeScript，前後端分離的後台 SPA 與互動體驗。', skills: ['Vue 3', 'Vue 2', 'TypeScript', 'Tailwind', 'Bootstrap / BootstrapVue', 'Vuetify', 'Vite', 'jQuery'] },
  { id: 'data', name: '資料', kind: 'SUB', desc: '資料表設計、查詢效能、爬蟲擷取與跨平台資料搬遷。', skills: ['MySQL / MariaDB', 'MongoDB', 'Redis', 'Guzzle / Puppeteer 爬蟲', '資料搬遷'] },
  { id: 'ops', name: '維運', kind: 'SUB', desc: '在 VPS 自建 Linux + Nginx + MariaDB + PHP，並用 Docker 維運多版本服務、快速架設環境。', skills: ['Docker', 'Nginx', 'Linux / CentOS', 'GCP / AWS / Linode', 'Git', 'WordPress'] },
  { id: 'test', name: '測試', kind: 'GEAR', desc: '後端 API 測試與前端 E2E，把關每次合併。', skills: ['PHPUnit', 'Playwright E2E', 'TDD'] },
  { id: 'ai', name: 'AI 協作', kind: 'SPECIAL', desc: '自建 AI 開發辦公室：需求拆單、AI 寫程式、雙軸審查、測試把關、自動合併。', skills: ['Claude Code', 'Codex', '多代理人派工', '自動審查與合併'] },
]
