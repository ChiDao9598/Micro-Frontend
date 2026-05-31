<template>
  <div class="ui-empty">
    <div class="empty-icon">
      <component :is="icon" :size="36" />
    </div>
    <h3 class="empty-title">{{ title }}</h3>
    <p class="empty-desc">{{ description }}</p>
    <slot />
  </div>
</template>

<script setup lang="ts">
import { Inbox } from 'lucide-vue-next';

withDefaults(defineProps<{
  icon?: object;
  title?: string;
  description?: string;
}>(), {
  icon: () => Inbox,
  title: 'Nothing here yet',
  description: 'Get started by creating your first item.',
});
</script>

<style scoped>
.ui-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 24px;
  text-align: center;
  gap: 12px;
}

.empty-icon {
  width: 72px;
  height: 72px;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #475569;
  margin-bottom: 4px;
}

.empty-title {
  font-size: 16px;
  font-weight: 600;
  color: #e2e8f0;
}

.empty-desc {
  font-size: 13.5px;
  color: #64748b;
  max-width: 300px;
  line-height: 1.6;
}
</style>
