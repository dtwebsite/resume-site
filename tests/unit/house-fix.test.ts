import { describe, it, expect } from 'vitest'
import { dispatch, report, type Technician } from '@/houses/fix/logic'

const t = (id: string, region: string, load: number): Technician => ({ id, name: id, region, load })
const call = { region: '北嶺', title: '漏水' }

describe('fix logic', () => {
  it('選同地區手上件數最少者', () => {
    const techs = [t('a', '北嶺', 3), t('b', '北嶺', 1), t('c', '南灣', 0)]
    expect(dispatch(call, techs).id).toBe('b')
  })
  it('件數相同取 id 小者', () => {
    const techs = [t('b', '北嶺', 2), t('a', '北嶺', 2)]
    expect(dispatch(call, techs).id).toBe('a')
  })
  it('該區無人丟錯', () => {
    expect(() => dispatch(call, [t('c', '南灣', 0)])).toThrow(Error)
    expect(() => dispatch(call, [])).toThrow(Error)
  })
  it('report 只計已完成', () => {
    const calls = [
      { category: '水電', status: 'done' as const },
      { category: '水電', status: 'done' as const },
      { category: '水電', status: 'open' as const },
      { category: '門窗', status: 'dispatched' as const },
      { category: '網路', status: 'done' as const },
    ]
    expect(report(calls)).toEqual({ 水電: 2, 網路: 1 })
  })
})
