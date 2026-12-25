import { describe, it, expect } from 'vitest'
import { houseContent } from '@/data/houses'

describe('作品屋內容', () => {
  it('7 間屋都有一句話介紹、技術標籤與功能清單', () => {
    expect(Object.keys(houseContent).sort()).toEqual(['book', 'edu', 'eng', 'erp', 'fix', 'hire', 'inv'])
    for (const h of Object.values(houseContent)) {
      expect(h.oneLiner.length).toBeGreaterThan(0)
      expect(h.tech.length).toBeGreaterThanOrEqual(3)
      expect(h.features.length).toBeGreaterThanOrEqual(6)
    }
  })
})
