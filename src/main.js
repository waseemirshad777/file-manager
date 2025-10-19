import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import './assets/tailwind.css'
import setupI18n from './lib/i18n'

const app = createApp(App)

app.use(createPinia())
app.use(router)
setupI18n(app)

app.mount('#app')
