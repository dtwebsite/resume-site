<script setup lang="ts">
withDefaults(defineProps<{ roof?: string; size?: number }>(), { roof: '#E0503C', size: 96 })
</script>

<template>
  <svg class="pixel" :width="size" :height="size" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
    <rect x="1" y="2" width="14" height="3" :fill="roof" />
    <rect x="2" y="1" width="12" height="1" :fill="roof" />
    <rect x="0" y="5" width="16" height="1" fill="#303030" />
    <rect x="2" y="6" width="12" height="9" fill="#F0D8A0" />
    <rect x="2" y="14" width="12" height="1" fill="#D8B878" />
    <rect x="3" y="8" width="3" height="3" fill="#68B8F0" />
    <rect x="10" y="8" width="3" height="3" fill="#68B8F0" />
    <rect x="7" y="10" width="2" height="5" fill="#885830" />
  </svg>
</template>
