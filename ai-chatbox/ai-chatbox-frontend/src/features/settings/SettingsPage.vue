<template>
  <div class="settings-page">
    <div class="page-header">
      <div>
        <h1 class="page-title">Settings</h1>
        <p class="page-desc">Manage your workspace preferences</p>
      </div>
    </div>

    <div class="settings-layout">
      <!-- Settings Nav -->
      <nav class="settings-nav">
        <button
          v-for="section in sections"
          :key="section.id"
          class="nav-item"
          :class="{ active: activeSection === section.id }"
          @click="activeSection = section.id"
        >
          <component :is="section.icon" :size="16" />
          {{ section.label }}
        </button>
      </nav>

      <!-- Settings Panel -->
      <div class="settings-panel">
        <!-- Profile -->
        <section v-show="activeSection === 'profile'">
          <h2 class="section-title">Profile</h2>
          <div class="avatar-section">
            <div class="avatar-large">{{ initials }}</div>
            <div>
              <p class="avatar-name">{{ store.settings.profile.name }}</p>
              <p class="avatar-email">{{ store.settings.profile.email }}</p>
            </div>
          </div>
          <div class="form-grid">
            <div class="field">
              <label>Full Name</label>
              <UiInput v-model="profileForm.name" placeholder="Your name" />
            </div>
            <div class="field">
              <label>Email</label>
              <UiInput v-model="profileForm.email" placeholder="Email address" />
            </div>
            <div class="field">
              <label>Role</label>
              <UiInput v-model="profileForm.role" placeholder="Senior Engineer" />
            </div>
            <div class="field">
              <label>Organization</label>
              <UiInput v-model="profileForm.organization" placeholder="Company" />
            </div>
          </div>
          <UiButton variant="primary" @click="saveProfile" :loading="saving">
            Save Profile
          </UiButton>
        </section>

        <!-- Appearance -->
        <section v-show="activeSection === 'appearance'">
          <h2 class="section-title">Appearance</h2>
          <div class="option-group">
            <label class="group-label">Theme</label>
            <div class="theme-options">
              <label
                v-for="theme in themes"
                :key="theme.value"
                class="theme-card"
                :class="{ selected: store.settings.theme === theme.value }"
              >
                <input type="radio" :value="theme.value" v-model="store.settings.theme" hidden />
                <div class="theme-preview" :class="`preview--${theme.value}`" />
                <span>{{ theme.label }}</span>
              </label>
            </div>
          </div>
          <div class="option-group">
            <label class="group-label">Language</label>
            <select class="select-field" v-model="store.settings.language">
              <option value="en">English</option>
              <option value="vi">Tiếng Việt</option>
              <option value="ja">日本語</option>
            </select>
          </div>
        </section>

        <!-- AI Config -->
        <section v-show="activeSection === 'ai'">
          <h2 class="section-title">AI Configuration</h2>
          <div class="option-group">
            <label class="group-label">Default Model</label>
            <select class="select-field" v-model="store.settings.defaultModel">
              <option value="llama-3.3-70b">Llama 3.3 70B (Recommended)</option>
              <option value="llama-3.1-8b">Llama 3.1 8B (Fastest)</option>
              <option value="mixtral-8x7b">Mixtral 8x7B</option>
            </select>
          </div>
          <div class="toggle-option">
            <div>
              <p class="toggle-label">Streaming Responses</p>
              <p class="toggle-desc">Show AI responses token by token as they generate</p>
            </div>
            <div class="toggle-switch" :class="{ on: store.settings.streamingEnabled }" @click="store.settings.streamingEnabled = !store.settings.streamingEnabled">
              <div class="toggle-knob" />
            </div>
          </div>
          <div class="toggle-option">
            <div>
              <p class="toggle-label">Markdown Rendering</p>
              <p class="toggle-desc">Render markdown in AI responses (code blocks, headers, etc.)</p>
            </div>
            <div class="toggle-switch" :class="{ on: store.settings.markdownEnabled }" @click="store.settings.markdownEnabled = !store.settings.markdownEnabled">
              <div class="toggle-knob" />
            </div>
          </div>
          <div class="field" style="margin-top: 20px">
            <label>Groq API Key</label>
            <div class="api-key-row">
              <UiInput
                :model-value="showApiKey ? store.settings.apiKey : '••••••••••••••••••••••••••••••••'"
                placeholder="gsk_…"
                style="flex: 1"
                :readonly="!showApiKey"
              />
              <UiButton variant="ghost" @click="showApiKey = !showApiKey">
                <Eye v-if="!showApiKey" :size="15" />
                <EyeOff v-else :size="15" />
              </UiButton>
            </div>
            <p class="field-hint">Your Groq API key is stored locally. Get one free at console.groq.com</p>
          </div>
        </section>

        <!-- Notifications -->
        <section v-show="activeSection === 'notifications'">
          <h2 class="section-title">Notifications</h2>
          <div class="toggle-option">
            <div>
              <p class="toggle-label">Enable Notifications</p>
              <p class="toggle-desc">Receive desktop notifications for important events</p>
            </div>
            <div class="toggle-switch" :class="{ on: store.settings.notificationsEnabled }" @click="store.settings.notificationsEnabled = !store.settings.notificationsEnabled">
              <div class="toggle-knob" />
            </div>
          </div>
          <div class="info-box">
            <Info :size="16" />
            <p>Notification settings will apply to response completions, document indexing events, and system alerts.</p>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { User, Palette, Cpu, Bell, Eye, EyeOff, Info } from 'lucide-vue-next';
