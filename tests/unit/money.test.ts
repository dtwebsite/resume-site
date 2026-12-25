import { describe, it, expect } from 'vitest'
import { formatMoney, toCents } from '@/lib/money'

describe('money', () => {
  it('0.1 + 0.2 以分計算為 $0.30', () => {
    expect(formatMoney(toCents(0.1) + toCents(0.2))).toBe('$0.30')
  })
  it('千分位與兩位小數', () => {
    expect(formatMoney(1234500)).toBe('$12,345.00')
  })
})
