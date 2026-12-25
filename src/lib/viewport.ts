import { onBeforeUnmount, onMounted, ref } from 'vue'

export const MOBILE_BREAKPOINT = 768

export function useViewport() {
  const isMobile = ref(typeof window !== 'undefined' && window.innerWidth < MOBILE_BREAKPOINT)
  const update = () => {
    isMobile.value = window.innerWidth < MOBILE_BREAKPOINT
  }
  onMounted(() => {
    update()
    window.addEventListener('resize', update)
  })
  onBeforeUnmount(() => window.removeEventListener('resize', update))
  return { isMobile }
}
