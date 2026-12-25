import { describe, it, expect } from 'vitest'
import { candidates, jobs, filterCandidates, quote } from '@/houses/hire/logic'

describe('hire logic', () => {
  it('資料量：12 位求職者、3 個職缺', () => {
    expect(candidates).toHaveLength(12)
    expect(jobs).toHaveLength(3)
  })
  it('無條件回傳全部', () => {
    expect(filterCandidates(candidates, { skills: [], languages: [], minYears: 0 })).toHaveLength(12)
  })
  it('多條件交集（技能全部符合）', () => {
    const r = filterCandidates(candidates, { skills: ['Vue', 'SQL'], languages: [], minYears: 0 })
    expect(r.map((c) => c.id)).toEqual(['c01', 'c06'])
  })
  it('技能 + 語言 + 年資交集', () => {
    const r = filterCandidates(candidates, { skills: ['Vue'], languages: ['日文'], minYears: 3 })
    expect(r.map((c) => c.id)).toEqual(['c06'])
  })
  it('minYears 邊界：等於也算', () => {
    const r = filterCandidates(candidates, { skills: ['Python'], languages: [], minYears: 4 })
    expect(r.map((c) => c.id)).toEqual(['c04', 'c07', 'c11'])
    const r2 = filterCandidates(candidates, { skills: ['Python'], languages: [], minYears: 5 })
    expect(r2.map((c) => c.id)).toEqual(['c04', 'c11'])
  })
  it('無結果回空陣列', () => {
    expect(filterCandidates(candidates, { skills: ['Python', '設計'], languages: [], minYears: 0 })).toEqual([])
    expect(filterCandidates(candidates, { skills: [], languages: [], minYears: 99 })).toEqual([])
  })
  it('quote：基本費 + 年資 + 符合技能，為整數分', () => {
    const c06 = candidates.find((c) => c.id === 'c06')!
    // 後端：3,500,000 + 5×100,000 + 2×200,000
    expect(quote(c06, jobs[1])).toBe(4_400_000)
    expect(Number.isInteger(quote(c06, jobs[0]))).toBe(true)
  })
  it('quote：技能全不符合只算基本費 + 年資', () => {
    const c05 = candidates.find((c) => c.id === 'c05')!
    expect(quote(c05, jobs[0])).toBe(3_000_000 + 100_000)
  })
})
