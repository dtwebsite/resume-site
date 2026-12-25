// 冒險紀錄（工作經歷與學歷）。內容待使用者提供後於 T15 填入；為空時畫面整區不顯示。
export interface CareerEntry {
  period: string
  org: string
  role: string
  summary: string
}

export const career: CareerEntry[] = []

export const education: CareerEntry[] = []
