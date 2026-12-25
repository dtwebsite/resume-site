import { houseContent, houseMeta, type HouseId } from './houses'

export type BuildingId = HouseId | 'studio' | 'profile'

// 座標以 1280×800 舞台計（建築左上角）
export const buildings: { id: BuildingId; x: number; y: number }[] = [
  { id: 'studio', x: 540, y: 90 },
  { id: 'profile', x: 1000, y: 110 },
  { id: 'inv', x: 120, y: 120 },
  { id: 'edu', x: 330, y: 260 },
  { id: 'eng', x: 760, y: 280 },
  { id: 'book', x: 140, y: 430 },
  { id: 'erp', x: 520, y: 450 },
  { id: 'hire', x: 900, y: 450 },
  { id: 'fix', x: 1080, y: 290 },
]

const special = {
  studio: { name: 'AI Studio 研究所', roof: '#8058C8', oneLiner: '看多個 AI 代理人如何分工，把一張需求從進件做到自動合併。' },
  profile: { name: '技能道館', roof: '#E0503C', oneLiner: '角色卡：我的經歷、技能與聯絡方式。' },
} as const

export function buildingInfo(id: BuildingId): { name: string; roof: string; oneLiner: string } {
  if (id === 'studio' || id === 'profile') return special[id]
  return { name: houseMeta[id].name, roof: houseMeta[id].roof, oneLiner: houseContent[id].oneLiner }
}

export function buildingPath(id: BuildingId): string {
  if (id === 'studio') return '/studio'
  if (id === 'profile') return '/profile'
  return `/house/${id}`
}
