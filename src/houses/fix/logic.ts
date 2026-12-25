export type CallStatus = 'open' | 'dispatched' | 'done'

export interface RepairCall {
  id: string
  title: string
  category: string
  region: string
  status: CallStatus
  technicianId?: string
}

export interface Technician {
  id: string
  name: string
  region: string
  /** 目前手上件數 */
  load: number
}

/** 回傳同地區技工中手上件數最少者；同數取 id 小者；該區無人丟 Error。 */
export function dispatch(call: Pick<RepairCall, 'region' | 'title'>, technicians: Technician[]): Technician {
  const pool = technicians.filter((t) => t.region === call.region)
  if (pool.length === 0) throw new Error(`「${call.region}」目前沒有可派工的技工`)
  return pool.reduce((best, t) => {
    if (t.load !== best.load) return t.load < best.load ? t : best
    return t.id < best.id ? t : best
  })
}

/** 各類別已完成件數 */
export function report(calls: Pick<RepairCall, 'category' | 'status'>[]): Record<string, number> {
  const out: Record<string, number> = {}
  for (const c of calls) {
    if (c.status === 'done') out[c.category] = (out[c.category] ?? 0) + 1
  }
  return out
}
