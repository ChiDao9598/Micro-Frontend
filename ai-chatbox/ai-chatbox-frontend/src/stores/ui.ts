import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { Toast } from '@/types';

export const useUiStore = defineStore('ui', () => {
  const sidebarCollapsed = ref(false);
  const toasts = ref<Toast[]>([]);

  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value;
  }

  function addToast(toast: Omit<Toast, 'id'>) {
    const id = crypto.randomUUID();
    toasts.value.push({ ...toast, id });
    setTimeout(() => removeToast(id), toast.duration ?? 3500);
  }

  function removeToast(id: string) {
    toasts.value = toasts.value.filter((t) => t.id !== id);
  }

  return { sidebarCollapsed, toasts, toggleSidebar, addToast, removeToast };
});
