<template>
  <div class="skeleton" :style="{ width, height, borderRadius: radius }" />
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  width?: string;
  height?: string;
  radius?: string;
}>(), { width: '100%', height: '16px', radius: '6px' });
</script>

<style scoped>
.skeleton {
  background: linear-gradient(90deg, #1e293b 25%, #273548 50%, #1e293b 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
</style>
