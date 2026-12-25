import { describe, it, expect } from 'vitest'
import { steps, stations, desks } from '@/data/studio'

describe('AI Studio 劇情資料', () => {
  it('steps 共 7 筆、station 不遞減、最後一步為 5', () => {
    expect(steps.length).toBe(7)
    for (let i = 1; i < steps.length; i++) expect(steps[i].station).toBeGreaterThanOrEqual(steps[i - 1].station)
    expect(steps[steps.length - 1].station).toBe(5)
  })
  it('station 依序為 [0,1,2,3,3,4,5]', () => {
    expect(steps.map((s) => s.station)).toEqual([0, 1, 2, 3, 3, 4, 5])
  })
  it('6 個站點、4 張辦公桌，desk 指向存在的桌子', () => {
    expect(stations.length).toBe(6)
    expect(desks.map((d) => d.id)).toEqual(['planner', 'author', 'critic', 'tester'])
    for (const s of steps) if (s.desk) expect(desks.some((d) => d.id === s.desk)).toBe(true)
  })
  it('log 含真實紀錄重點', () => {
    const all = steps.flatMap((s) => s.log).join('\n')
    expect(all).toContain('385 passed')
    expect(all).toContain('3f3f415')
  })
})
