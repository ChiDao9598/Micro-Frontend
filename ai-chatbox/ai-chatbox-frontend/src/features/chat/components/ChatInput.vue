<template>
  <div class="chat-input-area">
    <!-- Model selector -->
    <div class="input-toolbar">
      <div class="model-selector">
        <Cpu :size="13" />
        <select class="model-select" v-model="selectedModel">
          <option value="claude-3-5-sonnet">Claude 3.5 Sonnet</option>
          <option value="gpt-4o">GPT-4o</option>
          <option value="gemini-pro">Gemini Pro</option>
        </select>
      </div>
      <span class="char-count" :class="{ 'char-count--warn': charCount > 3500 }">
        {{ charCount }}/4000
      </span>
    </div>

    <!-- Main input box -->
    <div class="input-box" :class="{ 'input-box--focused': focused }">
      <textarea
        ref="textareaRef"
        v-model="text"
        class="input-textarea"
        placeholder="Ask anything…"
        rows="1"
        :maxlength="4000"
        :disabled="disabled"
        @keydown.enter.exact.prevent="handleSend"
        @keydown.enter.shift.exact.prevent="() => { text += '\n'; autoResize() }"
        @focus="focused = true"
        @blur="focused = false"
        @input="autoResize"
      />
      <div class="input-actions">
        <label class="attach-btn" title="Attach file">
          <Paperclip :size="16" />
          <input type="file" hidden @change="handleAttach" />
        </label>
        <button
          class="send-btn"
          :disabled="!canSend"
          @click="handleSend"
          title="Send (Enter)"
        >
          <Send :size="16" />
        </button>
      </div>
    </div>

    <p class="input-hint">Press <kbd>Enter</kbd> to send, <kbd>Shift+Enter</kbd> for new line</p>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick } from 'vue';
import { Send, Paperclip, Cpu } from 'lucide-vue-next';

const props = defineProps<{ disabled?: boolean }>();
const emit = defineEmits<{ send: [content: string] }>();

const text = ref('');
const focused = ref(false);
const selectedModel = ref('claude-3-5-sonnet');
const textareaRef = ref<HTMLTextAreaElement>();

const charCount = computed(() => text.value.length);
const canSend = computed(() => text.value.trim().length > 0 && !props.disabled);

function handleSend() {
  if (!canSend.value) return;
  emit('send', text.value.trim());
  text.value = '';
  nextTick(autoResize);
}

function autoResize() {
  const el = textareaRef.value;
  if (!el) return;
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 180) + 'px';
}

function handleAttach(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0];
  if (file) {
    text.value += `\n[Attached: ${file.name}]`;
    autoResize();
  }
}
</script>

<style scoped>
.chat-input-area {
  padding: 16px 24px 20px;
  border-top: 1px solid #1e293b;
  background: #0f172a;
}

.input-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.model-selector {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #64748b;
}

.model-select {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 6px;
  color: #94a3b8;
  font-size: 12px;
  padding: 4px 8px;
  cursor: pointer;
  font-family: inherit;
  outline: none;
}

.model-select:focus {
  border-color: #38bdf8;
}

.char-count {
  font-size: 11px;
  color: #475569;
}

.char-count--warn {
  color: #f59e0b;
}

/* Input box */
.input-box {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 10px 12px;
  transition: border-color 0.15s, box-shadow 0.15s;
}

.input-box--focused {
  border-color: #38bdf8;
  box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.1);
}

.input-textarea {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: #f8fafc;
  font-size: 14px;
  font-family: inherit;
  line-height: 1.6;
  resize: none;
  min-height: 24px;
  max-height: 180px;
  overflow-y: auto;
}

.input-textarea::placeholder {
  color: #475569;
}

.input-textarea:disabled {
  opacity: 0.6;
}

.input-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.attach-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  color: #64748b;
  cursor: pointer;
  transition: all 0.15s;
}

.attach-btn:hover {
  background: #334155;
  color: #94a3b8;
}

.send-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: #38bdf8;
  border: none;
  border-radius: 8px;
  color: #0f172a;
  cursor: pointer;
  transition: all 0.15s;
}

.send-btn:hover:not(:disabled) {
  background: #7dd3fc;
}

.send-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

/* Hint */
.input-hint {
  font-size: 11px;
  color: #334155;
  text-align: center;
  margin-top: 8px;
}

.input-hint kbd {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 4px;
  padding: 1px 5px;
  font-size: 10px;
  font-family: inherit;
}
</style>
