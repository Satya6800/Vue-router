

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './css/styles.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import '@/js/test.js'


const app = createApp(App)

app.use(router)

app.mount('#app')

















