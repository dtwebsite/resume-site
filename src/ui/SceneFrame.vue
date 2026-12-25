<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useViewport } from '@/lib/viewport'

defineProps<{ bg?: string }>()
const { isMobile } = useViewport()

const W = 1280
const H = 800
const scale = ref(1)
function fit() {
  scale.value = Math.min(window.innerWidth / W, window.innerHeight / H)
}
fit()
onMounted(() => {
  fit()
  window.addEventListener('resize', fit)
})
onBeforeUnmount(() => window.removeEventListener('resize', fit))
</script>

<template>
  <div v-if="isMobile" class="w-full min-h-screen overflow-x-hidden" :style="{ background: bg ?? '#8CD068' }">
    <slot :isMobile="true" />
  </div>
  <div v-else class="fixed inset-0 overflow-hidden grid place-items-center bg-black">
    <div
      data-testid="stage"
      class="relative overflow-hidden shrink-0"
      :style="{
        width: W + 'px',
        height: H + 'px',
        transform: 'scale(' + scale + ')',
        transformOrigin: 'center center',
        background: bg ?? '#8CD068',
      }"
    >
      <slot :isMobile="false" />
    </div>
  </div>
</template>
