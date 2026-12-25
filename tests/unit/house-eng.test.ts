import { describe, it, expect } from 'vitest'
import { assign, complete, invoice, overdue, type Job } from '@/houses/eng/logic'

const base: Job = { id: 'a', title: '水管更換', stage: 'pending' }

describe('eng logic', () => {
  it('合法流程走完 pending→working→done→invoiced', () => {
    const w = assign(base, 'w1')
    expect(w.stage).toBe('working')
    expect(w.workerId).toBe('w1')
    const d = complete(w)
    expect(d.stage).toBe('done')
    expect(d.report).toContain('水管更換')
    const i = invoice(d, '2026-12-01')
    expect(i.stage).toBe('invoiced')
    expect(i.invoicedOn).toBe('2026-12-01')
    expect(base.stage).toBe('pending')
  })
  it('pending 直接 complete 丟錯', () => {
    expect(() => complete(base)).toThrow(Error)
  })
  it('其他不合法轉換丟錯', () => {
    expect(() => invoice(base)).toThrow(Error)
    expect(() => assign(assign(base, 'w1'), 'w2')).toThrow(Error)
  })
  it('overdue 只算 invoiced 且超過 30 天', () => {
    const mk = (id: string, stage: Job['stage'], invoicedOn?: string, paid?: boolean): Job => ({ id, title: id, stage, invoicedOn, paid })
    const jobs = [
      mk('old', 'invoiced', '2026-11-01'),
      mk('edge', 'invoiced', '2026-11-25'), // 正好 30 天，不算
      mk('over31', 'invoiced', '2026-11-24'),
      mk('recent', 'invoiced', '2026-12-20'),
      mk('paid', 'invoiced', '2026-10-01', true),
      mk('done', 'done'),
      mk('pending', 'pending'),
    ]
    expect(overdue(jobs, '2026-12-25').map((j) => j.id)).toEqual(['old', 'over31'])
  })
})
