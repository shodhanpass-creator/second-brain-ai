import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { content, type } = await request.json();

    const analysis = await analyzeWithAI(content, type);

    return NextResponse.json(analysis);
  } catch (error) {
    console.error("Analysis error:", error);
    return NextResponse.json(
      { error: "Failed to analyze content" },
      { status: 500 }
    );
  }
}

async function analyzeWithAI(content: string, type: string) {
  const openaiApiKey = process.env.OPENAI_API_KEY;

  if (!openaiApiKey) {
    return generateFallbackAnalysis(content, type);
  }

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${openaiApiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `You are an AI assistant that analyzes content and generates metadata. Given content and its type, return a JSON object with:
- title: A concise, descriptive title
- summary: A 2-3 sentence summary
- keywords: Array of 5-10 relevant keywords
- tags: Array of 2-5 relevant tags
- category: One of: college, programming, finance, health, travel, work, personal, recipes, ideas, other
- importance: One of: low, medium, high, critical

Return ONLY the JSON object, no other text.`,
          },
          {
            role: "user",
            content: `Analyze this ${type} content:\n\n${content}`,
          },
        ],
        temperature: 0.3,
        max_tokens: 500,
      }),
    });

    if (!response.ok) {
      return generateFallbackAnalysis(content, type);
    }

    const data = await response.json();
    const result = JSON.parse(data.choices[0].message.content);
    return result;
  } catch {
    return generateFallbackAnalysis(content, type);
  }
}

function generateFallbackAnalysis(content: string, type: string) {
  const words = content.split(" ").slice(0, 5).join(" ");
  const title = words.length > 50 ? words.substring(0, 50) + "..." : words || "Untitled";

  return {
    title,
    summary: content.substring(0, 200) + (content.length > 200 ? "..." : ""),
    keywords: content
      .toLowerCase()
      .split(/\W+/)
      .filter((w) => w.length > 3)
      .slice(0, 10),
    tags: [type],
    category: "other",
    importance: "medium",
  };
}
