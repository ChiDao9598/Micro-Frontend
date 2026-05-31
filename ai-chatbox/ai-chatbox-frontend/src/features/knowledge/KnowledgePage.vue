<template>
  <div class="knowledge-page">
    <!-- Header -->
    <div class="page-header">
      <div>
        <h1 class="page-title">Knowledge Base</h1>
        <p class="page-desc">Upload and organize documents for AI context</p>
      </div>
      <div class="header-actions">
        <UiButton variant="secondary" @click="showCreateFolder = true">
          <template #icon><FolderPlus :size="14" /></template>
          New Folder
        </UiButton>
        <label class="upload-label">
          <UiButton variant="primary" as="span">
            <template #icon><Upload :size="14" /></template>
            Upload Document
          </UiButton>
          <input type="file" hidden multiple accept=".pdf,.md,.txt,.docx" @change="handleUpload" />
        </label>
      </div>
    </div>

    <!-- Search + Status -->
    <div class="toolbar">
      <UiInput v-model="store.searchQuery" placeholder="Search documents…" style="max-width: 340px">
        <template #prefix><Search :size="14" /></template>
      </UiInput>
      <div class="status-chips">
        <div class="status-chip">
          <div class="status-dot indexed" />
          <span>{{ indexedCount }} indexed</span>
        </div>
        <div class="status-chip">
          <div class="status-dot processing" />
          <span>{{ processingCount }} processing</span>
        </div>
      </div>
    </div>

    <!-- Layout -->
    <div class="kb-layout">
      <!-- Folder Tree -->
      <aside class="folder-panel">
        <div class="folder-header">Folders</div>
        <button
          class="folder-item"
          :class="{ active: store.activeFolderId === null }"
          @click="store.activeFolderId = null"
        >
          <FolderOpen v-if="store.activeFolderId === null" :size="15" />
          <Folder v-else :size="15" />
          <span>All Documents</span>
          <span class="folder-count">{{ store.documents.length }}</span>
        </button>
        <button
          v-for="folder in store.folders"
          :key="folder.id"
          class="folder-item"
          :class="{ active: store.activeFolderId === folder.id }"
          @click="store.activeFolderId = folder.id"
        >
          <FolderOpen v-if="store.activeFolderId === folder.id" :size="15" />
          <Folder v-else :size="15" />
          <span>{{ folder.name }}</span>
          <span class="folder-count">{{ folder.documentCount }}</span>
        </button>
      </aside>

      <!-- Documents Grid -->
      <div class="documents-area">
        <!-- Uploading skeleton -->
        <div v-if="store.isUploading" class="uploading-indicator">
          <div class="upload-spinner" />
          <span>Indexing document…</span>
        </div>

        <div class="documents-grid" v-if="store.filteredDocuments.length">
          <DocumentCard
            v-for="doc in store.filteredDocuments"
            :key="doc.id"
            :document="doc"
            @delete="store.deleteDocument(doc.id)"
          />
        </div>

        <UiEmpty
          v-else-if="!store.isUploading"
          :icon="Database"
          title="No documents"
          description="Upload documents to build your knowledge base for AI context retrieval."
        />
      </div>
    </div>

    <!-- Create Folder Modal -->
    <UiModal v-model="showCreateFolder" title="Create Folder">
      <UiInput v-model="newFolderName" placeholder="Folder name…" />
      <template #footer>
        <UiButton variant="ghost" @click="showCreateFolder = false">Cancel</UiButton>
        <UiButton variant="primary" @click="createFolder" :disabled="!newFolderName.trim()">
          Create Folder
        </UiButton>
      </template>
    </UiModal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { Search, Upload, FolderPlus, Folder, FolderOpen, Database } from 'lucide-vue-next';
import { useKnowledgeStore } from '@/stores/knowledge';
import { useUiStore } from '@/stores/ui';
import DocumentCard from './components/DocumentCard.vue';
import UiInput from '@/components/ui/UiInput.vue';
import UiButton from '@/components/ui/UiButton.vue';
import UiEmpty from '@/components/ui/UiEmpty.vue';
import UiModal from '@/components/ui/UiModal.vue';

const store = useKnowledgeStore();
const uiStore = useUiStore();
onMounted(() => { store.loadFolders(); store.loadDocuments(); });

const showCreateFolder = ref(false);
const newFolderName = ref('');

const indexedCount = computed(() => store.documents.filter((d) => d.status === 'indexed').length);
const processingCount = computed(() => store.documents.filter((d) => d.status === 'processing').length);

async function handleUpload(e: Event) {
  const files = (e.target as HTMLInputElement).files;
  if (!files?.length) return;
  for (const file of Array.from(files)) {
    await store.uploadDocument(file, store.activeFolderId);
    uiStore.addToast({ type: 'success', message: `"${file.name}" indexed successfully` });
  }
  (e.target as HTMLInputElement).value = '';
}

function createFolder() {
  if (!newFolderName.value.trim()) return;
  store.createFolder(newFolderName.value.trim());
  uiStore.addToast({ type: 'success', message: 'Folder created' });
  newFolderName.value = '';
  showCreateFolder.value = false;
}
</script>

<style scoped>
.knowledge-page {
  padding: 28px 32px;
  height: 100vh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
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

.header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.upload-label {
  cursor: pointer;
}

.toolbar {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.status-chips {
  display: flex;
  gap: 12px;
}

.status-chip {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  color: #64748b;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.status-dot.indexed { background: #10b981; }
.status-dot.processing { background: #f59e0b; animation: pulse 1.5s infinite; }

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

/* Layout */
.kb-layout {
  display: flex;
  gap: 20px;
  flex: 1;
  min-height: 0;
}

.folder-panel {
  width: 220px;
  flex-shrink: 0;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 8px;
  height: fit-content;
}

.folder-header {
  font-size: 11px;
  font-weight: 600;
  color: #475569;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 8px 10px 6px;
}

.folder-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 9px 10px;
  background: transparent;
  border: none;
  border-radius: 8px;
  color: #94a3b8;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.15s;
  text-align: left;
}

.folder-item:hover,
.folder-item.active {
  background: rgba(56, 189, 248, 0.08);
  color: #38bdf8;
}

.folder-item span:first-of-type {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.folder-count {
  flex-shrink: 0;
  background: #0f172a;
  color: #64748b;
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 99px;
}

/* Documents area */
.documents-area {
  flex: 1;
  min-width: 0;
}

.uploading-indicator {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 16px;
  background: rgba(56, 189, 248, 0.06);
  border: 1px solid rgba(56, 189, 248, 0.2);
  border-radius: 10px;
  color: #38bdf8;
  font-size: 13.5px;
  margin-bottom: 16px;
}

.upload-spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(56, 189, 248, 0.3);
  border-top-color: #38bdf8;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }

.documents-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 14px;
}

@media (max-width: 768px) {
  .knowledge-page { padding: 20px 16px; }
  .page-header { flex-direction: column; gap: 12px; }
  .kb-layout { flex-direction: column; }
  .folder-panel { width: 100%; }
  .documents-grid { grid-template-columns: 1fr; }
}
</style>
