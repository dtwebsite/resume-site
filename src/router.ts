import { createRouter, createWebHashHistory } from 'vue-router'

// 各場景由後續工作單逐一補上（見 docs/superpowers/plans）
export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'title', component: () => import('./scenes/PlaceholderScene.vue') },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})
