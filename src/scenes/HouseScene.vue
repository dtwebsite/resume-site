<script setup lang="ts">
import { computed, defineAsyncComponent } from 'vue'
import { useRoute } from 'vue-router'
import SceneFrame from '@/ui/SceneFrame.vue'
import TopNav from '@/ui/TopNav.vue'
import { houseMeta, type HouseId } from '@/data/houses'
import { useProgress } from '@/stores/progress'
import { registry } from '@/houses/registry'

const route = useRoute()
const progress = useProgress()
const id = computed(() => route.params.id as string)
const House = computed(() =>
  Object.hasOwn(houseMeta, id.value) ? defineAsyncComponent(registry[id.value as HouseId]) : null,
)
if (Object.hasOwn(houseMeta, id.value)) progress.visit(id.value)
</script>

<template>
  <SceneFrame>
    <TopNav />
    <component :is="House" v-if="House" :key="id" data-testid="scene-house" />
  </SceneFrame>
</template>
