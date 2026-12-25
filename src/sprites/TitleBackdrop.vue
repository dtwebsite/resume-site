<script setup lang="ts">
// 標題畫面背景：藍天、雲、樹林、草地（原創像素圖）
</script>

<template>
  <svg
    class="pixel absolute inset-0 w-full h-full pointer-events-none"
    viewBox="0 0 64 40"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
    data-testid="title-backdrop"
  >
    <rect x="0" y="0" width="64" height="40" fill="#78B8F0" />
    <g fill="#FFFFFF">
      <rect x="6" y="5" width="10" height="2" />
      <rect x="8" y="3" width="6" height="2" />
      <rect x="40" y="8" width="12" height="2" />
      <rect x="43" y="6" width="6" height="2" />
    </g>
    <g fill="#2F7A3A">
      <template v-for="i in 11" :key="i">
        <rect :x="(i - 1) * 6 - 1" y="22" width="6" height="6" />
        <rect :x="(i - 1) * 6" y="20" width="4" height="2" />
      </template>
    </g>
    <rect x="0" y="28" width="64" height="12" fill="#8CD068" />
    <g fill="#6CB050">
      <rect x="4" y="31" width="2" height="1" />
      <rect x="20" y="34" width="2" height="1" />
      <rect x="44" y="32" width="2" height="1" />
      <rect x="56" y="36" width="2" height="1" />
    </g>
  </svg>
</template>
