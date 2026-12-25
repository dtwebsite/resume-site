<script setup lang="ts">
withDefaults(defineProps<{ color?: string; size?: number }>(), { color: '#3878D0', size: 48 })
</script>

<template>
  <svg class="pixel" :width="size" :height="size" viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true">
    <rect x="3" y="1" width="6" height="2" fill="#484878" />
    <rect x="3" y="3" width="6" height="4" fill="#F8D8B0" />
    <rect x="4" y="4" width="1" height="1" fill="#303030" />
    <rect x="7" y="4" width="1" height="1" fill="#303030" />
    <rect x="2" y="7" width="8" height="4" :fill="color" />
  </svg>
</template>
