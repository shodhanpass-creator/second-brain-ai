export type MemoryType =
  | "note"
  | "image"
  | "audio"
  | "pdf"
  | "video"
  | "link"
  | "document"
  | "screenshot"
  | "code"
  | "receipt"
  | "business_card";

export type ImportanceLevel = "low" | "medium" | "high" | "critical";

export type CollectionType =
  | "college"
  | "programming"
  | "finance"
  | "health"
  | "travel"
  | "work"
  | "personal"
  | "recipes"
  | "ideas"
  | "other";

export interface User {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  plan: "free" | "premium";
  memory_count: number;
  max_memories: number;
  created_at: string;
  updated_at: string;
}

export interface Memory {
  id: string;
  user_id: string;
  title: string;
  content: string;
  summary: string;
  type: MemoryType;
  category: CollectionType;
  tags: string[];
  keywords: string[];
  importance: ImportanceLevel;
  is_pinned: boolean;
  is_favorite: boolean;
  file_url?: string;
  file_name?: string;
  file_size?: number;
  thumbnail_url?: string;
  metadata: Record<string, unknown>;
  embedding?: number[];
  created_at: string;
  updated_at: string;
}

export interface Collection {
  id: string;
  user_id: string;
  name: string;
  type: CollectionType;
  description: string;
  icon: string;
  color: string;
  memory_count: number;
  created_at: string;
  updated_at: string;
}

export interface ChatMessage {
  id: string;
  user_id: string;
  memory_id?: string;
  role: "user" | "assistant";
  content: string;
  created_at: string;
}

export interface VoiceNote {
  id: string;
  memory_id: string;
  duration: number;
  transcription: string;
  summary: string;
  action_items: string[];
  detected_dates: string[];
  audio_url: string;
  created_at: string;
}

export interface DailyReview {
  date: string;
  memories_from_years_ago: Memory[];
  forgotten_notes: Memory[];
  important_reminders: Memory[];
  stats: {
    total_memories: number;
    memories_this_week: number;
    most_used_category: string;
    streak_days: number;
  };
}

export interface SearchFilters {
  query?: string;
  type?: MemoryType[];
  category?: CollectionType[];
  tags?: string[];
  date_from?: string;
  date_to?: string;
  is_pinned?: boolean;
  is_favorite?: boolean;
  importance?: ImportanceLevel[];
}

export interface SearchResult {
  memory: Memory;
  score: number;
  highlights: string[];
}

export interface UploadProgress {
  file: File;
  progress: number;
  status: "pending" | "uploading" | "processing" | "complete" | "error";
  memory_id?: string;
  error?: string;
}

export interface Stats {
  total_memories: number;
  total_collections: number;
  storage_used: number;
  storage_limit: number;
  memories_by_type: Record<MemoryType, number>;
  memories_by_category: Record<CollectionType, number>;
  recent_activity: {
    date: string;
    count: number;
  }[];
}
