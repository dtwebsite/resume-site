import { describe, it, expect, beforeEach, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useProgress } from '@/stores/progress'

describe('progress store', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.restoreAllMocks()
    setActivePinia(createPinia())
  })

  it('同一個 id 拜訪兩次只算一次', () => {
    const p = useProgress()
    p.visit('inv')
    p.visit('inv')
    expect(p.visited).toHaveLength(1)
    expect(p.total).toBe(9)
    expect(p.allVisited).toBe(false)
  })

  it('localStorage 內容壞掉時從空開始、不丟例外', () => {
    localStorage.setItem('resume-progress', '{壞掉')
    expect(() => useProgress()).not.toThrow()
    expect(useProgress().visited).toEqual([])
  })

  it('localStorage.setItem 丟例外時 visit 不丟例外', () => {
    const p = useProgress()
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota')
    })
    expect(() => p.visit('edu')).not.toThrow()
    expect(p.visited).toEqual(['edu'])
  })
})
