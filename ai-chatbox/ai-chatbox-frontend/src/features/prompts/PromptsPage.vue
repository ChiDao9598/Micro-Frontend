<template>
  <div class="prompts-page">
    <!-- Header -->
    <div class="page-header">
      <div class="header-left">
        <h1 class="page-title">Prompt Library</h1>
        <p class="page-desc">Reusable prompts for your AI workflow</p>
      </div>
      <UiButton variant="primary" @click="openCreate">
        <template #icon><Plus :size="15" /></template>
        New Prompt
      </UiButton>
    </div>

    <!-- Filters -->
    <div class="filters-bar">
      <UiInput v-model="store.searchQuery" placeholder="Search prompts…" style="max-width: 320px">
        <template #prefix><Search :size="14" /></template>
      </UiInput>

      <div class="category-tabs">
        <button
          v-for="cat in ['All', ...categories]"
          :key="cat"
          class="cat-tab"
          :class="{ active: store.activeCategory === cat }"
          @click="store.activeCategory = cat as any"
        >
          {{ cat }}
        </button>
      </div>

      <button
        class="fav-toggle"
        :class="{ active: store.showFavoritesOnly }"
        @click="store.showFavoritesOnly = !store.showFavoritesOnly"
      >
        <Star :size="14" />
        Favorites
      </button>
    </div>

    <!-- Stats row -->
    <div class="stats-row">
      <div class="stat-chip">
        <span class="stat-value">{{ store.prompts.length }}</span>
        <span class="stat-label">Total Prompts</span>
      </div>
      <div class="stat-chip">
        <span class="stat-value">{{ store.prompts.filter(p => p.isFavorite).length }}</span>
        <span class="stat-label">Favorites</span>
      </div>
      <div class="stat-chip">
        <span class="stat-value">{{ mostUsed?.usageCount ?? 0 }}</span>
        <span class="stat-label">Top Usage</span>
      </div>
    </div>

    <!-- Grid -->
    <div class="prompts-grid" v-if="store.filtered.length">
      <PromptCard
        v-for="prompt in store.filtered"
        :key="prompt.id"
        :prompt="prompt"
        @edit="openEdit(prompt)"
        @delete="store.deletePrompt(prompt.id)"
        @toggle-favorite="store.toggleFavorite(prompt.id)"
        @use="handleUse(prompt)"
      />
    </div>

    <UiEmpty
      v-else
      :icon="BookOpen"
      title="No prompts found"
      description="Create your first reusable prompt or adjust the filters."
    >
      <UiButton variant="outline" @click="openCreate">
        <template #icon><Plus :size="14" /></template>
        Create Prompt
      </UiButton>
    </UiEmpty>

    <!-- Create/Edit Modal -->
    <PromptModal
      v-model="showModal"
      :prompt="editingPrompt"
      @save="handleSave"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { BookOpen, Plus, Search, Star } from 'lucide-vue-next';
import { useRouter } from 'vue-router';
import { usePromptsStore } from '@/stores/prompts';
import { useChatStore } from '@/stores/chat';
import { useUiStore } from '@/stores/ui';
import type { Prompt, PromptCategory } from '@/types';
import PromptCard from './components/PromptCard.vue';
import PromptModal from './components/PromptModal.vue';
import UiInput from '@/components/ui/UiInput.vue';
import UiButton from '@/components/ui/UiButton.vue';
import UiEmpty from '@/components/ui/UiEmpty.vue';

const store = usePromptsStore();
const chatStore = useChatStore();
onMounted(() => store.loadPrompts());
const uiStore = useUiStore();
const router = useRouter();

const categories: PromptCategory[] = [
  'Development', 'Architecture', 'DevOps', 'Business', 'Documentation', 'Testing', 'Interview Prep',
];

const showModal = ref(false);
const editingPrompt = ref<Prompt | null>(null);

const mostUsed = computed(() =>
  [...store.prompts].sort((a, b) => b.usageCount - a.usageCount)[0]
);

function openCreate() {
  editingPrompt.value = null;
  showModal.value = true;
}

function openEdit(prompt: Prompt) {
  editingPrompt.value = prompt;
  showModal.value = true;
}

function handleSave(data: Partial<Prompt>) {
  if (editingPrompt.value) {
    store.updatePrompt(editingPrompt.value.id, data);
    uiStore.addToast({ type: 'success', message: 'Prompt updated successfully' });
  } else {
    store.addPrompt(data as any);
    uiStore.addToast({ type: 'success', message: 'Prompt created successfully' });
  }
  showModal.value = false;
}

async function handleUse(prompt: Prompt) {
  store.incrementUsage(prompt.id);
  chatStore.newConversation();
  await router.push('/chat');
  setTimeout(() => chatStore.sendMessage(prompt.content), 100);
}
</script>

<style scoped>
.prompts-page {
  padding: 28px 32px;
  height: 100vh;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: #334155 transparent;
}

.page-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 24px;
}

.page-title {
  font-size: 22px;
  font-weight: 700;
  color: #f8fafc;
  margin-bottom: 4px;
}

.page-desc {
  font-size: 13.5px;
  color: #64748b;
}

/* Filters */
.filters-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.category-tabs {
  display: flex;
  gap: 4px;
  background: #1e293b;
  padding: 4px;
  border-radius: 10px;
  flex-wrap: wrap;
}

.cat-tab {
  padding: 5px 12px;
  border-radius: 7px;
  font-size: 12.5px;
  font-weight: 500;
  color: #64748b;
  background: transparent;
  border: none;
  cursor: pointer;
  transition: all 0.15s;
  white-space: nowrap;
}

.cat-tab.active {
  background: #0f172a;
  color: #38bdf8;
}

.fav-toggle {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 8px;
  color: #64748b;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.15s;
  font-family: inherit;
  white-space: nowrap;
}

.fav-toggle.active {
  background: rgba(245, 158, 11, 0.1);
  border-color: rgba(245, 158, 11, 0.3);
  color: #f59e0b;
}

/* Stats */
.stats-row {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
}

.stat-chip {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 10px;
}

.stat-value {
  font-size: 18px;
  font-weight: 700;
  color: #38bdf8;
}

.stat-label {
  font-size: 12px;
  color: #64748b;
}

/* Grid */
.prompts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 16px;
}

@media (max-width: 768px) {
  .prompts-page { padding: 20px 16px; }
  .page-header { flex-direction: column; gap: 12px; }
  .prompts-grid { grid-template-columns: 1fr; }
  .category-tabs { overflow-x: auto; }
}
</style>
