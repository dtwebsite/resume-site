import { createApp } from 'vue'
import { createPinia } from 'pinia'
// 只載入 latin 子集（完整 CSS 含數十個 unicode-range 切片，約 85KB gzip）
import '@fontsource/dotgothic16/latin-400.css'
import '@fontsource/press-start-2p/latin-400.css'
import './styles.css'
import App from './App.vue'
import { router } from './router'

createApp(App).use(createPinia()).use(router).mount('#app')
