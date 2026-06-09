import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// 🔥 Vuetify (tema dark custom)
import vuetify from './plugins/vuetify'

// 🔥 Estilo global (radiais + ajustes)
import './style.css'

// (opcional) ícones MDI – se ainda não tem no projeto:
// npm i @mdi/font
import '@mdi/font/css/materialdesignicons.css'

const app = createApp(App)
app.use(router)
app.use(vuetify)
app.mount('#app')

// Diagnóstico: ver no console se o tema carregou
console.log('[UI] Vuetify plugin carregado com tema darkCustom')
