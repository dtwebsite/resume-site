<script setup lang="ts">
defineProps<{ title?: string }>()
</script>

<template>
  <div class="bg-win-bg border-4 border-win-border rounded-[10px] p-1 font-cjk text-ink">
    <div class="border-2 border-win-inner rounded-md p-3">
      <div v-if="title" class="font-pixel text-xs mb-2 text-win-border">{{ title }}</div>
      <slot />
    </div>
  </div>
</template>
