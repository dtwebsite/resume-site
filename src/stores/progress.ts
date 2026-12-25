import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

const KEY = 'resume-progress'

function load(): string[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const v = JSON.parse(raw)
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []
  } catch {
    return []
  }
}

export const useProgress = defineStore('progress', () => {
  const visited = ref<string[]>(load())
  const total = 9
  const allVisited = computed(() => visited.value.length >= total)

  function visit(id: string) {
    if (visited.value.includes(id)) return
    visited.value = [...visited.value, id]
    try {
      localStorage.setItem(KEY, JSON.stringify(visited.value))
    } catch {
      // 儲存被禁用時，進度只留在記憶體
    }
  }

  return { visited, total, allVisited, visit }
})
