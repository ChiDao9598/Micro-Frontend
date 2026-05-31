import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { KnowledgeDocument, KnowledgeFolder } from '@/types';
import { api, API_BASE } from '@/services/api';

export const useKnowledgeStore = defineStore('knowledge', () => {
  const folders = ref<KnowledgeFolder[]>([]);
  const documents = ref<KnowledgeDocument[]>([]);
  const activeFolderId = ref<string | null>(null);
  const searchQuery = ref('');
  const isUploading = ref(false);
  const isLoading = ref(false);

  const filteredDocuments = computed(() => {
    let result = documents.value;
    if (activeFolderId.value !== null) result = result.filter((d) => d.folderId === activeFolderId.value);
    if (searchQuery.value) {
      const q = searchQuery.value.toLowerCase();
      result = result.filter((d) => d.name.toLowerCase().includes(q) || (d.summary ?? '').toLowerCase().includes(q));
    }
    return result;
  });

  async function loadFolders() {
    isLoading.value = true;
    try {
      folders.value = await api.get<KnowledgeFolder[]>('/api/knowledge/folders');
    } catch (e) {
      console.error('Failed to load folders', e);
    } finally {
      isLoading.value = false;
    }
  }

  async function loadDocuments() {
    try {
      documents.value = await api.get<KnowledgeDocument[]>('/api/knowledge/documents');
    } catch (e) {
      console.error('Failed to load documents', e);
    }
  }

  async function uploadDocument(file: File, folderId: string | null = null) {
    isUploading.value = true;
    try {
      const form = new FormData();
      form.append('file', file);
      if (folderId) form.append('folderId', folderId);

      const res = await fetch(`${API_BASE}/api/knowledge/documents`, { method: 'POST', body: form });
      if (!res.ok) throw new Error(await res.text());
      const doc: KnowledgeDocument = await res.json();
      documents.value.unshift(doc);

      // Update folder count optimistically
      if (folderId) {
        const folder = folders.value.find((f) => f.id === folderId);
        if (folder) folder.documentCount = (folder.documentCount ?? 0) + 1;
      }

      // Poll until indexed (backend indexes after 2s)
      const poll = setInterval(async () => {
        try {
          const updated = await api.get<KnowledgeDocument[]>(`/api/knowledge/documents`);
          const found = updated.find((d) => d.id === doc.id);
          if (found?.status === 'indexed') {
            const idx = documents.value.findIndex((d) => d.id === doc.id);
            if (idx !== -1) documents.value[idx] = found;
            clearInterval(poll);
          }
        } catch { clearInterval(poll); }
      }, 1500);

      return doc;
    } finally {
      isUploading.value = false;
    }
  }

  async function deleteDocument(id: string) {
    const doc = documents.value.find((d) => d.id === id);
    if (doc?.folderId) {
      const folder = folders.value.find((f) => f.id === doc.folderId);
      if (folder) folder.documentCount = Math.max(0, (folder.documentCount ?? 1) - 1);
    }
    documents.value = documents.value.filter((d) => d.id !== id);
    await api.delete(`/api/knowledge/documents/${id}`);
  }

  async function createFolder(name: string) {
    const folder = await api.post<KnowledgeFolder>('/api/knowledge/folders', { name });
    folders.value.push(folder);
    return folder;
  }

  return {
    folders, documents, activeFolderId, searchQuery, isUploading, isLoading, filteredDocuments,
    loadFolders, loadDocuments, uploadDocument, deleteDocument, createFolder,
  };
});
