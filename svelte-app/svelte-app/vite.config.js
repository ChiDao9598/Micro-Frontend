import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import vitePluginSingleSpa from 'vite-plugin-single-spa';
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js';

export default defineConfig({
  plugins: [
    svelte(),
    vitePluginSingleSpa({
      type: 'mife',
      serverPort: 9004,
      spaEntryPoints: 'src/spa.js',
    }),
    cssInjectedByJsPlugin(),
  ],
  server: {
    port: 9004,
    cors: true,
  },
});
