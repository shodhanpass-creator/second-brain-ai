"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Mic, Square, Pause, Play, Loader2, Download } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatDuration } from "@/lib/utils";

interface VoiceRecorderProps {
  onRecordingComplete: (blob: Blob) => Promise<void>;
}

export function VoiceRecorder({ onRecordingComplete }: VoiceRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [duration, setDuration] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        const url = URL.createObjectURL(blob);
        setAudioUrl(url);
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setIsPaused(false);

      timerRef.current = setInterval(() => {
        setDuration((prev) => prev + 1);
      }, 1000);
    } catch (error) {
      console.error("Failed to start recording:", error);
    }
  }, []);

  const pauseRecording = useCallback(() => {
    if (mediaRecorderRef.current && isRecording) {
      if (isPaused) {
        mediaRecorderRef.current.resume();
        timerRef.current = setInterval(() => {
          setDuration((prev) => prev + 1);
        }, 1000);
      } else {
        mediaRecorderRef.current.pause();
        if (timerRef.current) clearInterval(timerRef.current);
      }
      setIsPaused(!isPaused);
    }
  }, [isRecording, isPaused]);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsPaused(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  }, [isRecording]);

  const handleSave = async () => {
    if (!audioUrl) return;

    setIsProcessing(true);
    try {
      const response = await fetch(audioUrl);
      const blob = await response.blob();
      await onRecordingComplete(blob);
      setAudioUrl(null);
      setDuration(0);
    } catch (error) {
      console.error("Failed to save recording:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDiscard = () => {
    setAudioUrl(null);
    setDuration(0);
    if (audioUrl) URL.revokeObjectURL(audioUrl);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  return (
    <div className="space-y-6">
      <Card className="p-8">
        <div className="flex flex-col items-center">
          {/* Timer */}
          <div className="text-4xl font-mono font-bold text-gray-900 dark:text-gray-100 mb-8">
            {formatDuration(duration)}
          </div>

          {/* Recording Animation */}
          {isRecording && (
            <div className="flex items-center gap-1 mb-8">
              {Array.from({ length: 20 }).map((_, i) => (
                <div
                  key={i}
                  className="w-1 bg-violet-500 rounded-full animate-pulse"
                  style={{
                    height: `${Math.random() * 40 + 10}px`,
                    animationDelay: `${i * 0.1}s`,
                  }}
                />
              ))}
            </div>
          )}

          {/* Controls */}
          <div className="flex items-center gap-4">
            {!isRecording && !audioUrl && (
              <Button
                size="lg"
                className="h-16 w-16 rounded-full"
                onClick={startRecording}
              >
                <Mic className="h-6 w-6" />
              </Button>
            )}

            {isRecording && (
              <>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 w-12 rounded-full"
                  onClick={pauseRecording}
                >
                  {isPaused ? (
                    <Play className="h-5 w-5" />
                  ) : (
                    <Pause className="h-5 w-5" />
                  )}
                </Button>
                <Button
                  size="lg"
                  variant="destructive"
                  className="h-16 w-16 rounded-full"
                  onClick={stopRecording}
                >
                  <Square className="h-6 w-6" />
                </Button>
              </>
            )}

            {audioUrl && !isRecording && (
              <>
                <audio controls src={audioUrl} className="mb-4" />
                <Button
                  onClick={handleSave}
                  disabled={isProcessing}
                  className="gap-2"
                >
                  {isProcessing ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Mic className="h-4 w-4" />
                  )}
                  {isProcessing ? "Processing..." : "Save & Transcribe"}
                </Button>
                <Button variant="outline" onClick={handleDiscard}>
                  Discard
                </Button>
              </>
            )}
          </div>

          {/* Instructions */}
          {!isRecording && !audioUrl && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-6 text-center">
              Click the microphone to start recording.
              <br />
              Your voice note will be transcribed and summarized by AI.
            </p>
          )}
        </div>
      </Card>
    </div>
  );
}
