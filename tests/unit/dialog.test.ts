import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import DialogBox from '@/ui/DialogBox.vue'

describe('DialogBox', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('打字中 click → 立即顯示全文並 emit done 一次，之後再 click 不再 emit', async () => {
    const w = mount(DialogBox, { props: { text: '你好，世界！這是一段對話。' } })
    await vi.advanceTimersByTimeAsync(60)
    expect(w.text()).not.toContain('這是一段對話。')
    await w.find('[data-testid="dialog"]').trigger('click')
    expect(w.text()).toContain('你好，世界！這是一段對話。')
    expect(w.emitted('done')).toHaveLength(1)
    await w.find('[data-testid="dialog"]').trigger('click')
    await vi.advanceTimersByTimeAsync(1000)
    expect(w.emitted('done')).toHaveLength(1)
  })

  it('連續 5 次 click → done 只 1 次', async () => {
    const w = mount(DialogBox, { props: { text: '連點測試連點測試' } })
    for (let i = 0; i < 5; i++) await w.find('[data-testid="dialog"]').trigger('click')
    await vi.advanceTimersByTimeAsync(1000)
    expect(w.emitted('done')).toHaveLength(1)
  })

  it('自然打完也只 emit 一次', async () => {
    const w = mount(DialogBox, { props: { text: '短句' } })
    await vi.advanceTimersByTimeAsync(1000)
    expect(w.emitted('done')).toHaveLength(1)
  })
})
