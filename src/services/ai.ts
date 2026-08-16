import type { Memory, MemoryType, CollectionType, ImportanceLevel } from "@/types";

interface AIAnalysis {
  title: string;
  summary: string;
  keywords: string[];
  tags: string[];
  category: CollectionType;
  importance: ImportanceLevel;
}

export async function analyzeMemory(
  content: string,
  type: MemoryType
): Promise<AIAnalysis> {
  try {
    const response = await fetch("/api/ai/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content, type }),
    });

    if (!response.ok) throw new Error("Analysis failed");
    return response.json();
  } catch {
    return generateFallbackAnalysis(content, type);
  }
}

function generateFallbackAnalysis(
  content: string,
  type: MemoryType
): AIAnalysis {
  const words = content.split(" ").slice(0, 5).join(" ");
  const title =
    words.length > 50 ? words.substring(0, 50) + "..." : words || "Untitled";

  const category = detectCategory(content);
  const importance = detectImportance(content);
  const keywords = extractKeywords(content);
  const tags = generateTags(content, type);

  return {
    title,
    summary: content.substring(0, 200) + (content.length > 200 ? "..." : ""),
    keywords,
    tags,
    category,
    importance,
  };
}

function detectCategory(content: string): CollectionType {
  const lower = content.toLowerCase();

  const categoryKeywords: Record<CollectionType, string[]> = {
    college: ["university", "college", "class", "lecture", "exam", "homework", "gpa", "semester"],
    programming: ["code", "javascript", "python", "react", "api", "database", "function", "variable", "git"],
    finance: ["money", "budget", "invest", "stock", "bank", "tax", "income", "expense", "savings"],
    health: ["health", "workout", "exercise", "diet", "medical", "doctor", "weight", "sleep", "mental"],
    travel: ["travel", "trip", "flight", "hotel", "destination", "passport", "vacation", "airport"],
    work: ["meeting", "project", "deadline", "client", "team", "report", "presentation", "office"],
    personal: ["personal", "family", "friend", "birthday", "anniversary", "goal", "dream"],
    recipes: ["recipe", "cook", "ingredient", "meal", "food", "bake", "oven", "dish"],
    ideas: ["idea", "brainstorm", "concept", "innovative", "startup", "business", "plan"],
    other: [],
  };

  let bestCategory: CollectionType = "other";
  let bestScore = 0;

  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    const score = keywords.filter((kw) => lower.includes(kw)).length;
    if (score > bestScore) {
      bestScore = score;
      bestCategory = category as CollectionType;
    }
  }

  return bestCategory;
}

function detectImportance(content: string): ImportanceLevel {
  const lower = content.toLowerCase();

  const criticalWords = ["urgent", "asap", "critical", "emergency", "deadline", "important"];
  const highWords = ["meeting", "interview", "exam", "presentation", "contract"];
  const mediumWords = ["follow up", "remember", "note", "idea"];

  if (criticalWords.some((w) => lower.includes(w))) return "critical";
  if (highWords.some((w) => lower.includes(w))) return "high";
  if (mediumWords.some((w) => lower.includes(w))) return "medium";
  return "low";
}

function extractKeywords(content: string): string[] {
  const stopWords = new Set([
    "the", "a", "an", "and", "or", "but", "in", "on", "at", "to", "for",
    "of", "with", "by", "from", "is", "was", "are", "were", "be", "been",
    "being", "have", "has", "had", "do", "does", "did", "will", "would",
    "could", "should", "may", "might", "can", "this", "that", "these",
    "those", "i", "you", "he", "she", "it", "we", "they", "me", "him",
    "her", "us", "them", "my", "your", "his", "its", "our", "their",
  ]);

  const words = content
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .split(/\s+/)
    .filter((w) => w.length > 3 && !stopWords.has(w));

  const wordCount = new Map<string, number>();
  words.forEach((w) => wordCount.set(w, (wordCount.get(w) || 0) + 1));

  return Array.from(wordCount.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([word]) => word);
}

function generateTags(content: string, type: MemoryType): string[] {
  const tags: string[] = [type];
  const lower = content.toLowerCase();

  if (lower.includes("todo") || lower.includes("to-do")) tags.push("todo");
  if (lower.includes("idea")) tags.push("idea");
  if (lower.includes("important")) tags.push("important");
  if (lower.includes("question")) tags.push("question");
  if (lower.includes("answer")) tags.push("answer");
  if (lower.includes("tutorial")) tags.push("tutorial");
  if (lower.includes("how to")) tags.push("how-to");
  if (lower.includes("review")) tags.push("review");
  if (lower.includes("meeting")) tags.push("meeting");
  if (lower.includes("project")) tags.push("project");

  return [...new Set(tags)].slice(0, 10);
}

export async function chatWithMemories(
  message: string,
  memories: Memory[]
): Promise<string> {
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, memories }),
    });

    if (!response.ok) throw new Error("Chat failed");
    const data = await response.json();
    return data.response;
  } catch {
    return generateFallbackResponse(message, memories);
  }
}

function generateFallbackResponse(message: string, memories: Memory[]): string {
  const lower = message.toLowerCase();
  const matches = memories.filter(
    (m) =>
      m.title.toLowerCase().includes(lower) ||
      m.content.toLowerCase().includes(lower) ||
      m.tags.some((t) => lower.includes(t)) ||
      m.keywords.some((k) => lower.includes(k))
  );

  if (matches.length === 0) {
    return "I couldn't find any memories matching your query. Try rephrasing your question or use different keywords.";
  }

  const summary = matches
    .slice(0, 5)
    .map((m) => `- **${m.title}**: ${m.summary}`)
    .join("\n");

  return `I found ${matches.length} related memories:\n\n${summary}\n\nWould you like me to provide more details about any of these?`;
}

export async function transcribeAudio(audioBlob: Blob): Promise<string> {
  const formData = new FormData();
  formData.append("audio", audioBlob, "recording.webm");

  const response = await fetch("/api/ai/transcribe", {
    method: "POST",
    body: formData,
  });

  if (!response.ok) throw new Error("Transcription failed");
  const data = await response.json();
  return data.transcription;
}
