<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import PixelWindow from './PixelWindow.vue'

const props = defineProps<{ text: string; speaker?: string }>()
const emit = defineEmits<{ done: [] }>()

const shown = ref(0)
let timer: ReturnType<typeof setInterval> | null = null
let finished = false

function stop() {
  if (timer) clearInterval(timer)
  timer = null
}

function finish() {
  shown.value = props.text.length
  stop()
  if (!finished) {
    finished = true
    emit('done')
  }
}

function start() {
  stop()
  finished = false
  shown.value = 0
  if (props.text.length === 0) return finish()
  // 尊重 prefers-reduced-motion：不做打字機效果，直接顯示全文
  if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return finish()
  }
  timer = setInterval(() => {
    shown.value++
    if (shown.value >= props.text.length) finish()
  }, 30)
}

function advance() {
  if (!finished) finish()
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Enter') advance()
}

watch(() => props.text, start)
onMounted(() => {
  start()
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  stop()
  window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <div data-testid="dialog" class="cursor-pointer select-none" @click="advance">
    <PixelWindow :title="speaker">
      <p class="min-h-[3em] leading-relaxed whitespace-pre-wrap">{{ text.slice(0, shown) }}</p>
    </PixelWindow>
  </div>
</template>
