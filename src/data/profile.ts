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
  { id: 'backend', name: '後端', kind: 'MAIN', desc: 'Laravel 為主力，十年以上 PHP 開發，商業系統的 API、權限、排程與報表。', skills: ['PHP', 'Laravel', 'REST API', 'Sanctum / Fortify', 'Queue / Redis', 'PDF / Excel'] },
  { id: 'frontend', name: '前端', kind: 'MAIN', desc: 'Vue 3 + TypeScript 打造後台 SPA，元件化、表單驗證與互動體驗。', skills: ['Vue 3', 'TypeScript', 'Tailwind', 'Vite', 'Vuetify', 'jQuery'] },
  { id: 'data', name: '資料', kind: 'SUB', desc: '資料表設計、查詢效能與跨版本資料搬遷。', skills: ['MySQL', 'MongoDB', 'Redis', '資料搬遷'] },
  { id: 'ops', name: '維運', kind: 'SUB', desc: '用 Docker 建開發與正式環境，管理 Linux 主機與部署。', skills: ['Docker', 'Nginx', 'Linux', 'AWS S3', 'WordPress'] },
  { id: 'test', name: '測試', kind: 'GEAR', desc: '後端 API 測試與前端 E2E，把關每次合併。', skills: ['PHPUnit', 'Playwright E2E', 'TDD'] },
  { id: 'ai', name: 'AI 協作', kind: 'SPECIAL', desc: '自建 AI 開發辦公室：需求拆單、AI 寫程式、雙軸審查、測試把關、自動合併。', skills: ['Claude Code', 'Codex', '多代理人派工', '自動審查與合併'] },
]
