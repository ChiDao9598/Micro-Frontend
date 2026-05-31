<template>
  <div class="chart-card">
    <div class="chart-header">
      <div>
        <h3 class="chart-title">Usage Trends</h3>
        <p class="chart-sub">Daily messages & conversations (last 30 days)</p>
      </div>
      <div class="period-tabs">
        <button
          v-for="p in periods"
          :key="p.value"
          class="period-tab"
          :class="{ active: period === p.value }"
          @click="period = p.value"
        >
          {{ p.label }}
        </button>
      </div>
    </div>
    <div ref="chartRef" class="chart-container" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, computed } from 'vue';
import * as echarts from 'echarts/core';
import { LineChart } from 'echarts/charts';
import { GridComponent, TooltipComponent, LegendComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';
import { useAnalyticsStore } from '@/stores/analytics';

echarts.use([LineChart, GridComponent, TooltipComponent, LegendComponent, CanvasRenderer]);

const store = useAnalyticsStore();
const chartRef = ref<HTMLElement>();
const period = ref<'daily' | 'weekly'>('daily');

const periods = [
  { label: '30D', value: 'daily' },
  { label: '12W', value: 'weekly' },
];

let chart: echarts.ECharts | null = null;

const chartData = computed(() =>
  period.value === 'daily' ? store.dailyUsage : store.weeklyUsage
);

function buildOption(data: typeof store.dailyUsage) {
  return {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      backgroundColor: '#1e293b',
      borderColor: '#334155',
      textStyle: { color: '#e2e8f0', fontSize: 12 },
    },
    legend: {
      data: ['Messages', 'Conversations'],
      textStyle: { color: '#64748b', fontSize: 12 },
      right: 0,
      top: 0,
    },
    grid: { left: 0, right: 0, bottom: 0, top: 28, containLabel: true },
    xAxis: {
      type: 'category',
      data: data.map((d) => d.date.slice(-5)),
      axisLine: { lineStyle: { color: '#1e293b' } },
      axisTick: { show: false },
      axisLabel: {
        color: '#475569',
        fontSize: 11,
        interval: Math.floor(data.length / 7),
      },
      splitLine: { show: false },
    },
    yAxis: [
      {
        type: 'value',
        name: 'Messages',
        nameTextStyle: { color: '#475569', fontSize: 10 },
        axisLabel: { color: '#475569', fontSize: 11 },
        splitLine: { lineStyle: { color: '#1e293b', type: 'dashed' } },
        axisLine: { show: false },
        axisTick: { show: false },
      },
      {
        type: 'value',
        name: 'Chats',
        nameTextStyle: { color: '#475569', fontSize: 10 },
        axisLabel: { color: '#475569', fontSize: 11 },
        splitLine: { show: false },
        axisLine: { show: false },
        axisTick: { show: false },
      },
    ],
    series: [
      {
        name: 'Messages',
        type: 'line',
        data: data.map((d) => d.messages),
        smooth: true,
        yAxisIndex: 0,
        lineStyle: { color: '#38bdf8', width: 2.5 },
        itemStyle: { color: '#38bdf8' },
        areaStyle: {
          color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(56,189,248,0.2)' },
              { offset: 1, color: 'rgba(56,189,248,0)' },
            ],
          },
        },
        symbol: 'none',
      },
      {
        name: 'Conversations',
        type: 'line',
        data: data.map((d) => d.conversations),
        smooth: true,
        yAxisIndex: 1,
        lineStyle: { color: '#a855f7', width: 2.5 },
        itemStyle: { color: '#a855f7' },
        areaStyle: {
          color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(168,85,247,0.15)' },
              { offset: 1, color: 'rgba(168,85,247,0)' },
            ],
          },
        },
        symbol: 'none',
      },
    ],
  };
}

function initChart() {
  if (!chartRef.value) return;
  chart = echarts.init(chartRef.value, undefined, { renderer: 'canvas' });
  chart.setOption(buildOption(chartData.value));
}

watch(chartData, (data) => chart?.setOption(buildOption(data)));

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
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 20px;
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

.period-tabs {
  display: flex;
  gap: 4px;
  background: #0f172a;
  padding: 4px;
  border-radius: 8px;
}

.period-tab {
  padding: 4px 10px;
  border-radius: 5px;
  font-size: 12px;
  font-weight: 600;
  color: #475569;
  background: transparent;
  border: none;
  cursor: pointer;
  transition: all 0.15s;
}

.period-tab.active {
  background: #1e293b;
  color: #38bdf8;
}

.chart-container {
  height: 250px;
  width: 100%;
}
</style>
