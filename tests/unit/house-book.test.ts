import { describe, it, expect } from 'vitest'
import { slotsFor, book, price, tenants } from '@/houses/book/logic'

describe('book logic', () => {
  it('slotsFor 同輸入結果穩定，且至少有一個可用時段', () => {
    const a = slotsFor('c1', '2026-12-26')
    expect(slotsFor('c1', '2026-12-26')).toEqual(a)
    expect(a.some((s) => !s.booked)).toBe(true)
  })
  it('同一時段不可預約兩次', () => {
    const slots = slotsFor('c1', '2026-12-26')
    const free = slots.find((s) => !s.booked)!
    const after = book(slots, free.id)
    expect(after.find((s) => s.id === free.id)!.booked).toBe(true)
    expect(() => book(after, free.id)).toThrow(Error)
  })
  it('book 不改動原陣列；不存在的時段丟 Error', () => {
    const slots = slotsFor('c1', '2026-12-26')
    const free = slots.find((s) => !s.booked)!
    book(slots, free.id)
    expect(slots.find((s) => s.id === free.id)!.booked).toBe(false)
    expect(() => book(slots, 'nope')).toThrow(Error)
  })
  it('有套票時扣套票、付款 0', () => {
    expect(price(tenants[0].services[0], 2)).toEqual({ pay: 0, usePackage: true })
  })
  it('無套票時付單次價（分）', () => {
    expect(price(tenants[0].services[0], 0)).toEqual({ pay: 120_000, usePackage: false })
  })
})
