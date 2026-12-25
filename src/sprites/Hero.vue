<script setup lang="ts">
withDefaults(defineProps<{ size?: number }>(), { size: 48 })
</script>

<template>
  <svg class="pixel" :width="size" :height="size" viewBox="0 0 12 12" aria-label="主角">
    <rect x="3" y="1" width="6" height="2" fill="#E0503C" />
    <rect x="2" y="3" width="8" height="1" fill="#E0503C" />
    <rect x="3" y="4" width="6" height="3" fill="#F8D8B0" />
    <rect x="4" y="5" width="1" height="1" fill="#303030" />
    <rect x="7" y="5" width="1" height="1" fill="#303030" />
    <rect x="2" y="7" width="8" height="3" fill="#3878D0" />
    <rect x="1" y="7" width="1" height="2" fill="#F8D8B0" />
    <rect x="10" y="7" width="1" height="2" fill="#F8D8B0" />
    <rect x="3" y="10" width="2" height="1" fill="#484878" />
    <rect x="7" y="10" width="2" height="1" fill="#484878" />
  </svg>
</template>
