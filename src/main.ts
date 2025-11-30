import { createApp } from 'vue'
import './style.css' //Tailwind 样式入口
import App from './App.vue'
import router from './router'

import { createPinia } from 'pinia'
import piniaPersist from 'pinia-plugin-persistedstate'

const app = createApp(App)
const pinia = createPinia()
pinia.use(piniaPersist)
app.use(pinia)
app.use(router)
app.mount('#app')