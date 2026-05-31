<template>
  <div class="vai-root">
    <!-- Mobile overlay -->
    <Transition name="overlay">
      <div
        v-if="!uiStore.sidebarCollapsed && isMobile"
        class="mobile-overlay"
        @click="uiStore.toggleSidebar()"
      />
    </Transition>

    <AppSidebar />

    <main class="vai-main">
      <!-- Mobile header -->
      <header class="mobile-header" v-if="isMobile">
        <button class="mobile-menu-btn" @click="uiStore.toggleSidebar()">
          <Menu :size="20" />
        </button>
        <span class="mobile-title">AI Workspace</span>
      </header>

      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>

    <!-- Toast notifications -->
    <Teleport to="body">
      <div class="toast-container">
        <TransitionGroup name="toast">
          <div
            v-for="toast in uiStore.toasts"
            :key="toast.id"
            class="toast"
            :class="`toast--${toast.type}`"
            @click="uiStore.removeToast(toast.id)"
          >
            <component :is="toastIcon(toast.type)" :size="16" />
            <span>{{ toast.message }}</span>
          </div>
        </TransitionGroup>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useWindowSize } from '@vueuse/core';
import { Menu, CheckCircle, XCircle, AlertTriangle, Info } from 'lucide-vue-next';
import AppSidebar from './AppSidebar.vue';
import { useUiStore } from '@/stores/ui';
import type { ToastType } from '@/types';

const uiStore = useUiStore();
const { width } = useWindowSize();
const isMobile = computed(() => width.value < 768);

function toastIcon(type: ToastType) {
  return { success: CheckCircle, error: XCircle, warning: AlertTriangle, info: Info }[type];
}
</script>

<style scoped>
.vai-root {
  display: flex;
  height: 100%;
  min-height: 100vh;
  background: #0f172a;
  color: #f8fafc;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
  position: relative;
  overflow: hidden;
}

.vai-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  background: #0f172a;
}

/* Mobile header */
.mobile-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-bottom: 1px solid #1e293b;
  background: #0f172a;
}

.mobile-menu-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  background: #1e293b;
  border: none;
  border-radius: 8px;
  color: #94a3b8;
  cursor: pointer;
}

.mobile-title {
  font-size: 15px;
  font-weight: 600;
  color: #f8fafc;
}

.mobile-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  z-index: 99;
}

/* Page transitions */
.page-enter-active,
.page-leave-active {
  transition: opacity 0.15s, transform 0.15s;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

/* Overlay transition */
.overlay-enter-active,
.overlay-leave-active {
  transition: opacity 0.2s;
}

.overlay-enter-from,
.overlay-leave-to {
  opacity: 0;
}

/* Toast */
.toast-container {
  position: fixed;
  bottom: 24px;
  right: 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 9999;
}

.toast {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  border-radius: 10px;
  font-size: 13.5px;
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  border: 1px solid transparent;
  min-width: 260px;
  max-width: 380px;
}

.toast--success {
  background: #022c22;
  border-color: #10b981;
  color: #6ee7b7;
}

.toast--error {
  background: #1c0a0a;
  border-color: #ef4444;
  color: #fca5a5;
}

.toast--warning {
  background: #1c1200;
  border-color: #f59e0b;
  color: #fcd34d;
}

.toast--info {
  background: #0c1a2e;
  border-color: #38bdf8;
  color: #7dd3fc;
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.25s;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(20px);
}
</style>
