import { toCents } from '@/lib/money'

export type Discount = { kind: 'amount' | 'percent'; value: number }
export type Line = { name: string; qty: number; unitCents: number }

/** 假資料：後台系統建置 18,000、收款與報表模組 6,000、主機與維護 12 × 300 */
export const lines: Line[] = [
  { name: '後台系統建置', qty: 1, unitCents: toCents(18000) },
  { name: '收款與報表模組', qty: 1, unitCents: toCents(6000) },
  { name: '主機與維護（月）', qty: 12, unitCents: toCents(300) },
]

export const DEPOSIT_CENTS = 500_000

/** 小計（分）：各項 數量 × 單價 加總 */
export function subtotal(ls: Line[]): number {
  return ls.reduce((s, l) => s + Math.round(l.qty * l.unitCents), 0)
}

/** 套用折扣，結果四捨五入到分、不小於 0。amount 的 value 為「分」，percent 的 value 為百分比 */
export function applyDiscount(subtotalCents: number, d: Discount): number {
  const off = d.kind === 'amount' ? Math.round(d.value) : Math.round((subtotalCents * d.value) / 100)
  return Math.max(0, subtotalCents - Math.max(0, off))
}

/** 未收餘額：只有收據會扣（訂金單不在 receipts 內），不小於 0 */
export function due(totalCents: number, receiptsCents: number[]): number {
  const paid = receiptsCents.reduce((s, r) => s + r, 0)
  return Math.max(0, totalCents - paid)
}
