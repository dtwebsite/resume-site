// PDF 履歷用的 AI Studio 重點。數字皆取自 ai-studio 資料庫（data/studio.db），並註明日期。
import { studioStats } from './studioStats'

export const aiPitch = {
  tag: '最大優勢',
  headline: '請我一位，等於帶進一支 64 名 AI 員工的開發團隊',
  sub: '我自建的 AI 開發辦公室 ai-studio：需求拆單、AI 寫程式、雙軸審查、測試把關、自動合併——24 小時輪班、全年無休，人只負責拍板。',
  facts: [
    { value: '64 名', label: '在職 AI 員工', note: '開發 40、隊長審查 20、QA 4' },
    { value: '24 小時', label: '輪班不停工', note: '全天每個時段都有交付' },
    { value: studioStats[0].value, label: '完成工作單', note: '實際運作 72 天完成' },
    { value: studioStats[1].value, label: '涵蓋專案', note: '同時推進' },
  ],
  // 72 天＝2026/7/13–12/21 間工作單有活動紀錄的天數（台灣時間），不是日曆天數
  source: 'ai-studio 資料庫；在職員工數截至 2026-12-26，工作單與專案數截至 2026-12-21，運作天數以有派工紀錄的日子計',
  flow: ['需求拆單', 'AI 寫程式', '雙軸審查', '測試把關', '自動合併'],
  meta: '這份履歷與互動網站本身，也是 ai-studio 派出 16 張工作單由 AI 員工完成。',
} as const

// 過去作品（自傳所列、2026-12-26 確認網站仍可開啟者）。依使用者要求：不附網址、不寫客戶名，以產業代稱介紹。
export const pastWorks: { name: string; tech: string }[] = [
  { name: '專利商標事務所官網', tech: 'Laravel 5 + jQuery' },
  { name: '食品軟式包裝廠官網', tech: 'Laravel 7 + jQuery' },
  { name: '知識內容電商官網', tech: 'Laravel 8 + jQuery' },
  { name: '接案公司內部 ERP', tech: 'Vue 2 + Laravel 9' },
  { name: '玩具批發 ERP', tech: 'Vue 2 + Laravel 9' },
  { name: '太陽眼鏡製造商官網', tech: 'CodeIgniter 3 + jQuery' },
  { name: '地方政府機關內部網站', tech: '長期外包維護' },
]

export const siteUrl = 'https://dtwebsite.github.io/resume-site/'
export const pdfFileName = 'dennis-resume.pdf'
