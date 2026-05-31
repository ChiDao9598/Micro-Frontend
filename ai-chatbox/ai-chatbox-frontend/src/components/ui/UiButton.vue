<template>
  <button
    class="ui-btn"
    :class="[`ui-btn--${variant}`, `ui-btn--${size}`, { 'ui-btn--loading': loading }]"
    :disabled="disabled || loading"
    v-bind="$attrs"
  >
    <Loader2 v-if="loading" :size="14" class="spin" />
    <slot v-else name="icon" />
    <slot />
  </button>
</template>

<script setup lang="ts">
import { Loader2 } from 'lucide-vue-next';

withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
}>(), {
  variant: 'secondary',
  size: 'md',
  loading: false,
  disabled: false,
});
</script>

<style scoped>
.ui-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s;
  border: 1px solid transparent;
  white-space: nowrap;
  font-family: inherit;
}

.ui-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Sizes */
.ui-btn--sm { padding: 5px 10px; font-size: 12px; }
.ui-btn--md { padding: 8px 14px; font-size: 13.5px; }
.ui-btn--lg { padding: 11px 20px; font-size: 15px; }

/* Variants */
.ui-btn--primary {
  background: #38bdf8;
  color: #0f172a;
  border-color: #38bdf8;
}
.ui-btn--primary:hover:not(:disabled) {
  background: #7dd3fc;
  border-color: #7dd3fc;
}

.ui-btn--secondary {
  background: #1e293b;
  color: #cbd5e1;
  border-color: #334155;
}
.ui-btn--secondary:hover:not(:disabled) {
  background: #273548;
  color: #e2e8f0;
}

.ui-btn--ghost {
  background: transparent;
  color: #94a3b8;
  border-color: transparent;
}
.ui-btn--ghost:hover:not(:disabled) {
  background: #1e293b;
  color: #cbd5e1;
}

.ui-btn--outline {
  background: transparent;
  color: #38bdf8;
  border-color: rgba(56, 189, 248, 0.3);
}
.ui-btn--outline:hover:not(:disabled) {
  background: rgba(56, 189, 248, 0.08);
}

.ui-btn--danger {
  background: rgba(239, 68, 68, 0.1);
  color: #f87171;
  border-color: rgba(239, 68, 68, 0.3);
}
.ui-btn--danger:hover:not(:disabled) {
  background: rgba(239, 68, 68, 0.18);
}

.spin {
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
