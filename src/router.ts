import { createRouter, createWebHashHistory } from 'vue-router'
import { houseMeta } from './data/houses'

export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'title', component: () => import('./scenes/TitleScene.vue') },
    { path: '/world', name: 'world', component: () => import('./scenes/WorldScene.vue') },
    { path: '/studio', name: 'studio', component: () => import('./scenes/StudioScene.vue') },
    { path: '/profile', name: 'profile', component: () => import('./scenes/ProfileScene.vue') },
    { path: '/resume', name: 'resume', component: () => import('./scenes/ResumeScene.vue') },
    {
      path: '/house/:id',
      name: 'house',
      component: () => import('./scenes/HouseScene.vue'),
      beforeEnter: (to) => (Object.hasOwn(houseMeta, to.params.id as string) ? true : '/world'),
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})
