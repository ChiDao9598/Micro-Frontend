import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { router } from './router/index.ts';
import App from './App.vue';
import './index.css';

// Standalone entry — only used when running this app directly (npm run dev).
// When loaded by the host via Single-SPA, spa.js is used instead.
const app = createApp(App);
app.use(createPinia());
app.use(router);
app.mount('#app');
