import type { Component } from 'vue'
import type { HouseId } from '@/data/houses'

export const registry: Record<HouseId, () => Promise<Component>> = {
  inv: () => import('./inv/InvHouse.vue').then((m) => m.default),
  edu: () => import('./edu/EduHouse.vue').then((m) => m.default),
  eng: () => import('./eng/EngHouse.vue').then((m) => m.default),
  book: () => import('./book/BookHouse.vue').then((m) => m.default),
  erp: () => import('./erp/ErpHouse.vue').then((m) => m.default),
  hire: () => import('./hire/HireHouse.vue').then((m) => m.default),
  fix: () => import('./fix/FixHouse.vue').then((m) => m.default),
}
