import { describe, it, expect } from 'vitest'
import { lines, subtotal, applyDiscount, due } from '@/houses/inv/logic'

describe('inv logic', () => {
  it('subtotal = 2,760,000 分', () => {
    expect(subtotal(lines)).toBe(2_760_000)
  })
  it('amount 折 1,000（100,000 分）→ 2,660,000', () => {
    expect(applyDiscount(2_760_000, { kind: 'amount', value: 100_000 })).toBe(2_660_000)
  })
  it('percent 5% → 2,622,000', () => {
    expect(applyDiscount(2_760_000, { kind: 'percent', value: 5 })).toBe(2_622_000)
  })
  it('percent 33.333 四捨五入到分', () => {
    // 2,760,000 × 0.33333 = 919,990.8 → 919,991；餘 1,840,009
    expect(applyDiscount(2_760_000, { kind: 'percent', value: 33.333 })).toBe(1_840_009)
    expect(Number.isInteger(applyDiscount(1_000_001, { kind: 'percent', value: 33.333 }))).toBe(true)
  })
  it('折扣超過小計不為負', () => {
    expect(applyDiscount(1000, { kind: 'amount', value: 5000 })).toBe(0)
  })
  it('收訂金 500,000 後 due = 總額 − 500,000', () => {
    expect(due(2_622_000, [500_000])).toBe(2_122_000)
  })
  it('沒有收據時 due = 總額（訂金單不扣）', () => {
    expect(due(2_622_000, [])).toBe(2_622_000)
  })
  it('收齊後 due = 0，再收不為負', () => {
    expect(due(2_622_000, [500_000, 2_122_000])).toBe(0)
    expect(due(2_622_000, [500_000, 2_122_000, 100])).toBe(0)
  })
})
