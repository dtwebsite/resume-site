import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import MenuList from '@/ui/MenuList.vue'

const items = [
  { id: 'a', label: 'A' },
  { id: 'b', label: 'B' },
  { id: 'c', label: 'C' },
  { id: 'd', label: 'D', disabled: true },
]

function make(modelValue = 0) {
  return mount(MenuList, {
    props: {
      items,
      modelValue,
      'onUpdate:modelValue': (v: number) => w.setProps({ modelValue: v }),
    },
  })
}
let w: ReturnType<typeof make>

describe('MenuList', () => {
  it('按 ↓ 兩次游標到 index 2，游標項前有 ▶', async () => {
    w = make()
    await w.trigger('keydown', { key: 'ArrowDown' })
    await w.trigger('keydown', { key: 'ArrowDown' })
    expect(w.props('modelValue')).toBe(2)
    expect(w.findAll('button')[2].text()).toContain('▶')
  })

  it('最後一項按 ↓ 停在最後', async () => {
    w = make(3)
    await w.trigger('keydown', { key: 'ArrowDown' })
    expect(w.props('modelValue')).toBe(3)
  })

  it('disabled 項 Enter 不 emit select；一般項 Enter 會 emit', async () => {
    w = make(3)
    await w.trigger('keydown', { key: 'Enter' })
    expect(w.emitted('select')).toBeUndefined()
    await w.setProps({ modelValue: 1 })
    await w.trigger('keydown', { key: 'Enter' })
    expect(w.emitted('select')).toEqual([['b']])
  })
})
