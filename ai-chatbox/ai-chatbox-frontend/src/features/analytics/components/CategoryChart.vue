<template>
  <div class="chart-card">
    <div class="chart-header">
      <h3 class="chart-title">Prompt Categories</h3>
      <p class="chart-sub">Distribution by category</p>
    </div>
    <div class="chart-body">
      <div ref="chartRef" class="chart-container" />
      <div class="legend">
        <div v-for="item in store.categoryUsage" :key="item.category" class="legend-item">
          <div class="legend-dot" :style="{ background: colorFor(item.category) }" />
          <span class="legend-label">{{ item.category }}</span>
          <span class="legend-pct">{{ item.percentage }}%</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import * as echarts from 'echarts/core';
import { PieChart } from 'echarts/charts';
import { TooltipComponent, LegendComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';
import { useAnalyticsStore } from '@/stores/analytics';

echarts.use([PieChart, TooltipComponent, LegendComponent, CanvasRenderer]);

const store = useAnalyticsStore();
const chartRef = ref<HTMLElement>();
let chart: echarts.ECharts | null = null;

const COLORS = ['#38bdf8', '#a855f7', '#f59e0b', '#10b981', '#6366f1', '#f87171', '#22d3ee'];

function colorFor(cat: string): string {
  const idx = store.categoryUsage.findIndex((c) => c.category === cat);
  return COLORS[idx % COLORS.length];
}

function initChart() {
  if (!chartRef.value) return;
  chart = echarts.init(chartRef.value, undefined, { renderer: 'canvas' });
  chart.setOption({
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      backgroundColor: '#1e293b',
      borderColor: '#334155',
      textStyle: { color: '#e2e8f0', fontSize: 12 },
      formatter: '{b}: {c} ({d}%)',
    },
    series: [
      {
        type: 'pie',
        radius: ['50%', '80%'],
        center: ['50%', '50%'],
        data: store.categoryUsage.map((c, i) => ({
          value: c.count,
          name: c.category,
          itemStyle: { color: COLORS[i % COLORS.length] },
        })),
        label: { show: false },
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0,0,0,0.5)',
          },
        },
      },
    ],
  });
}

const resizeObserver = new ResizeObserver(() => chart?.resize());

onMounted(() => {
  initChart();
  if (chartRef.value) resizeObserver.observe(chartRef.value);
});

onUnmounted(() => {
  resizeObserver.disconnect();
  chart?.dispose();
});
</script>

<style scoped>
.chart-card {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 14px;
  padding: 20px;
}

.chart-header {
  margin-bottom: 16px;
}

.chart-title {
  font-size: 15px;
  font-weight: 700;
  color: #f1f5f9;
  margin-bottom: 3px;
}

.chart-sub {
  font-size: 12px;
  color: #64748b;
}

.chart-body {
  display: flex;
  align-items: center;
  gap: 16px;
}

.chart-container {
  height: 200px;
  width: 200px;
  flex-shrink: 0;
}

.legend {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.legend-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}

.legend-label {
  flex: 1;
  font-size: 12.5px;
  color: #94a3b8;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.legend-pct {
  font-size: 12.5px;
  font-weight: 600;
  color: #e2e8f0;
}

@media (max-width: 480px) {
  .chart-body { flex-direction: column; }
  .chart-container { width: 100%; }
}
</style>
