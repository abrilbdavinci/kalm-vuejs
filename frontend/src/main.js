import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import { createPinia } from 'pinia';
import './index.css'; // ← aquí va tu CSS completo (Tailwind + glass + Tropiline)

const app = createApp(App);
app.use(createPinia());
app.use(router);
app.mount('#app');