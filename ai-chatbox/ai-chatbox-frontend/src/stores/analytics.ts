import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { AnalyticsStats, DailyUsage, CategoryUsage } from '@/types';
import { api } from '@/services/api';

interface AnalyticsData {
  stats: AnalyticsStats;
  dailyUsage: DailyUsage[];
  weeklyUsage: DailyUsage[];
  categoryUsage: CategoryUsage[];
  recentActivity: { type: string; label: string; time: string }[];
}

export const useAnalyticsStore = defineStore('analytics', () => {
  const isLoading = ref(false);
  const stats = ref<AnalyticsStats>({ totalConversations: 0, totalMessages: 0, totalDocuments: 0, totalPrompts: 0, avgResponseTime: 1.4, tokensUsed: 0 });
  const dailyUsage = ref<DailyUsage[]>([]);
  const weeklyUsage = ref<DailyUsage[]>([]);
  const categoryUsage = ref<CategoryUsage[]>([]);
  const recentActivity = ref<{ type: string; label: string; time: string }[]>([]);

  async function loadAnalytics() {
    isLoading.value = true;
    try {
      const data = await api.get<AnalyticsData>('/api/analytics');
      stats.value = data.stats;
      dailyUsage.value = data.dailyUsage;
      weeklyUsage.value = data.weeklyUsage;
      categoryUsage.value = data.categoryUsage;
      recentActivity.value = data.recentActivity;
    } catch (e) {
      console.error('Failed to load analytics', e);
    } finally {
      isLoading.value = false;
    }
  }

  return { isLoading, stats, dailyUsage, weeklyUsage, categoryUsage, recentActivity, loadAnalytics };
});
