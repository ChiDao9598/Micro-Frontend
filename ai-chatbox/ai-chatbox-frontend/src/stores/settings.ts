import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { AppSettings } from '@/types';
import { api } from '@/services/api';

export const useSettingsStore = defineStore('settings', () => {
  const settings = ref<AppSettings>({
    profile: { name: 'Alex Chen', email: 'alex.chen@enterprise.io', avatar: '', role: 'Senior Frontend Engineer', organization: 'Enterprise Corp' },
    theme: 'dark',
    language: 'en',
    defaultModel: 'llama-3.3-70b',
    streamingEnabled: true,
    markdownEnabled: true,
    apiKey: '',
    notificationsEnabled: true,
  });
  const isSaving = ref(false);

  async function loadSettings() {
    try {
      const data = await api.get<AppSettings>('/api/settings');
      settings.value = data;
    } catch (e) {
      console.error('Failed to load settings', e);
    }
  }

  async function updateProfile(data: Partial<AppSettings['profile']>) {
    settings.value.profile = { ...settings.value.profile, ...data };
    await saveToApi();
  }

  async function updateSettings(data: Partial<Omit<AppSettings, 'profile'>>) {
    settings.value = { ...settings.value, ...data };
    await saveToApi();
  }

  async function saveToApi() {
    isSaving.value = true;
    try {
      const s = settings.value;
      await api.put('/api/settings', {
        userName: s.profile.name,
        userEmail: s.profile.email,
        userRole: s.profile.role,
        userOrganization: s.profile.organization,
        theme: s.theme,
        language: s.language,
        defaultModel: s.defaultModel,
        streamingEnabled: s.streamingEnabled,
        markdownEnabled: s.markdownEnabled,
        notificationsEnabled: s.notificationsEnabled,
        ...(s.apiKey && !s.apiKey.includes('•') && { groqApiKey: s.apiKey }),
      });
    } catch (e) {
      console.error('Failed to save settings', e);
    } finally {
      isSaving.value = false;
    }
  }

  return { settings, isSaving, loadSettings, updateProfile, updateSettings };
});
