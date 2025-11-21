import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { io } from 'socket.io-client'
import App from './App.vue'
// import AboutPage from '@/pages/about/AboutPage.vue'
import router from './router'

const API_BASE_URL = 'http://localhost:8000/api'
const socket = io('http://localhost:3000')

const app = createApp(App)
app.provide('socket', socket)
app.provide('apiBaseURL', API_BASE_URL)
app.use(createPinia())
app.use(router)

app.mount('#app')
