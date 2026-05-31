import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Conversation, Message } from '@/types';
import { api, streamChat } from '@/services/api';

export const useChatStore = defineStore('chat', () => {
  const conversations = ref<Conversation[]>([]);
  const activeConversationId = ref<string>('');
  const isStreaming = ref(false);
  const isLoading = ref(false);

  const activeConversation = computed(() =>
    conversations.value.find((c) => c.id === activeConversationId.value),
  );
  const favorites = computed(() => conversations.value.filter((c) => c.isFavorite));

  async function loadConversations() {
    isLoading.value = true;
    try {
      const data = await api.get<Conversation[]>('/api/conversations');
      conversations.value = data.map(normalizeConversation);
      if (!activeConversationId.value && data.length > 0) {
        activeConversationId.value = data[0].id;
      }
    } catch (e) {
      console.error('Failed to load conversations', e);
    } finally {
      isLoading.value = false;
    }
  }

  async function selectConversation(id: string) {
    activeConversationId.value = id;
    const conv = conversations.value.find((c) => c.id === id);
    if (!conv) return;
    // Lazy-load messages if not yet fetched
    if (!conv.messages || conv.messages.length === 0) {
      try {
        const data = await api.get<{ messages: Message[] } & Conversation>(`/api/conversations/${id}`);
        conv.messages = (data.messages || []).map(normalizeMessage);
      } catch (e) {
        console.error('Failed to load messages', e);
      }
    }
  }

  async function newConversation() {
    try {
      const data = await api.post<Conversation>('/api/conversations', { title: 'New Conversation', model: 'claude-3-5-sonnet' });
      const conv = normalizeConversation(data);
      conversations.value.unshift(conv);
      activeConversationId.value = conv.id;
    } catch (e) {
      console.error('Failed to create conversation', e);
    }
  }

  async function toggleFavorite(id: string) {
    const conv = conversations.value.find((c) => c.id === id);
    if (!conv) return;
    const next = !conv.isFavorite;
    conv.isFavorite = next;
    try {
      await api.put(`/api/conversations/${id}`, { starred: next });
    } catch {
      conv.isFavorite = !next; // revert on error
    }
  }

  async function deleteConversation(id: string) {
    conversations.value = conversations.value.filter((c) => c.id !== id);
    if (activeConversationId.value === id) {
      activeConversationId.value = conversations.value[0]?.id ?? '';
    }
    try {
      await api.delete(`/api/conversations/${id}`);
    } catch (e) {
      console.error('Failed to delete conversation', e);
    }
  }

  async function sendMessage(content: string) {
    if (!activeConversationId.value) await newConversation();

    const conv = conversations.value.find((c) => c.id === activeConversationId.value);
    if (!conv) return;
    if (!conv.messages) conv.messages = [];

    // Optimistic user message (ID assigned by backend on done event)
    const tempUserId = crypto.randomUUID();
    const userMsg: Message = { id: tempUserId, role: 'user', content, timestamp: new Date() };
    conv.messages.push(userMsg);
    conv.updatedAt = new Date();

    // Streaming assistant message placeholder
    isStreaming.value = true;
    const assistantMsg: Message = { id: crypto.randomUUID(), role: 'assistant', content: '', timestamp: new Date(), isStreaming: true };
    conv.messages.push(assistantMsg);

    try {
      await streamChat(
        { conversationId: conv.id, message: content, model: conv.model || 'claude-3-5-sonnet' },
        (event) => {
          if (event.type === 'delta' && event.content) {
            assistantMsg.content += event.content;
          } else if (event.type === 'title' && event.title) {
            conv.title = event.title;
          } else if (event.type === 'done') {
            if (event.userMessageId) userMsg.id = event.userMessageId;
            if (event.messageId) assistantMsg.id = event.messageId;
            assistantMsg.isStreaming = false;
          } else if (event.type === 'error') {
            assistantMsg.content = `Error: ${event.message}`;
            assistantMsg.isStreaming = false;
          }
        },
      );
    } catch (e: unknown) {
      assistantMsg.content = `Error: ${e instanceof Error ? e.message : 'Unknown error'}`;
      assistantMsg.isStreaming = false;
    } finally {
      isStreaming.value = false;
      conv.updatedAt = new Date();
    }
  }

  function normalizeConversation(raw: Record<string, unknown>): Conversation {
    return {
      id: raw.id as string,
      title: raw.title as string,
      model: (raw.model as string) || 'claude-3-5-sonnet',
      isFavorite: !!raw.isFavorite,
      messages: (raw.messages as Message[] | undefined) ?? [],
      createdAt: new Date(raw.createdAt as string),
      updatedAt: new Date(raw.updatedAt as string),
    };
  }

  function normalizeMessage(raw: Record<string, unknown>): Message {
    return {
      id: raw.id as string,
      role: raw.role as 'user' | 'assistant',
      content: raw.content as string,
      timestamp: new Date(raw.timestamp as string),
    };
  }

  return {
    conversations,
    activeConversationId,
    activeConversation,
    favorites,
    isStreaming,
    isLoading,
    loadConversations,
    selectConversation,
    newConversation,
    toggleFavorite,
    deleteConversation,
    sendMessage,
  };
});
