import { createApp, h } from 'vue';
import { createPinia } from 'pinia';
import singleSpaVue from 'single-spa-vue';
import { router } from './router/index.ts';
import App from './App.vue';
import './index.css';

// Exports Single-SPA lifecycle functions: bootstrap, mount, unmount
const lifecycles = singleSpaVue({
  createApp,
  appOptions: {
    el: '#single-spa-application',
    render() {
      return h(App);
    },
  },
  handleInstance(app) {
    app.use(createPinia());
    app.use(router);
  },
});

export const { bootstrap, mount, unmount } = lifecycles;
