import { createApp } from 'vue'
import { createPinia } from 'pinia'
import '@fontsource/dotgothic16'
import '@fontsource/press-start-2p'
import './styles.css'
import App from './App.vue'
import { router } from './router'

createApp(App).use(createPinia()).use(router).mount('#app')
