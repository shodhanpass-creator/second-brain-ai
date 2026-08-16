"use client";

import { ChatInterface } from "@/components/chat/chat-interface";
import { useMemories } from "@/hooks";

export default function ChatPage() {
  const { memories } = useMemories();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          AI Chat
        </h2>
        <p className="text-gray-500 dark:text-gray-400">
          Chat with your memories using natural language
        </p>
      </div>

      <ChatInterface memories={memories} />
    </div>
  );
}
