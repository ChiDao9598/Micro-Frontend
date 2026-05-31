<template>
  <UiModal :model-value="modelValue" :title="isEdit ? 'Edit Prompt' : 'New Prompt'" @update:model-value="$emit('update:modelValue', $event)">
    <form class="prompt-form" @submit.prevent="handleSubmit">
      <div class="field">
        <label>Title</label>
        <UiInput v-model="form.title" placeholder="Code Review Expert" />
      </div>

      <div class="field">
        <label>Category</label>
        <select class="select-field" v-model="form.category">
          <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
        </select>
      </div>

      <div class="field">
        <label>Prompt Content</label>
        <textarea
          class="textarea-field"
          v-model="form.content"
          placeholder="Write your prompt here. Use {variable} for placeholders."
          rows="8"
        />
        <p class="field-hint">Tip: Use {variable_name} for dynamic placeholders</p>
      </div>

      <div class="field">
        <label>Tags</label>
        <UiInput v-model="tagsInput" placeholder="code-review, best-practices (comma separated)" />
      </div>
    </form>

    <template #footer>
      <UiButton variant="ghost" @click="$emit('update:modelValue', false)">Cancel</UiButton>
      <UiButton variant="primary" @click="handleSubmit" :disabled="!isValid">
        {{ isEdit ? 'Save Changes' : 'Create Prompt' }}
      </UiButton>
    </template>
  </UiModal>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import UiModal from '@/components/ui/UiModal.vue';
import UiInput from '@/components/ui/UiInput.vue';
import UiButton from '@/components/ui/UiButton.vue';
import type { Prompt, PromptCategory } from '@/types';

const props = defineProps<{
  modelValue: boolean;
  prompt: Prompt | null;
}>();
const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  save: [data: Partial<Prompt>];
}>();

const categories: PromptCategory[] = [
  'Development', 'Architecture', 'DevOps', 'Business', 'Documentation', 'Testing', 'Interview Prep',
];

const isEdit = computed(() => !!props.prompt);

const form = ref({ title: '', category: 'Development' as PromptCategory, content: '' });
const tagsInput = ref('');

const isValid = computed(() => form.value.title.trim() && form.value.content.trim());

watch(() => props.modelValue, (open) => {
  if (open) {
    if (props.prompt) {
      form.value = { title: props.prompt.title, category: props.prompt.category, content: props.prompt.content };
      tagsInput.value = props.prompt.tags.join(', ');
    } else {
      form.value = { title: '', category: 'Development', content: '' };
      tagsInput.value = '';
    }
  }
});

function handleSubmit() {
  if (!isValid.value) return;
  emit('save', {
    ...form.value,
    tags: tagsInput.value.split(',').map((t) => t.trim()).filter(Boolean),
    isFavorite: props.prompt?.isFavorite ?? false,
  });
}
</script>

<style scoped>
.prompt-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field label {
  font-size: 12.5px;
  font-weight: 600;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.select-field {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 8px;
  color: #f8fafc;
  font-size: 13.5px;
  padding: 9px 12px;
  font-family: inherit;
  outline: none;
  cursor: pointer;
  transition: border-color 0.15s;
}

.select-field:focus {
  border-color: #38bdf8;
  box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.12);
}

.textarea-field {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 8px;
  color: #f8fafc;
  font-size: 13.5px;
  padding: 10px 12px;
  font-family: 'JetBrains Mono', 'Fira Code', monospace;
  resize: vertical;
  outline: none;
  transition: border-color 0.15s;
  line-height: 1.6;
}

.textarea-field:focus {
  border-color: #38bdf8;
  box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.12);
}

.field-hint {
  font-size: 11.5px;
  color: #475569;
}
</style>
