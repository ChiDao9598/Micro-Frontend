<template>
  <div class="message" :class="`message--${message.role}`">
    <!-- Avatar -->
    <div class="message-avatar">
      <template v-if="message.role === 'assistant'">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </template>
      <template v-else>
        <User :size="14" />
      </template>
    </div>

    <!-- Content -->
    <div class="message-body">
      <div class="message-meta">
        <span class="message-role">{{ message.role === 'assistant' ? 'AI Workspace' : 'You' }}</span>
        <span class="message-time">{{ formatTime(message.timestamp) }}</span>
      </div>

      <!-- Streaming cursor or rendered content -->
      <div class="message-content">
        <div
          v-if="message.role === 'assistant'"
          class="markdown-body"
          v-html="rendered"
        />
        <div v-else class="user-text">{{ message.content }}</div>

        <span v-if="message.isStreaming" class="cursor-blink" />
      </div>

      <!-- Actions (only on completed assistant messages) -->
      <div v-if="message.role === 'assistant' && !message.isStreaming" class="message-actions">
        <button class="action-btn" @click="copyContent" :title="copied ? 'Copied!' : 'Copy'">
          <CopyCheck v-if="copied" :size="13" />
          <Copy v-else :size="13" />
          <span>{{ copied ? 'Copied' : 'Copy' }}</span>
        </button>
        <button class="action-btn" @click="$emit('regenerate')" title="Regenerate">
          <RefreshCw :size="13" />
          <span>Regenerate</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { User, Copy, CopyCheck, RefreshCw } from 'lucide-vue-next';
import { useMarkdown } from '@/composables/useMarkdown';
import type { Message } from '@/types';

const props = defineProps<{ message: Message }>();
defineEmits(['regenerate']);

const { rendered } = useMarkdown(() => props.message.content);
const copied = ref(false);

function formatTime(date: Date): string {
  return new Intl.DateTimeFormat('en', { hour: '2-digit', minute: '2-digit' }).format(date);
}

async function copyContent() {
  await navigator.clipboard.writeText(props.message.content);
  copied.value = true;
  setTimeout(() => (copied.value = false), 2000);
}
</script>

<style scoped>
.message {
  display: flex;
  gap: 12px;
  padding: 16px 24px;
  animation: msg-in 0.2s ease;
}

@keyframes msg-in {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: translateY(0); }
}

.message--assistant {
  background: rgba(30, 41, 59, 0.4);
}

.message--user {
  background: transparent;
}

.message-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 2px;
}

.message--assistant .message-avatar {
  background: rgba(56, 189, 248, 0.1);
  border: 1px solid rgba(56, 189, 248, 0.2);
}

.message--user .message-avatar {
  background: #334155;
  color: #94a3b8;
}

.message-body {
  flex: 1;
  min-width: 0;
}

.message-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}

.message-role {
  font-size: 13px;
  font-weight: 600;
  color: #e2e8f0;
}

.message-time {
  font-size: 11px;
  color: #475569;
}

.message-content {
  position: relative;
}

.user-text {
  font-size: 14px;
  line-height: 1.7;
  color: #e2e8f0;
  white-space: pre-wrap;
}

/* Markdown styles */
.markdown-body {
  font-size: 14px;
  line-height: 1.75;
  color: #e2e8f0;
}

.markdown-body :deep(h1),
.markdown-body :deep(h2),
.markdown-body :deep(h3) {
  font-weight: 700;
  color: #f8fafc;
  margin: 18px 0 10px;
  line-height: 1.3;
}

.markdown-body :deep(h1) { font-size: 20px; }
.markdown-body :deep(h2) { font-size: 17px; }
.markdown-body :deep(h3) { font-size: 15px; }

.markdown-body :deep(p) {
  margin-bottom: 12px;
}

.markdown-body :deep(ul),
.markdown-body :deep(ol) {
  padding-left: 20px;
  margin-bottom: 12px;
}

.markdown-body :deep(li) {
  margin-bottom: 4px;
}

.markdown-body :deep(code) {
  background: #0f172a;
  border: 1px solid #334155;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 13px;
  font-family: 'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace;
  color: #38bdf8;
}

.markdown-body :deep(pre) {
  background: #0a111e;
  border: 1px solid #1e293b;
  border-radius: 10px;
  padding: 16px;
  overflow-x: auto;
  margin: 14px 0;
}

.markdown-body :deep(pre code) {
  background: transparent;
  border: none;
  padding: 0;
  color: #e2e8f0;
  font-size: 13px;
  line-height: 1.6;
}

.markdown-body :deep(blockquote) {
  border-left: 3px solid #38bdf8;
  padding-left: 16px;
  margin: 12px 0;
  color: #94a3b8;
  font-style: italic;
}

.markdown-body :deep(strong) {
  color: #f1f5f9;
  font-weight: 700;
}

.markdown-body :deep(a) {
  color: #38bdf8;
  text-decoration: none;
}

.markdown-body :deep(a:hover) {
  text-decoration: underline;
}

.markdown-body :deep(table) {
  width: 100%;
  border-collapse: collapse;
  margin: 12px 0;
}

.markdown-body :deep(th),
.markdown-body :deep(td) {
  padding: 8px 12px;
  border: 1px solid #334155;
  font-size: 13px;
}

.markdown-body :deep(th) {
  background: #1e293b;
  font-weight: 600;
  color: #e2e8f0;
}

.markdown-body :deep(hr) {
  border: none;
  border-top: 1px solid #1e293b;
  margin: 16px 0;
}

/* Streaming cursor */
.cursor-blink {
  display: inline-block;
  width: 2px;
  height: 16px;
  background: #38bdf8;
  margin-left: 2px;
  vertical-align: text-bottom;
  animation: blink 1s step-end infinite;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

/* Actions */
.message-actions {
  display: flex;
  gap: 4px;
  margin-top: 10px;
  opacity: 0;
  transition: opacity 0.15s;
}

.message:hover .message-actions {
  opacity: 1;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  background: transparent;
  border: 1px solid #334155;
  border-radius: 6px;
  color: #64748b;
  font-size: 11.5px;
  cursor: pointer;
  transition: all 0.15s;
  font-family: inherit;
}

.action-btn:hover {
  background: #1e293b;
  color: #94a3b8;
  border-color: #475569;
}
</style>
