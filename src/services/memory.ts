/* eslint-disable @typescript-eslint/no-explicit-any */
import { supabase } from "./supabase";
import type { Memory, SearchFilters, SearchResult, Collection } from "@/types";

const DEMO_USER_ID = "demo-user";

export async function getMemories(
  filters?: SearchFilters
): Promise<Memory[]> {
  try {
    let query = (supabase as any)
      .from("memories")
      .select("*")
      .eq("user_id", DEMO_USER_ID)
      .order("created_at", { ascending: false });

    if (filters?.query) {
      query = query.or(
        `title.ilike.%${filters.query}%,content.ilike.%${filters.query}%,summary.ilike.%${filters.query}%`
      );
    }

    if (filters?.type && filters.type.length > 0) {
      query = query.in("type", filters.type);
    }

    if (filters?.category && filters.category.length > 0) {
      query = query.in("category", filters.category);
    }

    if (filters?.tags && filters.tags.length > 0) {
      query = query.overlaps("tags", filters.tags);
    }

    if (filters?.is_pinned !== undefined) {
      query = query.eq("is_pinned", filters.is_pinned);
    }

    if (filters?.is_favorite !== undefined) {
      query = query.eq("is_favorite", filters.is_favorite);
    }

    if (filters?.importance && filters.importance.length > 0) {
      query = query.in("importance", filters.importance);
    }

    if (filters?.date_from) {
      query = query.gte("created_at", filters.date_from);
    }

    if (filters?.date_to) {
      query = query.lte("created_at", filters.date_to);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching memories:", error);
      return getDemoMemories();
    }

    return data || getDemoMemories();
  } catch {
    return getDemoMemories();
  }
}

export async function getMemory(id: string): Promise<Memory | null> {
  try {
    const { data, error } = await (supabase as any)
      .from("memories")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      return getDemoMemories().find((m) => m.id === id) || null;
    }

    return data;
  } catch {
    return getDemoMemories().find((m) => m.id === id) || null;
  }
}

export async function createMemory(
  memory: Omit<Memory, "id" | "created_at" | "updated_at">
): Promise<Memory> {
  try {
    const { data, error } = await (supabase as any)
      .from("memories")
      .insert(memory)
      .select()
      .single();

    if (error) {
      throw error;
    }

    return data;
  } catch {
    const newMemory: Memory = {
      ...memory,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    return newMemory;
  }
}

export async function updateMemory(
  id: string,
  updates: Partial<Memory>
): Promise<Memory | null> {
  try {
    const { data, error } = await (supabase as any)
      .from("memories")
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      return null;
    }

    return data;
  } catch {
    return null;
  }
}

export async function deleteMemory(id: string): Promise<boolean> {
  try {
    const { error } = await (supabase as any)
      .from("memories")
      .delete()
      .eq("id", id);

    return !error;
  } catch {
    return false;
  }
}

export async function searchMemories(
  query: string
): Promise<SearchResult[]> {
  const memories = await getMemories({ query });

  return memories.map((memory) => {
    const lower = query.toLowerCase();
    const titleMatch = memory.title.toLowerCase().includes(lower);
    const contentMatch = memory.content.toLowerCase().includes(lower);
    const tagMatch = memory.tags.some((t) => t.toLowerCase().includes(lower));

    let score = 0;
    if (titleMatch) score += 0.5;
    if (contentMatch) score += 0.3;
    if (tagMatch) score += 0.2;

    const highlights: string[] = [];
    if (titleMatch) highlights.push(memory.title);
    if (contentMatch) {
      const idx = memory.content.toLowerCase().indexOf(lower);
      const start = Math.max(0, idx - 50);
      const end = Math.min(memory.content.length, idx + query.length + 50);
      highlights.push("..." + memory.content.slice(start, end) + "...");
    }

    return { memory, score, highlights };
  })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);
}

export async function getCollections(): Promise<Collection[]> {
  try {
    const { data, error } = await (supabase as any)
      .from("collections")
      .select("*")
      .eq("user_id", DEMO_USER_ID)
      .order("created_at", { ascending: false });

    if (error) {
      return getDemoCollections();
    }

    return data || getDemoCollections();
  } catch {
    return getDemoCollections();
  }
}

export async function togglePin(id: string): Promise<boolean> {
  try {
    const memory = await getMemory(id);
    if (!memory) return false;

    const { error } = await (supabase as any)
      .from("memories")
      .update({ is_pinned: !memory.is_pinned })
      .eq("id", id);

    return !error;
  } catch {
    return false;
  }
}

export async function toggleFavorite(id: string): Promise<boolean> {
  try {
    const memory = await getMemory(id);
    if (!memory) return false;

    const { error } = await (supabase as any)
      .from("memories")
      .update({ is_favorite: !memory.is_favorite })
      .eq("id", id);

    return !error;
  } catch {
    return false;
  }
}

