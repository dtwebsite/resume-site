<script setup lang="ts">
withDefaults(defineProps<{ size?: number }>(), { size: 48 })
</script>

<template>
  <svg class="pixel" :width="size" :height="size" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
    <rect x="4" y="1" width="8" height="2" fill="#2E7D32" />
    <rect x="2" y="3" width="12" height="7" fill="#2E7D32" />
    <rect x="3" y="8" width="10" height="3" fill="#1B5E20" />
    <rect x="7" y="11" width="2" height="4" fill="#885830" />
  </svg>
</template>
