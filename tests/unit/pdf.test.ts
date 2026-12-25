import { describe, it, expect } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

// 驗證產出的 PDF 履歷：文字可正確擷取（面試官複製、人力銀行／ATS 解析都靠它）。
// 曾發生：系統字型版思源黑體讓「工、人、自」被擷取成康熙部首「⼯、⼈、⾃」，關鍵字搜不到。
const pdfPath = join(process.cwd(), 'dist', 'dennis-resume.pdf')
const built = existsSync(pdfPath)

async function extract(): Promise<{ pages: number; text: string }> {
  const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs')
  const doc = await getDocument({ data: new Uint8Array(readFileSync(pdfPath)) }).promise
  let text = ''
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i)
    const content = await page.getTextContent()
    text += content.items.map((it) => ('str' in it ? it.str : '')).join('') + '\n'
  }
  return { pages: doc.numPages, text }
}

describe.skipIf(!built)('PDF 履歷（需先 npm run build:pdf）', () => {
  it('剛好兩頁 A4', async () => {
    expect((await extract()).pages).toBe(2)
  })

  it('擷取出的文字是正常中文，不是康熙部首', async () => {
    const { text } = await extract()
    expect(text).toContain('全端網頁工程師')
    expect(text).toContain('64 名 AI 員工')
    expect(text).toContain('自動合併')
    expect(text).not.toMatch(/[\u2E80-\u2FDF]/)
  })

  it('有過去作品，但不出現客戶名稱與公司／作品網址', async () => {
    const { text } = await extract()
    expect(text).toContain('過去作品')
    expect(text).not.toMatch(/聿磊|金山彩藝|大豐|PROHERO|經發局/i)
    expect(text).not.toMatch(/intellipro|creator-plus|web5000|velement|jinshan|proheroeyewear/i)
  })
})
