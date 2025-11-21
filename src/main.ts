import { createApp } from 'vue'
import './style.css' // 你的 Tailwind 样式入口
import App from './App.vue'
import router from './router'

// 1. ❗ 引入 createPinia
import { createPinia } from 'pinia' 

const app = createApp(App)

// 2. ❗ 必须在 app.use(router) 之前或之后安装 Pinia
// (通常建议尽早安装)
const pinia = createPinia()
app.use(pinia)

app.use(router)

app.mount('#app')