function getDemoMemories(): Memory[] {
  return [
    {
      id: "1",
      user_id: DEMO_USER_ID,
      title: "JavaScript Array Methods Cheat Sheet",
      content:
        "Map, filter, reduce, find, some, every, flat, flatMap, includes, indexOf, slice, splice, concat, push, pop, shift, unshift, sort, reverse, join, toString, Array.from, Array.of, Array.isArray, findIndex, fill, copyWithin, entries, keys, values, forEach, at, findLast, findLastIndex, toSorted, toReversed, toSpliced, with.",
      summary:
        "Comprehensive list of JavaScript array methods including ES2023 additions like toSorted, toReversed, toSpliced, and with.",
      type: "note",
      category: "programming",
      tags: ["javascript", "arrays", "cheat-sheet", "reference"],
      keywords: ["javascript", "array", "methods", "map", "filter", "reduce"],
      importance: "high",
      is_pinned: true,
      is_favorite: true,
      metadata: {},
      created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "2",
      user_id: DEMO_USER_ID,
      title: "Meeting Notes - Product Roadmap Q4",
      content:
        "Discussed Q4 priorities: 1) Launch AI-powered search feature 2) Redesign dashboard UI 3) Implement dark mode 4) Add voice recording capability 5) Build PDF intelligence module. Budget approved for new design tools. Team standup moved to 10am. Sprint starts next Monday.",
      summary:
        "Q4 product roadmap meeting covering AI search, dashboard redesign, dark mode, voice recording, and PDF intelligence features.",
      type: "note",
      category: "work",
      tags: ["meeting", "product", "roadmap", "q4"],
      keywords: ["meeting", "product", "roadmap", "ai", "dashboard", "features"],
      importance: "critical",
      is_pinned: true,
      is_favorite: false,
      metadata: {},
      created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "3",
      user_id: DEMO_USER_ID,
      title: "React Performance Optimization Tips",
      content:
        "Key techniques for optimizing React performance: Use React.memo for expensive components, useMemo for expensive calculations, useCallback for stable function references, code splitting with React.lazy and Suspense, virtualization for long lists with react-window, avoid inline objects and functions in JSX, use key prop correctly, profile with React DevTools.",
      summary:
        "Essential React performance optimization techniques including memoization, code splitting, virtualization, and profiling.",
      type: "note",
      category: "programming",
      tags: ["react", "performance", "optimization", "frontend"],
      keywords: ["react", "performance", "memo", "usememo", "usecallback", "lazy"],
      importance: "high",
      is_pinned: false,
      is_favorite: true,
      metadata: {},
      created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "4",
      user_id: DEMO_USER_ID,
      title: "Grocery Shopping List",
      content:
        "Milk, eggs, bread, butter, cheese, chicken breast, broccoli, spinach, tomatoes, onions, garlic, olive oil, rice, pasta, canned tomatoes, beans, yogurt, apples, bananas, oranges, coffee, tea, honey, almonds, dark chocolate.",
      summary: "Weekly grocery shopping list with dairy, proteins, vegetables, fruits, and pantry staples.",
      type: "note",
      category: "personal",
      tags: ["shopping", "groceries", "todo"],
      keywords: ["grocery", "shopping", "food", "list"],
      importance: "low",
      is_pinned: false,
      is_favorite: false,
      metadata: {},
      created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "5",
      user_id: DEMO_USER_ID,
      title: "Machine Learning Study Notes",
      content:
        "Covered linear regression, logistic regression, decision trees, random forests, SVM, k-nearest neighbors, neural networks, backpropagation, gradient descent, loss functions, regularization (L1/L2), cross-validation, bias-variance tradeoff, overfitting, underfitting.",
      summary:
        "Study notes on fundamental machine learning algorithms and concepts including regression, classification, and neural networks.",
      type: "note",
      category: "college",
      tags: ["machine-learning", "study", "algorithms", "ai"],
      keywords: ["machine learning", "regression", "neural networks", "deep learning"],
      importance: "high",
      is_pinned: false,
      is_favorite: false,
      metadata: {},
      created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "6",
      user_id: DEMO_USER_ID,
      title: "Monthly Budget Breakdown",
      content:
        "Rent: $1,500, Utilities: $200, Groceries: $400, Transportation: $150, Insurance: $300, Savings: $500, Entertainment: $100, Subscriptions: $50, Healthcare: $200, Clothing: $50. Total: $3,450. Monthly income: $5,000. Savings rate: 10%.",
      summary:
        "Monthly budget breakdown showing all expenses totaling $3,450 against $5,000 income with 10% savings rate.",
      type: "note",
      category: "finance",
      tags: ["budget", "expenses", "savings", "monthly"],
      keywords: ["budget", "expenses", "savings", "income", "finance"],
      importance: "high",
      is_pinned: true,
      is_favorite: false,
      metadata: {},
      created_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "7",
      user_id: DEMO_USER_ID,
      title: "Workout Routine - Week 1",
      content:
        "Monday: Chest & Triceps (Bench press 4x8, Incline DB press 3x10, Cable flyes 3x12, Tricep pushdowns 3x12, Overhead extensions 3x12). Wednesday: Back & Biceps (Deadlifts 4x6, Pull-ups 4x8, Barbell rows 3x10, Lat pulldowns 3x12, Bicep curls 3x12). Friday: Legs & Shoulders (Squats 4x8, Leg press 3x10, Romanian deadlifts 3x10, Shoulder press 4x8, Lateral raises 3x12).",
      summary:
        "Three-day workout split focusing on chest/triceps, back/biceps, and legs/shoulders with specific exercises and sets.",
      type: "note",
      category: "health",
      tags: ["workout", "fitness", "exercise", "gym"],
      keywords: ["workout", "exercise", "chest", "back", "legs", "gym"],
      importance: "medium",
      is_pinned: false,
      is_favorite: true,
      metadata: {},
      created_at: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "8",
      user_id: DEMO_USER_ID,
      title: "Tokyo Travel Itinerary",
      content:
        "Day 1: Arrive Narita, check in hotel Shinjuku, explore Kabukicho. Day 2: Meiji Shrine, Harajuku, Shibuya crossing. Day 3: Asakusa, Senso-ji temple, Akihabara. Day 4: Tsukiji fish market, Ginza, Imperial Palace. Day 5: Day trip to Mt. Fuji. Day 6: Odaiba, teamLab Borderless. Day 7: Shopping in Nakamise, depart.",
      summary:
        "Seven-day Tokyo travel itinerary covering major attractions including Shinjuku, Harajuku, Asakusa, and a Mt. Fuji day trip.",
      type: "note",
      category: "travel",
      tags: ["travel", "japan", "tokyo", "itinerary"],
      keywords: ["tokyo", "japan", "travel", "itinerary", "temples"],
      importance: "medium",
      is_pinned: false,
      is_favorite: false,
      metadata: {},
      created_at: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "9",
      user_id: DEMO_USER_ID,
      title: "App Idea: Smart Recipe Generator",
      content:
        "An app that takes a photo of ingredients in your fridge and suggests recipes based on what you have. Uses computer vision to identify ingredients, then uses AI to generate personalized recipes considering dietary restrictions, cuisine preferences, and cooking skill level. Could include step-by-step video instructions and nutritional information.",
      summary:
        "App concept for an AI-powered recipe generator that identifies fridge ingredients via camera and suggests personalized recipes.",
      type: "note",
      category: "ideas",
      tags: ["app-idea", "ai", "food", "startup"],
      keywords: ["recipe", "ai", "ingredients", "startup", "computer vision"],
      importance: "medium",
      is_pinned: false,
      is_favorite: true,
      metadata: {},
      created_at: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "10",
      user_id: DEMO_USER_ID,
      title: "Link: TypeScript Best Practices",
      content:
        "https://typescript-best-practices.dev - Comprehensive guide to TypeScript best practices including strict mode configuration, proper typing patterns, utility types, generics, and advanced type manipulation techniques.",
      summary:
        "Link to a comprehensive TypeScript best practices guide covering strict mode, typing patterns, and advanced types.",
      type: "link",
      category: "programming",
      tags: ["typescript", "best-practices", "reference", "link"],
      keywords: ["typescript", "best practices", "typing", "generics"],
      importance: "medium",
      is_pinned: false,
      is_favorite: false,
      metadata: { url: "https://typescript-best-practices.dev" },
      created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    },
  ];
}

