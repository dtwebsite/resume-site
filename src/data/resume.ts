// PDF 履歷用的 AI Studio 重點。數字皆取自 ai-studio 資料庫（data/studio.db），並註明日期。
import { studioStats } from './studioStats'

export const aiPitch = {
  tag: '最大優勢',
  headline: '請我一位，等於帶進一支 64 名 AI 員工的開發團隊',
  sub: '我自建的 AI 開發辦公室 ai-studio：需求拆單、AI 寫程式、雙軸審查、測試把關、自動合併——24 小時輪班、全年無休，人只負責拍板。',
  facts: [
    { value: '64 名', label: '在職 AI 員工', note: '開發 40、隊長審查 20、QA 4' },
    { value: '24 小時', label: '輪班不停工', note: '全天每個時段都有交付' },
    { value: studioStats[0].value, label: '完成工作單', note: '2026/7/13 起' },
    { value: studioStats[1].value, label: '涵蓋專案', note: '同時推進' },
  ],
  source: 'ai-studio 資料庫；在職員工數截至 2026-12-26，工作單與專案數截至 2026-12-21',
  flow: ['需求拆單', 'AI 寫程式', '雙軸審查', '測試把關', '自動合併'],
  caseStudy:
    '實例：一個「改備註卻刪掉照片」的 bug，AI 先寫出會失敗的測試，審查退回兩輪、第 3 輪通過，全套 385 個測試綠燈後自動合併——派出後 45 分鐘上線，人沒有動手。',
  meta: '這份履歷與互動網站本身，也是 ai-studio 派出 16 張工作單由 AI 員工完成。',
} as const

export const siteUrl = 'https://dtwebsite.github.io/resume-site/'
export const pdfFileName = 'dennis-resume.pdf'
