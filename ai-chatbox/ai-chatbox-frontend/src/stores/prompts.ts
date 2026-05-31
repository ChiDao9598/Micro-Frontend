import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Prompt, PromptCategory } from '@/types';
import { api } from '@/services/api';

export const usePromptsStore = defineStore('prompts', () => {
  const prompts = ref<Prompt[]>([]);
  const searchQuery = ref('');
  const activeCategory = ref<PromptCategory | 'All'>('All');
  const showFavoritesOnly = ref(false);
  const isLoading = ref(false);

  const filtered = computed(() => {
    let result = prompts.value;
    if (activeCategory.value !== 'All') result = result.filter((p) => p.category === activeCategory.value);
    if (showFavoritesOnly.value) result = result.filter((p) => p.isFavorite);
    if (searchQuery.value) {
      const q = searchQuery.value.toLowerCase();
      result = result.filter(
        (p) => p.title.toLowerCase().includes(q) || p.content.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q)),
      );
    }
    return result;
  });

  async function loadPrompts() {
    isLoading.value = true;
    try {
      const data = await api.get<Prompt[]>('/api/prompts');
      prompts.value = data;
    } catch (e) {
      console.error('Failed to load prompts', e);
    } finally {
      isLoading.value = false;
    }
  }

  async function addPrompt(data: Omit<Prompt, 'id' | 'usageCount' | 'createdAt' | 'updatedAt'>) {
    const created = await api.post<Prompt>('/api/prompts', data);
    prompts.value.unshift(created);
  }

  async function updatePrompt(id: string, data: Partial<Prompt>) {
    const updated = await api.put<Prompt>(`/api/prompts/${id}`, data);
    const idx = prompts.value.findIndex((p) => p.id === id);
    if (idx !== -1) prompts.value[idx] = updated;
  }

  async function deletePrompt(id: string) {
    prompts.value = prompts.value.filter((p) => p.id !== id);
    await api.delete(`/api/prompts/${id}`);
  }

  async function toggleFavorite(id: string) {
    const p = prompts.value.find((p) => p.id === id);
    if (!p) return;
    p.isFavorite = !p.isFavorite;
    try {
      await api.put(`/api/prompts/${id}`, { isFavorite: p.isFavorite });
    } catch {
      p.isFavorite = !p.isFavorite;
    }
  }

  async function incrementUsage(id: string) {
    const p = prompts.value.find((p) => p.id === id);
    if (p) p.usageCount++;
    await api.post(`/api/prompts/${id}/use`);
  }

  return {
    prompts, searchQuery, activeCategory, showFavoritesOnly, isLoading, filtered,
    loadPrompts, addPrompt, updatePrompt, deletePrompt, toggleFavorite, incrementUsage,
  };
});
