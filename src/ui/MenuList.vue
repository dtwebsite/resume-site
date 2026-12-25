<script setup lang="ts">
export interface MenuItem {
  id: string
  label: string
  hint?: string
  disabled?: boolean
}

const props = defineProps<{ items: MenuItem[] }>()
const cursor = defineModel<number>({ default: 0 })
const emit = defineEmits<{ select: [id: string] }>()

function choose(i: number) {
  const it = props.items[i]
  if (it && !it.disabled) emit('select', it.id)
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    cursor.value = Math.min(props.items.length - 1, cursor.value + 1)
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    cursor.value = Math.max(0, cursor.value - 1)
  } else if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    choose(cursor.value)
  }
}
</script>

<template>
  <div class="flex flex-col font-cjk" role="menu" tabindex="0" data-testid="menu" @keydown="onKey">
    <button
      v-for="(it, i) in items"
      :key="it.id"
      type="button"
      :data-testid="`menu-${it.id}`"
      :disabled="it.disabled"
      class="text-left px-2 py-1 flex items-center gap-2 disabled:opacity-40"
      :class="{ 'bg-win-inner/40': i === cursor }"
      @mouseenter="cursor = i"
      @click="choose(i)"
    >
      <span class="w-4 text-hilite" aria-hidden="true">{{ i === cursor ? '▶' : '' }}</span>
      <span>{{ it.label }}</span>
      <span v-if="it.hint" class="text-xs opacity-60 ml-auto">{{ it.hint }}</span>
    </button>
  </div>
</template>
