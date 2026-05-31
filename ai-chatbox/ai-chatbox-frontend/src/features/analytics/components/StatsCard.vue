<template>
  <div class="stats-card">
    <div class="card-icon" :class="`card-icon--${color}`">
      <component :is="icon" :size="20" />
    </div>
    <div class="card-body">
      <span class="card-label">{{ label }}</span>
      <div class="card-value-row">
        <span class="card-value">{{ formattedValue }}</span>
        <span class="card-delta" :class="delta >= 0 ? 'positive' : 'negative'">
          <TrendingUp v-if="delta >= 0" :size="12" />
          <TrendingDown v-else :size="12" />
          {{ Math.abs(delta) }}%
        </span>
      </div>
      <span class="card-sub">{{ subtitle }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { TrendingUp, TrendingDown } from 'lucide-vue-next';

const props = defineProps<{
  icon: object;
  label: string;
  value: number;
  subtitle: string;
  delta: number;
  color?: 'blue' | 'green' | 'purple' | 'orange';
  format?: 'number' | 'k' | 'M';
}>();

const formattedValue = computed(() => {
  const v = props.value;
  if (props.format === 'k') return v >= 1000 ? (v / 1000).toFixed(1) + 'K' : v.toString();
  if (props.format === 'M') return v >= 1000000 ? (v / 1000000).toFixed(2) + 'M' : v >= 1000 ? (v / 1000).toFixed(0) + 'K' : v.toString();
  return v.toLocaleString();
});
</script>

<style scoped>
.stats-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 14px;
  transition: all 0.2s;
}

.stats-card:hover {
  border-color: rgba(56, 189, 248, 0.2);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
  transform: translateY(-1px);
}

.card-icon {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.card-icon--blue   { background: rgba(56,189,248,0.12); color: #38bdf8; }
.card-icon--green  { background: rgba(16,185,129,0.12); color: #10b981; }
.card-icon--purple { background: rgba(168,85,247,0.12); color: #a855f7; }
.card-icon--orange { background: rgba(245,158,11,0.12); color: #f59e0b; }

.card-body {
  flex: 1;
  min-width: 0;
}

.card-label {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: 6px;
}

.card-value-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.card-value {
  font-size: 28px;
  font-weight: 800;
  color: #f8fafc;
  letter-spacing: -0.5px;
  line-height: 1;
}

.card-delta {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 2px 7px;
  border-radius: 99px;
  font-size: 11.5px;
  font-weight: 600;
}

.card-delta.positive { background: rgba(16,185,129,0.12); color: #10b981; }
.card-delta.negative { background: rgba(239,68,68,0.12); color: #ef4444; }

.card-sub {
  font-size: 12px;
  color: #475569;
}
</style>
