<template>
  <div class="doc-card">
    <div class="doc-icon" :class="`doc-icon--${document.type}`">
      <component :is="typeIcon" :size="20" />
    </div>
    <div class="doc-info">
      <div class="doc-header">
        <span class="doc-name">{{ document.name }}</span>
        <div class="doc-actions">
          <button class="doc-action" title="Download">
            <Download :size="13" />
          </button>
          <button class="doc-action danger" @click="$emit('delete')" title="Delete">
            <Trash2 :size="13" />
          </button>
        </div>
      </div>
      <p v-if="document.summary" class="doc-summary">{{ document.summary }}</p>
      <div class="doc-meta">
        <span class="doc-badge" :class="`status--${document.status}`">
          <CheckCircle2 v-if="document.status === 'indexed'" :size="11" />
          <Loader2 v-else-if="document.status === 'processing'" :size="11" class="spin" />
          <XCircle v-else :size="11" />
          {{ document.status }}
        </span>
        <span class="doc-size">{{ formatSize(document.size) }}</span>
        <span class="doc-type">{{ document.type.toUpperCase() }}</span>
        <span class="doc-date">{{ formatDate(document.uploadedAt) }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { FileText, FileCode, File, Download, Trash2, CheckCircle2, Loader2, XCircle } from 'lucide-vue-next';
import type { KnowledgeDocument } from '@/types';

const props = defineProps<{ document: KnowledgeDocument }>();
defineEmits(['delete']);

const typeIcon = computed(() => {
  if (props.document.type === 'pdf') return FileText;
  if (props.document.type === 'md') return FileCode;
  return File;
});

function formatSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(date);
}
</script>

<style scoped>
.doc-card {
  display: flex;
  gap: 14px;
  padding: 16px;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 12px;
  transition: all 0.2s;
}

.doc-card:hover {
  border-color: rgba(56, 189, 248, 0.2);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
}

.doc-icon {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.doc-icon--pdf { background: rgba(239, 68, 68, 0.12); color: #f87171; }
.doc-icon--md  { background: rgba(56, 189, 248, 0.12); color: #38bdf8; }
.doc-icon--txt { background: rgba(148, 163, 184, 0.12); color: #94a3b8; }
.doc-icon--docx { background: rgba(99, 102, 241, 0.12); color: #818cf8; }

.doc-info {
  flex: 1;
  min-width: 0;
}

.doc-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 6px;
}

.doc-name {
  font-size: 13.5px;
  font-weight: 600;
  color: #e2e8f0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
}

.doc-actions {
  display: flex;
  gap: 4px;
  opacity: 0;
  transition: opacity 0.15s;
  flex-shrink: 0;
}

.doc-card:hover .doc-actions {
  opacity: 1;
}

.doc-action {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  background: transparent;
  border: 1px solid #334155;
  border-radius: 6px;
  color: #64748b;
  cursor: pointer;
  transition: all 0.15s;
}

.doc-action:hover {
  background: #334155;
  color: #94a3b8;
}

.doc-action.danger:hover {
  background: rgba(239, 68, 68, 0.1);
  border-color: rgba(239, 68, 68, 0.3);
  color: #f87171;
}

.doc-summary {
  font-size: 12px;
  color: #64748b;
  line-height: 1.5;
  margin-bottom: 10px;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.doc-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.doc-badge {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 2px 7px;
  border-radius: 99px;
  font-size: 11px;
  font-weight: 600;
  text-transform: capitalize;
}

.status--indexed   { background: rgba(16,185,129,0.12); color: #10b981; }
.status--processing { background: rgba(245,158,11,0.12); color: #f59e0b; }
.status--error     { background: rgba(239,68,68,0.12); color: #ef4444; }

.doc-size, .doc-type, .doc-date {
  font-size: 11.5px;
  color: #475569;
}

.spin {
  animation: spin 0.8s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }
</style>
