export type Stage = 'pending' | 'working' | 'done' | 'invoiced'

export interface Job {
  id: string
  title: string
  stage: Stage
  workerId?: string
  /** 完工報告摘要（complete 時產生） */
  report?: string
  /** 開發票日期，格式 YYYY-MM-DD */
  invoicedOn?: string
  paid?: boolean
}

export const OVERDUE_DAYS = 30

function expectStage(job: Job, from: Stage, action: string) {
  if (job.stage !== from) {
    throw new Error(`工程單「${job.title}」目前為 ${job.stage}，無法${action}`)
  }
}

export function assign(job: Job, workerId: string): Job {
  expectStage(job, 'pending', '指派')
  if (!workerId) throw new Error('必須指定工人')
  return { ...job, stage: 'working', workerId }
}

export function complete(job: Job): Job {
  expectStage(job, 'working', '完工')
  return { ...job, stage: 'done', report: `${job.title}：由 ${job.workerId} 完成施工，已提交完工報告。` }
}

export function invoice(job: Job, today: string = isoDate(new Date())): Job {
  expectStage(job, 'done', '開發票')
  return { ...job, stage: 'invoiced', invoicedOn: today }
}

export function isoDate(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

function dayNumber(iso: string): number {
  const [y, m, d] = iso.split('-').map(Number)
  return Math.floor(Date.UTC(y, m - 1, d) / 86_400_000)
}

/** 已開發票、未收款且超過 30 天的工程單 */
export function overdue(jobs: Job[], today: string): Job[] {
  const t = dayNumber(today)
  return jobs.filter(
    (j) => j.stage === 'invoiced' && !j.paid && !!j.invoicedOn && t - dayNumber(j.invoicedOn) > OVERDUE_DAYS,
  )
}
