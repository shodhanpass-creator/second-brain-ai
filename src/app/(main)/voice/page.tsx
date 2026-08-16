"use client";

import { useState } from "react";
import { Mic, FileText, Loader2, CheckCircle } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { VoiceRecorder } from "@/components/voice/voice-recorder";
import { createMemory } from "@/services/memory";
import { analyzeMemory, transcribeAudio } from "@/services/ai";
import { useAppStore } from "@/store";
import type { VoiceNote } from "@/types";

export default function VoicePage() {
  const { addMemory } = useAppStore();
  const [voiceNotes, setVoiceNotes] = useState<
    (VoiceNote & { title: string; summary: string })[]
  >([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleRecordingComplete = async (blob: Blob) => {
    setIsProcessing(true);
    try {
      const transcription = await transcribeAudio(blob);
      const analysis = await analyzeMemory(transcription, "audio");

      const memory = await createMemory({
        user_id: "demo-user",
        title: analysis.title,
        content: transcription,
        summary: analysis.summary,
        type: "audio",
        category: analysis.category,
        tags: analysis.tags,
        keywords: analysis.keywords,
        importance: analysis.importance,
        is_pinned: false,
        is_favorite: false,
        file_url: URL.createObjectURL(blob),
        metadata: {},
      });

      addMemory(memory);

      const voiceNote: VoiceNote & { title: string; summary: string } = {
        id: memory.id,
        memory_id: memory.id,
        duration: 0,
        transcription,
        summary: analysis.summary,
        action_items: [],
        detected_dates: [],
        audio_url: URL.createObjectURL(blob),
        created_at: new Date().toISOString(),
        title: analysis.title,
      };

      setVoiceNotes((prev) => [voiceNote, ...prev]);
    } catch (error) {
      console.error("Failed to process voice note:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Voice Notes
        </h2>
        <p className="text-gray-500 dark:text-gray-400">
          Record, transcribe, and summarize your voice notes with AI
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recorder */}
        <div className="lg:col-span-2">
          <VoiceRecorder onRecordingComplete={handleRecordingComplete} />

          {isProcessing && (
            <Card className="mt-4">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <Loader2 className="h-6 w-6 text-violet-500 animate-spin" />
                  <div>
                    <p className="font-medium">Processing your voice note...</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Transcribing, summarizing, and extracting insights
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Recent Voice Notes */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Recent Voice Notes</CardTitle>
            </CardHeader>
            <CardContent>
              {voiceNotes.length === 0 ? (
                <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-8">
                  No voice notes yet. Start recording!
                </p>
              ) : (
                <div className="space-y-3">
                  {voiceNotes.map((note) => (
                    <div
                      key={note.id}
                      className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Mic className="h-4 w-4 text-violet-500" />
                        <h4 className="font-medium text-sm">{note.title}</h4>
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
                        {note.summary}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="secondary" className="text-xs">
                          {note.transcription.split(" ").length} words
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Processed
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
