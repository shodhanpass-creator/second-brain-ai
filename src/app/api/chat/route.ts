import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { message, memories } = await request.json();

    const openaiApiKey = process.env.OPENAI_API_KEY;

    if (!openaiApiKey) {
      const response = generateFallbackResponse(message, memories);
      return NextResponse.json({ response });
    }

    const memoriesContext = memories
      .slice(0, 20)
      .map(
        (m: { title: string; summary: string; tags: string[]; category: string }) =>
          `- ${m.title}: ${m.summary} [Tags: ${m.tags.join(", ")}] [Category: ${m.category}]`
      )
      .join("\n");

    const aiResponse = await fetch("https://api.openai.com/v1/chat/completions", {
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
            content: `You are a helpful AI assistant that helps users find and understand their saved memories. You have access to the user's memory database. Answer questions naturally and helpfully. If you can't find relevant memories, say so.

Available memories:
${memoriesContext}`,
          },
          {
            role: "user",
            content: message,
          },
        ],
        temperature: 0.7,
        max_tokens: 1000,
      }),
    });

    if (!aiResponse.ok) {
      const response = generateFallbackResponse(message, memories);
      return NextResponse.json({ response });
    }

    const data = await aiResponse.json();
    return NextResponse.json({ response: data.choices[0].message.content });
  } catch (error) {
    console.error("Chat error:", error);
    return NextResponse.json(
      { error: "Failed to process chat" },
      { status: 500 }
    );
  }
}

function generateFallbackResponse(message: string, memories: { title: string; content: string; tags: string[]; keywords: string[] }[]) {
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
    .map((m) => `- **${m.title}**: ${m.content.substring(0, 100)}...`)
    .join("\n");

  return `I found ${matches.length} related memories:\n\n${summary}\n\nWould you like me to provide more details about any of these?`;
}
