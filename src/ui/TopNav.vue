<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape' && route.path !== '/') router.push('/world')
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <nav class="absolute top-2 right-2 z-10 flex gap-2 font-cjk text-sm">
    <RouterLink
      to="/world"
      data-testid="nav-map"
      class="bg-win-bg border-4 border-win-border rounded-[10px] px-3 py-1 text-ink"
    >地圖</RouterLink>
    <RouterLink
      to="/profile"
      data-testid="nav-profile"
      class="bg-win-bg border-4 border-win-border rounded-[10px] px-3 py-1 text-ink"
    >角色卡</RouterLink>
  </nav>
</template>
