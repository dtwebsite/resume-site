// 冒險紀錄（工作經歷與學歷），由新到舊。summary 選填：沒有就只顯示期間、單位與職稱。
export interface CareerEntry {
  period: string
  org: string
  role: string
  summary?: string
}

export const career: CareerEntry[] = [
  {
    period: '2024-10 ～ 在職中',
    org: 'KOHI STUDIO',
    role: '全端工程師',
    summary:
      '香港外商接案公司。以 Laravel + Vue 3 + Tailwind 開發新專案（多為 ERP），將共用元件整合為 submodule 統一各專案；前端由 Vue 2 + BootstrapVue 升級為 Vue 3 + Tailwind，並將 jQuery + 原生 PHP 舊系統重構為 Laravel + Vue。',
  },
  {
    period: '2022-03 ～ 2024-09',
    org: '創想知識股份有限公司',
    role: '網頁工程師',
    summary:
      '接案公司，為加快交付改採前後端分離：前端由 jQuery + Bootstrap 改為 Vue + BootstrapVue，後端改為 API；獨自完成電商官網、ERP 等多個專案的開發與維護。',
  },
  {
    period: '2017-07 ～ 2022-01',
    org: '捷爾威資訊有限公司',
    role: 'PHP 後端工程師',
    summary:
      'LNMP + Laravel 的網站開發與維護；以 cURL / Guzzle 多線程、Node.js Puppeteer 爬蟲與 Excel 處理平台資料轉移；串接金流、OTP、SMS、CDN 等 API，並實作 Google Apps Script。',
  },
  {
    period: '2017-04 ～ 2017-07',
    org: '川流資訊',
    role: '實習生',
    summary: '大四主動爭取的第一份實習。在 WAMP 環境以 PHP、JavaScript 依客戶需求維護網站，學到 MVC 架構與 Git 版本控管。',
  },
]

export const education: CareerEntry[] = [
  { period: '2013-10 ～ 2017-07', org: '靜宜大學', role: '資訊工程學系 學士' },
]

/** 一行文字：「期間 單位 職稱」，有 summary 才接「：summary」。 */
export function careerLine(c: CareerEntry): string {
  const head = `${c.period} ${c.org} ${c.role}`
  return c.summary ? `${head}：${c.summary}` : head
}
