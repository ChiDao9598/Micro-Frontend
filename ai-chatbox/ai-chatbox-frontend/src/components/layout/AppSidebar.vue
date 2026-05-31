<template>
  <aside class="sidebar" :class="{ collapsed: collapsed }">
    <!-- Logo -->
    <div class="sidebar-logo">
      <div class="logo-icon">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <Transition name="fade">
        <span v-if="!collapsed" class="logo-text">AI Workspace</span>
      </Transition>
      <button class="collapse-btn" @click="uiStore.toggleSidebar()" :title="collapsed ? 'Expand' : 'Collapse'">
        <ChevronLeft v-if="!collapsed" :size="16" />
        <ChevronRight v-else :size="16" />
      </button>
    </div>

    <!-- New Chat button -->
    <div class="sidebar-action">
      <button class="new-chat-btn" @click="handleNewChat" :title="collapsed ? 'New Chat' : undefined">
        <Plus :size="16" />
        <Transition name="fade">
          <span v-if="!collapsed">New Chat</span>
        </Transition>
      </button>
    </div>

    <!-- Main Nav -->
    <nav class="sidebar-nav">
      <div class="nav-group-label" v-if="!collapsed">Menu</div>
      <RouterLink
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        class="nav-item"
        :title="collapsed ? item.label : undefined"
        active-class="nav-item--active"
      >
        <component :is="item.icon" :size="18" />
        <Transition name="fade">
          <span v-if="!collapsed">{{ item.label }}</span>
        </Transition>
        <Transition name="fade">
          <span v-if="!collapsed && item.badge" class="nav-badge">{{ item.badge }}</span>
        </Transition>
      </RouterLink>
    </nav>

    <!-- Favorites -->
    <div class="sidebar-section" v-if="!collapsed && chatStore.favorites.length">
      <div class="nav-group-label">Favorites</div>
      <button
        v-for="conv in chatStore.favorites.slice(0, 4)"
        :key="conv.id"
        class="nav-item conv-item"
        :class="{ 'nav-item--active': chatStore.activeConversationId === conv.id }"
        @click="selectConversation(conv.id)"
      >
        <Star :size="14" class="star-icon" />
        <span class="conv-title">{{ conv.title }}</span>
      </button>
    </div>

    <!-- Recent Conversations -->
    <div class="sidebar-section" v-if="!collapsed">
      <div class="nav-group-label">Recent</div>
      <button
        v-for="conv in chatStore.conversations.slice(0, 5)"
        :key="conv.id"
        class="nav-item conv-item"
        :class="{ 'nav-item--active': chatStore.activeConversationId === conv.id }"
        @click="selectConversation(conv.id)"
      >
        <MessageSquare :size="14" />
        <span class="conv-title">{{ conv.title }}</span>
      </button>
    </div>

    <!-- User Profile -->
    <div class="sidebar-footer">
      <div class="user-profile" :class="{ collapsed }">
        <div class="user-avatar">{{ initials }}</div>
        <Transition name="fade">
          <div v-if="!collapsed" class="user-info">
            <span class="user-name">{{ settingsStore.settings.profile.name }}</span>
            <span class="user-role">{{ settingsStore.settings.profile.role }}</span>
          </div>
        </Transition>
        <Transition name="fade">
          <RouterLink v-if="!collapsed" to="/settings" class="settings-link" title="Settings">
            <Settings :size="16" />
          </RouterLink>
        </Transition>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import {
  MessageSquare, BookOpen, Database, BarChart2, Settings,
  Plus, ChevronLeft, ChevronRight, Star,
} from 'lucide-vue-next';
import { useUiStore } from '@/stores/ui';
import { useChatStore } from '@/stores/chat';
import { useSettingsStore } from '@/stores/settings';

const uiStore = useUiStore();
const chatStore = useChatStore();
const settingsStore = useSettingsStore();
const router = useRouter();

const collapsed = computed(() => uiStore.sidebarCollapsed);

const navItems = computed(() => [
  { to: '/chat', label: 'AI Chat', icon: MessageSquare, badge: null },
  { to: '/prompts', label: 'Prompt Library', icon: BookOpen, badge: null },
  { to: '/knowledge', label: 'Knowledge Base', icon: Database, badge: null },
  { to: '/analytics', label: 'Analytics', icon: BarChart2, badge: null },
  { to: '/settings', label: 'Settings', icon: Settings, badge: null },
]);

