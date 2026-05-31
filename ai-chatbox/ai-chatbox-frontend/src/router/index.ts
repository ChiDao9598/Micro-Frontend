import { createRouter, createMemoryHistory, createWebHashHistory } from 'vue-router';

const routes = [
  { path: '/', redirect: '/chat' },
  {
    path: '/chat',
    component: () => import('@/features/chat/ChatPage.vue'),
  },
  {
    path: '/chat/:id',
    component: () => import('@/features/chat/ChatPage.vue'),
  },
  {
    path: '/prompts',
    component: () => import('@/features/prompts/PromptsPage.vue'),
  },
  {
    path: '/knowledge',
    component: () => import('@/features/knowledge/KnowledgePage.vue'),
  },
  {
    path: '/analytics',
    component: () => import('@/features/analytics/AnalyticsPage.vue'),
  },
  {
    path: '/settings',
    component: () => import('@/features/settings/SettingsPage.vue'),
  },
];

// Use memory history when loaded as micro-frontend (no URL conflicts with host)
// Use hash history for standalone mode
const isStandalone = window.location.hostname === 'localhost' && !window.__POWERED_BY_SINGLE_SPA__;

export const router = createRouter({
  history: isStandalone ? createWebHashHistory() : createMemoryHistory(),
  routes,
});
