<template>
  <div class="ui-input-wrap" :class="{ 'ui-input-wrap--focused': focused }">
    <div v-if="$slots.prefix" class="input-prefix">
      <slot name="prefix" />
    </div>
    <input
      class="ui-input"
      :class="{ 'has-prefix': $slots.prefix, 'has-suffix': $slots.suffix }"
      v-bind="$attrs"
      :value="modelValue"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      @focus="focused = true"
      @blur="focused = false"
    />
    <div v-if="$slots.suffix" class="input-suffix">
      <slot name="suffix" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

defineProps<{ modelValue?: string }>();
defineEmits(['update:modelValue']);
defineOptions({ inheritAttrs: false });

const focused = ref(false);
</script>

<style scoped>
.ui-input-wrap {
  display: flex;
  align-items: center;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 8px;
  transition: border-color 0.15s, box-shadow 0.15s;
}

.ui-input-wrap--focused {
  border-color: #38bdf8;
  box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.12);
}

.ui-input {
  flex: 1;
  padding: 9px 12px;
  background: transparent;
  border: none;
  outline: none;
  color: #f8fafc;
  font-size: 13.5px;
  font-family: inherit;
  min-width: 0;
}

.ui-input::placeholder {
  color: #475569;
}

.ui-input.has-prefix { padding-left: 6px; }
.ui-input.has-suffix { padding-right: 6px; }

.input-prefix,
.input-suffix {
  display: flex;
  align-items: center;
  padding: 0 10px;
  color: #64748b;
}
</style>