function getDemoCollections(): Collection[] {
  return [
    {
      id: "1",
      user_id: DEMO_USER_ID,
      name: "Programming",
      type: "programming",
      description: "Code snippets, tutorials, and development notes",
      icon: "Code",
      color: "bg-green-500",
      memory_count: 3,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "2",
      user_id: DEMO_USER_ID,
      name: "Work",
      type: "work",
      description: "Meeting notes, project plans, and work-related items",
      icon: "Briefcase",
      color: "bg-indigo-500",
      memory_count: 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "3",
      user_id: DEMO_USER_ID,
      name: "Personal",
      type: "personal",
      description: "Personal notes, lists, and reminders",
      icon: "User",
      color: "bg-pink-500",
      memory_count: 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "4",
      user_id: DEMO_USER_ID,
      name: "Finance",
      type: "finance",
      description: "Budgets, expenses, and financial planning",
      icon: "DollarSign",
      color: "bg-yellow-500",
      memory_count: 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "5",
      user_id: DEMO_USER_ID,
      name: "Health",
      type: "health",
      description: "Workouts, diet plans, and health notes",
      icon: "Heart",
      color: "bg-red-500",
      memory_count: 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "6",
      user_id: DEMO_USER_ID,
      name: "Travel",
      type: "travel",
      description: "Trip itineraries, destinations, and travel tips",
      icon: "Plane",
      color: "bg-purple-500",
      memory_count: 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "7",
      user_id: DEMO_USER_ID,
      name: "College",
      type: "college",
      description: "Study notes, lectures, and academic materials",
      icon: "GraduationCap",
      color: "bg-blue-500",
      memory_count: 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "8",
      user_id: DEMO_USER_ID,
      name: "Ideas",
      type: "ideas",
      description: "Brainstorming, concepts, and creative ideas",
      icon: "Lightbulb",
      color: "bg-cyan-500",
      memory_count: 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  ];
}
