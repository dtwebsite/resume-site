<script setup lang="ts">
withDefaults(defineProps<{ lit?: boolean; size?: number }>(), { lit: false, size: 64 })
</script>

<template>
  <svg class="pixel" :width="size" :height="size" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
    <rect x="4" y="1" width="8" height="6" fill="#303030" />
    <rect x="5" y="2" width="6" height="4" :fill="lit ? '#F8E070' : '#586078'" />
    <rect x="7" y="7" width="2" height="1" fill="#303030" />
    <rect x="1" y="8" width="14" height="2" fill="#B88850" />
    <rect x="2" y="10" width="2" height="5" fill="#885830" />
    <rect x="12" y="10" width="2" height="5" fill="#885830" />
  </svg>
</template>
