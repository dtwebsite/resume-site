// 冒險紀錄（工作經歷與學歷），由新到舊。summary 選填：沒有就只顯示期間、單位與職稱。
export interface CareerEntry {
  period: string
  org: string
  role: string
  summary?: string
}

export const career: CareerEntry[] = [
  { period: '2024-10 ～ 在職中', org: 'KOHI STUDIO', role: '全端工程師' },
  { period: '2022-03 ～ 2024-09', org: '創想知識股份有限公司', role: '網頁工程師' },
  { period: '2017-07 ～ 2022-01', org: '捷爾威資訊有限公司', role: 'PHP 後端工程師' },
  { period: '2017-04 ～ 2017-07', org: '川流資訊', role: '實習生' },
]

export const education: CareerEntry[] = [
  { period: '2013-10 ～ 2017-07', org: '靜宜大學', role: '資訊工程學系 學士' },
]

/** 一行文字：「期間 單位 職稱」，有 summary 才接「：summary」。 */
export function careerLine(c: CareerEntry): string {
  const head = `${c.period} ${c.org} ${c.role}`
  return c.summary ? `${head}：${c.summary}` : head
}
