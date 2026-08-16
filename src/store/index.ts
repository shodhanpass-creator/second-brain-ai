import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  Memory,
  Collection,
  ChatMessage,
  SearchFilters,
  User,
  Stats,
} from "@/types";

interface AppState {
  user: User | null;
  memories: Memory[];
  collections: Collection[];
  chatMessages: ChatMessage[];
  searchFilters: SearchFilters;
  stats: Stats | null;
  isLoading: boolean;
  isSidebarOpen: boolean;
  theme: "light" | "dark" | "system";

  setUser: (user: User | null) => void;
  setMemories: (memories: Memory[]) => void;
  addMemory: (memory: Memory) => void;
  updateMemory: (id: string, updates: Partial<Memory>) => void;
  deleteMemory: (id: string) => void;
  setCollections: (collections: Collection[]) => void;
  addCollection: (collection: Collection) => void;
  setChatMessages: (messages: ChatMessage[]) => void;
  addChatMessage: (message: ChatMessage) => void;
  setSearchFilters: (filters: SearchFilters) => void;
  setStats: (stats: Stats) => void;
  setIsLoading: (loading: boolean) => void;
  toggleSidebar: () => void;
  setTheme: (theme: "light" | "dark" | "system") => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      memories: [],
      collections: [],
      chatMessages: [],
      searchFilters: { query: "" },
      stats: null,
      isLoading: false,
      isSidebarOpen: true,
      theme: "system",

      setUser: (user) => set({ user }),
      setMemories: (memories) => set({ memories }),
      addMemory: (memory) =>
        set((state) => ({ memories: [memory, ...state.memories] })),
      updateMemory: (id, updates) =>
        set((state) => ({
          memories: state.memories.map((m) =>
            m.id === id ? { ...m, ...updates } : m
          ),
        })),
      deleteMemory: (id) =>
        set((state) => ({
          memories: state.memories.filter((m) => m.id !== id),
        })),
      setCollections: (collections) => set({ collections }),
      addCollection: (collection) =>
        set((state) => ({
          collections: [...state.collections, collection],
        })),
      setChatMessages: (chatMessages) => set({ chatMessages }),
      addChatMessage: (message) =>
        set((state) => ({
          chatMessages: [...state.chatMessages, message],
        })),
      setSearchFilters: (searchFilters) => set({ searchFilters }),
      setStats: (stats) => set({ stats }),
      setIsLoading: (isLoading) => set({ isLoading }),
      toggleSidebar: () =>
        set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: "second-brain-storage",
      partialize: (state) => ({
        theme: state.theme,
        isSidebarOpen: state.isSidebarOpen,
      }),
    }
  )
);
