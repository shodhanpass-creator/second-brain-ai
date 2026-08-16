export interface Database {
  public: {
    Tables: {
      memories: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          content: string;
          summary: string;
          type: string;
          category: string;
          tags: string[];
          keywords: string[];
          importance: string;
          is_pinned: boolean;
          is_favorite: boolean;
          file_url: string | null;
          file_name: string | null;
          file_size: number | null;
          thumbnail_url: string | null;
          metadata: Record<string, unknown>;
          embedding: number[] | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["memories"]["Row"],
          "id" | "created_at" | "updated_at"
        >;
        Update: Partial<
          Database["public"]["Tables"]["memories"]["Insert"]
        >;
      };
      collections: {
        Row: {
          id: string;
          user_id: string;
          name: string;
          type: string;
          description: string;
          icon: string;
          color: string;
          memory_count: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["collections"]["Row"],
          "id" | "created_at" | "updated_at"
        >;
        Update: Partial<
          Database["public"]["Tables"]["collections"]["Insert"]
        >;
      };
      chat_messages: {
        Row: {
          id: string;
          user_id: string;
          memory_id: string | null;
          role: string;
          content: string;
          created_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["chat_messages"]["Row"],
          "id" | "created_at"
        >;
        Update: Partial<
          Database["public"]["Tables"]["chat_messages"]["Insert"]
        >;
      };
      voice_notes: {
        Row: {
          id: string;
          memory_id: string;
          duration: number;
          transcription: string;
          summary: string;
          action_items: string[];
          detected_dates: string[];
          audio_url: string;
          created_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["voice_notes"]["Row"],
          "id" | "created_at"
        >;
        Update: Partial<
          Database["public"]["Tables"]["voice_notes"]["Insert"]
        >;
      };
    };
  };
}
