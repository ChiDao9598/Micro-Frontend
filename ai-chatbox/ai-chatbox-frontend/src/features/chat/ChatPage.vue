<template>
  <div class="chat-page">
    <!-- Conversation List Panel -->
    <aside class="conv-panel">
      <div class="conv-header">
        <h2>Conversations</h2>
        <button class="icon-btn" @click="chatStore.newConversation()" title="New conversation">
          <Plus :size="16" />
        </button>
      </div>
      <div class="conv-search">
        <UiInput v-model="search" placeholder="Search conversations…">
          <template #prefix><Search :size="14" /></template>
        </UiInput>
      </div>
      <div class="conv-list">
        <button
          v-for="conv in filteredConversations"
          :key="conv.id"
          class="conv-item"
          :class="{ active: chatStore.activeConversationId === conv.id }"
          @click="chatStore.selectConversation(conv.id)"
        >
          <div class="conv-item-header">
            <span class="conv-title">{{ conv.title }}</span>
            <div class="conv-actions">
              <button class="mini-btn" @click.stop="chatStore.toggleFavorite(conv.id)">
                <Star :size="12" :class="conv.isFavorite ? 'star--active' : ''" />
              </button>
              <button class="mini-btn danger" @click.stop="chatStore.deleteConversation(conv.id)">
                <Trash2 :size="12" />
              </button>
            </div>
          </div>
          <span class="conv-meta">
            {{ conv.messages?.length ?? 0 }} messages · {{ relativeTime(conv.updatedAt) }}
          </span>
        </button>
        <div v-if="!filteredConversations.length" class="conv-empty">
          No conversations found
        </div>
      </div>
    </aside>

    <!-- Chat Window -->
    <div class="chat-window">
      <template v-if="chatStore.activeConversation">
        <!-- Window header -->
        <div class="window-header">
          <div class="window-title">
            <MessageSquare :size="16" />
            <span>{{ chatStore.activeConversation.title }}</span>
          </div>
          <div class="window-actions">
            <UiBadge variant="primary">{{ chatStore.activeConversation.model }}</UiBadge>
          </div>
        </div>

        <!-- Messages -->
        <div class="messages-area" ref="messagesAreaRef">
          <template v-if="chatStore.activeConversation.messages.length">
            <MessageBubble
              v-for="msg in chatStore.activeConversation.messages"
              :key="msg.id"
              :message="msg"
              @regenerate="handleRegenerate"
            />
          </template>
          <UiEmpty
            v-else
            :icon="MessageSquare"
            title="Start a conversation"
            description="Ask anything — code review, architecture, debugging, or anything else."
          />
        </div>

        <!-- Input -->
        <ChatInput
          :disabled="chatStore.isStreaming"
          @send="chatStore.sendMessage"
        />
      </template>

      <!-- No active conversation -->
      <div v-else class="no-conversation">
        <UiEmpty
          :icon="MessageSquare"
          title="No conversation selected"
          description="Select an existing conversation or start a new one."
        >
          <UiButton variant="primary" @click="chatStore.newConversation()">
            <template #icon><Plus :size="14" /></template>
            New Conversation
          </UiButton>
        </UiEmpty>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted } from 'vue';
import { MessageSquare, Plus, Search, Star, Trash2 } from 'lucide-vue-next';
import { useChatStore } from '@/stores/chat';
import MessageBubble from './components/MessageBubble.vue';
import ChatInput from './components/ChatInput.vue';
import UiInput from '@/components/ui/UiInput.vue';
import UiBadge from '@/components/ui/UiBadge.vue';
import UiButton from '@/components/ui/UiButton.vue';
import UiEmpty from '@/components/ui/UiEmpty.vue';

const chatStore = useChatStore();
const search = ref('');

onMounted(() => chatStore.loadConversations());
const messagesAreaRef = ref<HTMLElement>();

const filteredConversations = computed(() => {
  if (!search.value) return chatStore.conversations;
  const q = search.value.toLowerCase();
  return chatStore.conversations.filter((c) => c.title.toLowerCase().includes(q));
});

function relativeTime(date: Date): string {
  const diff = Date.now() - date.getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

function handleRegenerate() {
  const conv = chatStore.activeConversation;
  if (!conv) return;
  const lastUser = [...conv.messages].reverse().find((m) => m.role === 'user');
  if (lastUser) {
    conv.messages = conv.messages.filter((m) => m.id !== lastUser.id);
    chatStore.sendMessage(lastUser.content);
  }
}

// Auto-scroll on new messages
watch(
  () => chatStore.activeConversation?.messages.length,
  () => nextTick(() => {
    if (messagesAreaRef.value) {
      messagesAreaRef.value.scrollTop = messagesAreaRef.value.scrollHeight;
    }
  })
);
</script>

<style scoped>
.chat-page {
  display: flex;
  height: 100vh;
  overflow: hidden;
}

/* Conversation panel */
.conv-panel {
  width: 280px;
  flex-shrink: 0;
  border-right: 1px solid #1e293b;
  display: flex;
  flex-direction: column;
  background: #0a1221;
}

.conv-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 16px 12px;
}

.conv-header h2 {
  font-size: 14px;
  font-weight: 600;
  color: #e2e8f0;
}

.icon-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 7px;
  color: #94a3b8;
  cursor: pointer;
  transition: all 0.15s;
}

.icon-btn:hover {
  background: #273548;
  color: #e2e8f0;
}

.conv-search {
  padding: 0 12px 12px;
}

.conv-list {
  flex: 1;
  overflow-y: auto;
  padding: 4px 8px;
  scrollbar-width: thin;
  scrollbar-color: #334155 transparent;
}

.conv-item {
  width: 100%;
  background: transparent;
  border: none;
  border-radius: 8px;
  padding: 10px 10px;
  text-align: left;
  cursor: pointer;
  transition: background 0.15s;
  margin-bottom: 2px;
}

.conv-item:hover,
.conv-item.active {
  background: #1e293b;
}

.conv-item.active {
  border: 1px solid rgba(56, 189, 248, 0.15);
  background: rgba(56, 189, 248, 0.06);
}

.conv-item-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 4px;
}

.conv-title {
  font-size: 13px;
  font-weight: 500;
  color: #cbd5e1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
}

.conv-item.active .conv-title {
  color: #38bdf8;
}

.conv-actions {
  display: flex;
  gap: 2px;
  opacity: 0;
  transition: opacity 0.15s;
}

.conv-item:hover .conv-actions {
  opacity: 1;
}

.mini-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  background: transparent;
  border: none;
  border-radius: 4px;
  color: #64748b;
  cursor: pointer;
  transition: all 0.15s;
}

.mini-btn:hover {
  background: #334155;
  color: #94a3b8;
}

.mini-btn.danger:hover {
  background: rgba(239, 68, 68, 0.1);
  color: #f87171;
}

.star--active {
  color: #f59e0b;
  fill: #f59e0b;
}

.conv-meta {
  font-size: 11px;
  color: #475569;
}

.conv-empty {
  padding: 24px 12px;
  text-align: center;
  font-size: 13px;
  color: #475569;
}

/* Chat window */
.chat-window {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
}

.window-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 24px;
  border-bottom: 1px solid #1e293b;
  background: #0f172a;
}

.window-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #e2e8f0;
}

.window-title svg {
  color: #38bdf8;
}

.window-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.messages-area {
  flex: 1;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: #334155 transparent;
}

.no-conversation {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Responsive: hide conv panel on small screens */
@media (max-width: 900px) {
  .conv-panel {
    display: none;
  }
}
</style>
