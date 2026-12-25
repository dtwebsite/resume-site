export type Item = { sku: string; name: string; qty: number; priceCents: number }
export type MovementType = 'sale' | 'custom'
export type Movement = { at: string; sku: string; qty: number; type: MovementType }
export type CustomOrder = { id: number; sku: string; name: string; at: string }
export type Stock = { items: Item[]; movements: Movement[]; customOrders: CustomOrder[] }

export const LOW_THRESHOLD = 2

/** 假資料：虛構珠寶庫存 */
export function initialStock(): Stock {
  return {
    items: [
      { sku: 'RING-01', name: '銀月戒指', qty: 4, priceCents: 320_000 },
      { sku: 'NECK-02', name: '星砂項鍊', qty: 3, priceCents: 580_000 },
      { sku: 'EAR-03', name: '珍珠耳環', qty: 6, priceCents: 240_000 },
      { sku: 'BRAC-04', name: '琥珀手鍊', qty: 2, priceCents: 410_000 },
      { sku: 'PEND-05', name: '翡翠墜飾', qty: 5, priceCents: 760_000 },
      { sku: 'BROO-06', name: '藍寶胸針', qty: 1, priceCents: 920_000 },
    ],
    movements: [],
    customOrders: [],
  }
}

function take(stock: Stock, sku: string, qty: number, type: MovementType, at: Date): Stock {
  if (!Number.isInteger(qty) || qty <= 0) throw new Error('數量必須是正整數')
  const item = stock.items.find((i) => i.sku === sku)
  if (!item) throw new Error(`找不到商品 ${sku}`)
  if (item.qty - qty < 0) throw new Error(`${item.name} 庫存不足`)
  return {
    ...stock,
    items: stock.items.map((i) => (i.sku === sku ? { ...i, qty: i.qty - qty } : i)),
    movements: [...stock.movements, { at: at.toISOString(), sku, qty, type }],
  }
}

/** 售出：庫存減少並寫入一筆異動；超賣丟 Error，原 stock 不變 */
export function sell(stock: Stock, sku: string, qty: number, at: Date = new Date()): Stock {
  return take(stock, sku, qty, 'sale', at)
}

/** 轉為訂製單：保留 1 件庫存做為底材，寫入異動與訂製單 */
export function toCustomOrder(stock: Stock, sku: string, at: Date = new Date()): Stock {
  const next = take(stock, sku, 1, 'custom', at)
  const item = stock.items.find((i) => i.sku === sku)!
  const id = stock.customOrders.length + 1
  return { ...next, customOrders: [...stock.customOrders, { id, sku, name: item.name, at: at.toISOString() }] }
}

/** 庫存 <= threshold 的 sku 清單 */
export function lowStock(stock: Stock, threshold: number = LOW_THRESHOLD): string[] {
  return stock.items.filter((i) => i.qty <= threshold).map((i) => i.sku)
}
