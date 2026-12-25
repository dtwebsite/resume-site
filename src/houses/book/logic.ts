import { toCents } from '@/lib/money'

export type Service = { id: string; name: string; cents: number }
export type Coach = { id: string; name: string }
export type Slot = { id: string; time: string; booked: boolean }
export type Tenant = {
  id: string
  brand: string
  color: string
  services: Service[]
  coaches: Coach[]
  packageLeft: number
}

export const tenants: Tenant[] = [
  {
    id: 'yoga',
    brand: '晨光瑜珈工作室',
    color: '#2E9E6B',
    services: [
      { id: 'y1', name: '私人瑜珈課', cents: toCents(1200) },
      { id: 'y2', name: '肩頸舒緩課', cents: toCents(900) },
    ],
    coaches: [
      { id: 'c1', name: '小葵教練' },
      { id: 'c2', name: '阿森教練' },
    ],
    packageLeft: 2,
  },
  {
    id: 'pet',
    brand: '毛毛星球美容院',
    color: '#C2549A',
    services: [
      { id: 'p1', name: '全身洗護', cents: toCents(800) },
      { id: 'p2', name: '造型修剪', cents: toCents(1500) },
    ],
    coaches: [
      { id: 'c3', name: '美容師小橘' },
      { id: 'c4', name: '美容師阿宏' },
    ],
    packageLeft: 0,
  },
]

const HOURS = [9, 10, 11, 14, 15, 16]

/** 某教練某日的時段（固定產生；部分時段預設已被預約，依教練與日期決定） */
export function slotsFor(coach: string, date: string): Slot[] {
  let seed = 0
  for (const ch of `${coach}|${date}`) seed = (seed * 31 + ch.charCodeAt(0)) % 9973
  return HOURS.map((h, i) => {
    const time = `${String(h).padStart(2, '0')}:00`
    return { id: `${coach}-${date}-${time}`, time, booked: (seed + i) % 4 === 0 }
  })
}

/** 預約時段：回傳新陣列；已預約或不存在丟 Error */
export function book(slots: Slot[], slotId: string): Slot[] {
  const target = slots.find((s) => s.id === slotId)
  if (!target) throw new Error('找不到此時段')
  if (target.booked) throw new Error('此時段已被預約')
  return slots.map((s) => (s.id === slotId ? { ...s, booked: true } : s))
}

/** 有套票時扣套票、付款 0；否則付單次價（分） */
export function price(service: Service, packageLeft: number): { pay: number; usePackage: boolean } {
  if (packageLeft > 0) return { pay: 0, usePackage: true }
  return { pay: Math.round(service.cents), usePackage: false }
}