import { useSettingsStore } from '@/stores/settings';
import { useUiStore } from '@/stores/ui';
import UiInput from '@/components/ui/UiInput.vue';
import UiButton from '@/components/ui/UiButton.vue';

const store = useSettingsStore();
const uiStore = useUiStore();
onMounted(() => store.loadSettings());

const activeSection = ref('profile');
const saving = ref(false);
const showApiKey = ref(false);

const sections = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'ai', label: 'AI Configuration', icon: Cpu },
  { id: 'notifications', label: 'Notifications', icon: Bell },
];

const themes = [
  { value: 'dark', label: 'Dark' },
  { value: 'light', label: 'Light' },
  { value: 'system', label: 'System' },
];

const initials = computed(() =>
  store.settings.profile.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
);

const profileForm = ref({ ...store.settings.profile });

async function saveProfile() {
  saving.value = true;
  await new Promise((r) => setTimeout(r, 800));
  store.updateProfile(profileForm.value);
  saving.value = false;
  uiStore.addToast({ type: 'success', message: 'Profile saved successfully' });
}
</script>

<style scoped>
.settings-page {
  padding: 28px 32px;
  height: 100vh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 24px;
  scrollbar-width: thin;
  scrollbar-color: #334155 transparent;
}

.page-title {
  font-size: 22px;
  font-weight: 700;
  color: #f8fafc;
  margin-bottom: 4px;
}

.page-desc { font-size: 13.5px; color: #64748b; }

.settings-layout {
  display: flex;
  gap: 24px;
  flex: 1;
  min-height: 0;
}

/* Nav */
.settings-nav {
  width: 200px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 8px;
  font-size: 13.5px;
  font-weight: 500;
  color: #94a3b8;
  background: transparent;
  border: none;
  cursor: pointer;
  transition: all 0.15s;
  text-align: left;
  font-family: inherit;
}

.nav-item:hover { background: #1e293b; color: #e2e8f0; }
.nav-item.active { background: rgba(56,189,248,0.1); color: #38bdf8; }

/* Panel */
.settings-panel {
  flex: 1;
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 14px;
  padding: 28px;
  min-height: 400px;
}

.section-title {
  font-size: 17px;
  font-weight: 700;
  color: #f1f5f9;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #334155;
}

/* Profile */
.avatar-section {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
  padding: 16px;
  background: #0f172a;
  border-radius: 12px;
}

.avatar-large {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: linear-gradient(135deg, #38bdf8, #0ea5e9);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 700;
  color: #0f172a;
  flex-shrink: 0;
}

.avatar-name {
  font-size: 15px;
  font-weight: 600;
  color: #f1f5f9;
  margin-bottom: 2px;
}

.avatar-email { font-size: 13px; color: #64748b; }

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 24px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field label {
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.field-hint { font-size: 11.5px; color: #475569; margin-top: 4px; }

/* Options */
.option-group {
  margin-bottom: 24px;
}

.group-label {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: 12px;
}

.theme-options {
  display: flex;
  gap: 12px;
}

.theme-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 12px;
  background: #0f172a;
  border: 2px solid #334155;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.15s;
  font-size: 13px;
  color: #94a3b8;
  width: 90px;
}

.theme-card.selected {
  border-color: #38bdf8;
  color: #38bdf8;
}

.theme-preview {
  width: 60px;
  height: 40px;
  border-radius: 6px;
  border: 1px solid #334155;
}

.preview--dark  { background: linear-gradient(135deg, #0f172a 50%, #1e293b 50%); }
.preview--light { background: linear-gradient(135deg, #f8fafc 50%, #e2e8f0 50%); }
.preview--system {
  background: linear-gradient(135deg, #0f172a 50%, #f8fafc 50%);
}

.select-field {
  background: #0f172a;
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
}

/* Toggle */
.toggle-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 16px;
  background: #0f172a;
  border-radius: 10px;
  margin-bottom: 12px;
}

.toggle-label { font-size: 14px; font-weight: 600; color: #e2e8f0; margin-bottom: 3px; }
.toggle-desc  { font-size: 12.5px; color: #64748b; }

.toggle-switch {
  width: 44px;
  height: 24px;
  background: #334155;
  border-radius: 99px;
  position: relative;
  cursor: pointer;
  transition: background 0.2s;
  flex-shrink: 0;
}

.toggle-switch.on { background: #38bdf8; }

.toggle-knob {
  width: 18px;
  height: 18px;
  background: white;
  border-radius: 50%;
  position: absolute;
  top: 3px;
  left: 3px;
  transition: transform 0.2s;
  box-shadow: 0 1px 3px rgba(0,0,0,0.3);
}

.toggle-switch.on .toggle-knob {
  transform: translateX(20px);
}

/* API key */
.api-key-row {
  display: flex;
  gap: 8px;
  align-items: center;
}

/* Info box */
.info-box {
  display: flex;
  gap: 10px;
  padding: 14px 16px;
  background: rgba(56, 189, 248, 0.06);
  border: 1px solid rgba(56, 189, 248, 0.15);
  border-radius: 10px;
  color: #7dd3fc;
  font-size: 13px;
  line-height: 1.5;
}

.info-box svg { flex-shrink: 0; margin-top: 1px; }

@media (max-width: 768px) {
  .settings-page { padding: 20px 16px; }
  .settings-layout { flex-direction: column; }
  .settings-nav { width: 100%; flex-direction: row; flex-wrap: wrap; }
  .form-grid { grid-template-columns: 1fr; }
}
</style>
