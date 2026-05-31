// ── Chat ─────────────────────────────────────────────────────────────────────
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
  model: string;
  isFavorite: boolean;
}

// ── Prompts ───────────────────────────────────────────────────────────────────
export type PromptCategory =
  | 'Development'
  | 'Architecture'
  | 'DevOps'
  | 'Business'
  | 'Documentation'
  | 'Testing'
  | 'Interview Prep';

export interface Prompt {
  id: string;
  title: string;
  content: string;
  category: PromptCategory;
  tags: string[];
  isFavorite: boolean;
  usageCount: number;
  createdAt: Date;
  updatedAt: Date;
}

// ── Knowledge ─────────────────────────────────────────────────────────────────
export type DocumentType = 'pdf' | 'md' | 'txt' | 'docx';
export type DocumentStatus = 'indexed' | 'processing' | 'error';

export interface KnowledgeFolder {
  id: string;
  name: string;
  parentId: string | null;
  documentCount: number;
}

export interface KnowledgeDocument {
  id: string;
  name: string;
  type: DocumentType;
  size: number; // bytes
  folderId: string | null;
  status: DocumentStatus;
  uploadedAt: Date;
  summary?: string;
}

// ── Analytics ─────────────────────────────────────────────────────────────────
export interface AnalyticsStats {
  totalConversations: number;
  totalMessages: number;
  totalDocuments: number;
  totalPrompts: number;
  avgResponseTime: number;
  tokensUsed: number;
}

export interface DailyUsage {
  date: string;
  conversations: number;
  messages: number;
  tokens: number;
}

export interface CategoryUsage {
  category: string;
  count: number;
  percentage: number;
}

// ── Settings ──────────────────────────────────────────────────────────────────
export type ThemeMode = 'dark' | 'light' | 'system';
export type Language = 'en' | 'vi' | 'ja';
export type AIModel = 'claude-3-5-sonnet' | 'gpt-4o' | 'gemini-pro';

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  role: string;
  organization: string;
}

export interface AppSettings {
  profile: UserProfile;
  theme: ThemeMode;
  language: Language;
  defaultModel: AIModel;
  streamingEnabled: boolean;
  markdownEnabled: boolean;
  apiKey: string;
  notificationsEnabled: boolean;
}

// ── UI ────────────────────────────────────────────────────────────────────────
export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}