const initials = computed(() => {
  const name = settingsStore.settings.profile.name;
  return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
});

function handleNewChat() {
  chatStore.newConversation();
  router.push('/chat');
}

function selectConversation(id: string) {
  chatStore.selectConversation(id);
  router.push('/chat');
}
</script>

<style scoped>
.sidebar {
  display: flex;
  flex-direction: column;
  width: 280px;
  min-height: 100%;
  background: #0f172a;
  border-right: 1px solid #1e293b;
  transition: width 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
  flex-shrink: 0;
}

.sidebar.collapsed {
  width: 64px;
}

/* Logo */
.sidebar-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px 12px;
  border-bottom: 1px solid #1e293b;
  min-height: 60px;
}

.logo-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: rgba(56, 189, 248, 0.1);
  border-radius: 8px;
  flex-shrink: 0;
}

.logo-text {
  font-size: 15px;
  font-weight: 700;
  color: #f8fafc;
  white-space: nowrap;
  flex: 1;
  letter-spacing: -0.3px;
}

.collapse-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  background: transparent;
  border: 1px solid #1e293b;
  border-radius: 6px;
  color: #64748b;
  cursor: pointer;
  flex-shrink: 0;
  margin-left: auto;
  transition: all 0.15s;
}

.collapse-btn:hover {
  background: #1e293b;
  color: #cbd5e1;
}

/* New Chat */
.sidebar-action {
  padding: 12px;
}

.new-chat-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 8px 12px;
  background: rgba(56, 189, 248, 0.1);
  border: 1px solid rgba(56, 189, 248, 0.2);
  border-radius: 8px;
  color: #38bdf8;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s;
  white-space: nowrap;
  overflow: hidden;
}

.new-chat-btn:hover {
  background: rgba(56, 189, 248, 0.18);
  border-color: rgba(56, 189, 248, 0.4);
}

/* Nav */
.sidebar-nav {
  padding: 4px 8px;
}

.nav-group-label {
  font-size: 10px;
  font-weight: 600;
  color: #475569;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 12px 8px 6px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 9px 10px;
  border-radius: 8px;
  color: #94a3b8;
  font-size: 13.5px;
  font-weight: 500;
  cursor: pointer;
  border: none;
  background: transparent;
  text-decoration: none;
  transition: all 0.15s;
  white-space: nowrap;
  overflow: hidden;
  text-align: left;
}

.nav-item:hover {
  background: #1e293b;
  color: #e2e8f0;
}

.nav-item--active {
  background: rgba(56, 189, 248, 0.1);
  color: #38bdf8;
}

.nav-badge {
  margin-left: auto;
  padding: 2px 7px;
  background: rgba(56, 189, 248, 0.15);
  color: #38bdf8;
  border-radius: 99px;
  font-size: 11px;
  font-weight: 600;
}

/* Sections */
.sidebar-section {
  padding: 4px 8px;
  border-top: 1px solid #1e293b;
  margin-top: 4px;
  overflow: hidden;
}

.conv-item {
  padding: 7px 10px;
  gap: 8px;
}

.star-icon {
  color: #f59e0b;
  flex-shrink: 0;
}

.conv-title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 13px;
}

/* Footer */
.sidebar-footer {
  margin-top: auto;
  padding: 12px;
  border-top: 1px solid #1e293b;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px;
  border-radius: 8px;
  overflow: hidden;
}

.user-profile:hover {
  background: #1e293b;
}

.user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: linear-gradient(135deg, #38bdf8, #0ea5e9);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  color: #0f172a;
  flex-shrink: 0;
}

.user-info {
  flex: 1;
  min-width: 0;
  overflow: hidden;
}

.user-name {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: #e2e8f0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.user-role {
  display: block;
  font-size: 11px;
  color: #64748b;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.settings-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  color: #64748b;
  text-decoration: none;
  transition: all 0.15s;
  flex-shrink: 0;
}

.settings-link:hover {
  background: #334155;
  color: #94a3b8;
}

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s, width 0.15s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Mobile */
@media (max-width: 768px) {
  .sidebar {
    position: fixed;
    left: 0;
    top: 0;
    bottom: 0;
    z-index: 100;
    box-shadow: 4px 0 20px rgba(0, 0, 0, 0.5);
  }
}
</style>
