import { describe, it, expect } from 'vitest'
import { initialStock, sell, toCustomOrder, lowStock } from '@/houses/erp/logic'

describe('erp logic', () => {
  it('售出後庫存減少並新增一筆 movement', () => {
    const s = initialStock()
    const n = sell(s, 'RING-01', 1, new Date('2026-01-01T00:00:00Z'))
    expect(n.items.find((i) => i.sku === 'RING-01')!.qty).toBe(3)
    expect(n.movements).toEqual([{ at: '2026-01-01T00:00:00.000Z', sku: 'RING-01', qty: 1, type: 'sale' }])
    expect(s.items.find((i) => i.sku === 'RING-01')!.qty).toBe(4)
  })
  it('超賣丟錯且庫存不變', () => {
    const s = initialStock()
    expect(() => sell(s, 'BROO-06', 2)).toThrow(Error)
    expect(s.items.find((i) => i.sku === 'BROO-06')!.qty).toBe(1)
    expect(s.movements).toHaveLength(0)
  })
  it('找不到 sku 或數量非法丟錯', () => {
    expect(() => sell(initialStock(), 'NOPE', 1)).toThrow()
    expect(() => sell(initialStock(), 'RING-01', 0)).toThrow()
  })
  it('低庫存清單正確（預設門檻 2）', () => {
    expect(lowStock(initialStock())).toEqual(['BRAC-04', 'BROO-06'])
    expect(lowStock(initialStock(), 3)).toEqual(['NECK-02', 'BRAC-04', 'BROO-06'])
    const n = sell(initialStock(), 'RING-01', 2)
    expect(lowStock(n)).toContain('RING-01')
  })
  it('轉訂製單：扣 1 件、寫 movement 與訂製單；無庫存丟錯', () => {
    const n = toCustomOrder(initialStock(), 'EAR-03')
    expect(n.items.find((i) => i.sku === 'EAR-03')!.qty).toBe(5)
    expect(n.movements[0].type).toBe('custom')
    expect(n.customOrders).toHaveLength(1)
    const empty = sell(initialStock(), 'BROO-06', 1)
    expect(() => toCustomOrder(empty, 'BROO-06')).toThrow(Error)
  })
})
