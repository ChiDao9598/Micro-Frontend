<template>
  <div class="analytics-page">
    <div class="page-header">
      <div>
        <h1 class="page-title">Analytics</h1>
        <p class="page-desc">Your AI workspace usage & productivity insights</p>
      </div>
      <div class="header-right">
        <span class="last-updated">Updated just now</span>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="stats-grid">
      <StatsCard
        :icon="MessageSquare"
        label="Total Conversations"
        :value="store.stats.totalConversations"
        subtitle="vs last month"
        :delta="12"
        color="blue"
      />
      <StatsCard
        :icon="Zap"
        label="Messages Sent"
        :value="store.stats.totalMessages"
        subtitle="vs last month"
        :delta="24"
        color="purple"
        format="k"
      />
      <StatsCard
        :icon="Database"
        label="Documents Indexed"
        :value="store.stats.totalDocuments"
        subtitle="vs last month"
        :delta="8"
        color="green"
      />
      <StatsCard
        :icon="BookOpen"
        label="Tokens Used"
        :value="store.stats.tokensUsed"
        subtitle="this month"
        :delta="-3"
        color="orange"
        format="M"
      />
    </div>

    <!-- Charts Row -->
    <div class="charts-row">
      <div class="chart-col-wide">
        <UsageTrendsChart />
      </div>
      <div class="chart-col-narrow">
        <CategoryChart />
      </div>
    </div>

    <!-- Bottom Row -->
    <div class="bottom-row">
      <!-- Recent Activity -->
      <div class="activity-card">
        <div class="section-header">
          <h3>Recent Activity</h3>
        </div>
        <div class="activity-list">
          <div v-for="(item, i) in store.recentActivity" :key="i" class="activity-item">
            <div class="activity-icon" :class="`icon--${item.type}`">
              <component :is="activityIcon(item.type)" :size="14" />
            </div>
            <div class="activity-info">
              <span class="activity-label">{{ item.label }}</span>
              <span class="activity-time">{{ item.time }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Top Stats -->
      <div class="top-stats-card">
        <div class="section-header">
          <h3>Performance</h3>
        </div>
        <div class="perf-list">
          <div class="perf-item">
            <span class="perf-label">Avg Response Time</span>
            <span class="perf-value blue">{{ store.stats.avgResponseTime }}s</span>
          </div>
          <div class="perf-item">
            <span class="perf-label">Total Prompts</span>
            <span class="perf-value green">{{ store.stats.totalPrompts }}</span>
          </div>
          <div class="perf-item">
            <span class="perf-label">Prompt Reuse Rate</span>
            <span class="perf-value purple">68%</span>
          </div>
          <div class="perf-item">
            <span class="perf-label">Avg Conversation Length</span>
            <span class="perf-value orange">{{ (store.stats.totalMessages / store.stats.totalConversations).toFixed(1) }} msgs</span>
          </div>
          <div class="perf-item">
            <span class="perf-label">Daily Active Hours</span>
            <span class="perf-value blue">6.4h</span>
          </div>
          <div class="perf-item">
            <span class="perf-label">Context Utilization</span>
            <div class="progress-bar">
              <div class="progress-fill" style="width: 72%" />
            </div>
            <span class="perf-value">72%</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { MessageSquare, Zap, Database, BookOpen } from 'lucide-vue-next';
import { MessageSquare as ChatIcon, BookOpen as PromptIcon, Database as KbIcon } from 'lucide-vue-next';
import { useAnalyticsStore } from '@/stores/analytics';
import StatsCard from './components/StatsCard.vue';
import UsageTrendsChart from './components/UsageTrendsChart.vue';
import CategoryChart from './components/CategoryChart.vue';

const store = useAnalyticsStore();
onMounted(() => store.loadAnalytics());

function activityIcon(type: string) {
  if (type === 'chat') return ChatIcon;
  if (type === 'prompt') return PromptIcon;
  return KbIcon;
}
</script>

<style scoped>
.analytics-page {
  padding: 28px 32px;
  height: 100vh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 24px;
  scrollbar-width: thin;
  scrollbar-color: #334155 transparent;
}

.page-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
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

.last-updated {
  font-size: 12px;
  color: #475569;
  background: #1e293b;
  padding: 6px 12px;
  border-radius: 99px;
  border: 1px solid #334155;
}

/* Stats Grid */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

/* Charts */
.charts-row {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 16px;
}

/* Bottom Row */
.bottom-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.activity-card,
.top-stats-card {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 14px;
  padding: 20px;
}

.section-header {
  margin-bottom: 16px;
}

.section-header h3 {
  font-size: 15px;
  font-weight: 700;
  color: #f1f5f9;
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.activity-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.activity-icon {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.icon--chat   { background: rgba(56,189,248,0.12); color: #38bdf8; }
.icon--prompt { background: rgba(168,85,247,0.12); color: #a855f7; }
.icon--knowledge { background: rgba(16,185,129,0.12); color: #10b981; }

.activity-info {
  flex: 1;
  min-width: 0;
}

.activity-label {
  display: block;
  font-size: 13px;
  color: #cbd5e1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.activity-time {
  font-size: 11.5px;
  color: #475569;
}

/* Performance */
.perf-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.perf-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.perf-label {
  font-size: 13px;
  color: #94a3b8;
  flex: 1;
}

.perf-value {
  font-size: 14px;
  font-weight: 700;
  color: #e2e8f0;
}

.perf-value.blue { color: #38bdf8; }
.perf-value.green { color: #10b981; }
.perf-value.purple { color: #a855f7; }
.perf-value.orange { color: #f59e0b; }

.progress-bar {
  flex: 1;
  height: 6px;
  background: #0f172a;
  border-radius: 99px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #38bdf8, #a855f7);
  border-radius: 99px;
}

/* Responsive */
@media (max-width: 1200px) {
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
  .charts-row { grid-template-columns: 1fr; }
  .bottom-row { grid-template-columns: 1fr; }
}

@media (max-width: 768px) {
  .analytics-page { padding: 20px 16px; }
  .stats-grid { grid-template-columns: 1fr 1fr; }
}

@media (max-width: 480px) {
  .stats-grid { grid-template-columns: 1fr; }
}
</style>
