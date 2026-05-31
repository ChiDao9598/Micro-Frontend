<template>
  <div class="prompt-card" @mouseenter="hovered = true" @mouseleave="hovered = false">
    <!-- Header -->
    <div class="card-header">
      <div class="card-meta">
        <UiBadge :variant="categoryColor(prompt.category)">{{ prompt.category }}</UiBadge>
        <span class="usage-count">
          <TrendingUp :size="11" />
          {{ prompt.usageCount }} uses
        </span>
      </div>
      <button class="fav-btn" @click.stop="$emit('toggle-favorite')">
        <Star :size="15" :class="prompt.isFavorite ? 'star--active' : ''" />
      </button>
    </div>

    <!-- Title -->
    <h3 class="card-title">{{ prompt.title }}</h3>

    <!-- Content preview -->
    <p class="card-content">{{ previewContent }}</p>

    <!-- Tags -->
    <div class="card-tags" v-if="prompt.tags.length">
      <span v-for="tag in prompt.tags" :key="tag" class="tag">#{{ tag }}</span>
    </div>

    <!-- Actions -->
    <div class="card-actions">
      <UiButton variant="primary" size="sm" @click="$emit('use')">
        <template #icon><Play :size="13" /></template>
        Use Prompt
      </UiButton>
      <UiButton variant="ghost" size="sm" @click="$emit('edit')" title="Edit">
        <Pencil :size="13" />
      </UiButton>
      <UiButton variant="ghost" size="sm" @click="copyPrompt" title="Copy">
        <CopyCheck v-if="copied" :size="13" />
        <Copy v-else :size="13" />
      </UiButton>
      <UiButton variant="danger" size="sm" @click="$emit('delete')" title="Delete">
        <Trash2 :size="13" />
      </UiButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { Star, Play, Pencil, Copy, CopyCheck, Trash2, TrendingUp } from 'lucide-vue-next';
import UiBadge from '@/components/ui/UiBadge.vue';
import UiButton from '@/components/ui/UiButton.vue';
import type { Prompt, PromptCategory } from '@/types';

const props = defineProps<{ prompt: Prompt }>();
defineEmits(['edit', 'delete', 'toggle-favorite', 'use']);

const hovered = ref(false);
const copied = ref(false);

const previewContent = computed(() => {
  const text = props.prompt.content.replace(/\n/g, ' ');
  return text.length > 120 ? text.slice(0, 120) + '…' : text;
});

function categoryColor(cat: PromptCategory) {
  const map: Record<PromptCategory, 'primary' | 'success' | 'warning' | 'purple' | 'danger' | 'default'> = {
    'Development': 'primary',
    'Architecture': 'purple',
    'DevOps': 'warning',
    'Business': 'success',
    'Documentation': 'default',
    'Testing': 'danger',
    'Interview Prep': 'warning',
  };
  return map[cat] ?? 'default';
}

async function copyPrompt() {
  await navigator.clipboard.writeText(props.prompt.content);
  copied.value = true;
  setTimeout(() => (copied.value = false), 2000);
}
</script>

<style scoped>
.prompt-card {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: all 0.2s;
  cursor: default;
}

.prompt-card:hover {
  border-color: rgba(56, 189, 248, 0.25);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  transform: translateY(-1px);
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.card-meta {
  display: flex;
  align-items: center;
  gap: 8px;
}

.usage-count {
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 11px;
  color: #64748b;
}

.fav-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  background: transparent;
  border: none;
  border-radius: 6px;
  color: #475569;
  cursor: pointer;
  transition: all 0.15s;
}

.fav-btn:hover {
  background: #334155;
  color: #f59e0b;
}

.star--active {
  color: #f59e0b;
  fill: #f59e0b;
}

.card-title {
  font-size: 15px;
  font-weight: 600;
  color: #f1f5f9;
  line-height: 1.3;
}

.card-content {
  font-size: 12.5px;
  color: #64748b;
  line-height: 1.6;
  flex: 1;
  font-family: 'JetBrains Mono', 'Fira Code', monospace;
  background: #0f172a;
  border: 1px solid #1e293b;
  padding: 10px 12px;
  border-radius: 8px;
}

.card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tag {
  font-size: 11px;
  color: #475569;
  background: #0f172a;
  padding: 2px 7px;
  border-radius: 4px;
}

.card-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  padding-top: 4px;
  border-top: 1px solid #1e293b;
}

.card-actions > :first-child {
  margin-right: auto;
}
</style>
