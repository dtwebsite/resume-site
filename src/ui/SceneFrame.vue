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
    <!-- 外框用縮放後的尺寸佔位：視窗比 1280×800 小時，grid 置中才算得對（直接放 1280 寬的元素會被推到一側） -->
    <div class="relative overflow-hidden" :style="{ width: W * scale + 'px', height: H * scale + 'px' }">
      <div
        data-testid="stage"
        class="absolute left-0 top-0 overflow-hidden"
        :style="{
          width: W + 'px',
          height: H + 'px',
          transform: 'scale(' + scale + ')',
          transformOrigin: 'top left',
          background: bg ?? '#8CD068',
        }"
      >
        <slot :isMobile="false" />
      </div>
    </div>
  </div>
</template>
