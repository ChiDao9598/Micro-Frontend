import './index.css';
import App from './App.svelte';

let svelteInstance = null;

export async function bootstrap() {}

export async function mount(props) {
  const domElement = document.getElementById('single-spa-application');
  svelteInstance = new App({
    target: domElement,
    props: { singleSpaProps: props },
  });
}

export async function unmount() {
  if (svelteInstance) {
    svelteInstance.$destroy();
    svelteInstance = null;
  }
}
