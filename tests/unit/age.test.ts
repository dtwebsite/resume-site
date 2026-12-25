import { describe, it, expect } from 'vitest'
import { ageOn } from '@/lib/age'

describe('ageOn 足歲', () => {
  it('生日前一天還是 31', () => {
    expect(ageOn('1994-11-24', new Date('2026-11-23'))).toBe(31)
  })
  it('生日當天變 32', () => {
    expect(ageOn('1994-11-24', new Date('2026-11-24'))).toBe(32)
  })
})
