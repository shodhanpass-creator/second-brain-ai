"use client";

import { UploadZone } from "@/components/upload/upload-zone";
import { createMemory } from "@/services/memory";
import { analyzeMemory } from "@/services/ai";
import { useAppStore } from "@/store";
import type { MemoryType } from "@/types";

export default function UploadPage() {
  const { addMemory } = useAppStore();

  const handleUpload = async (files: File[]) => {
    for (const file of files) {
      const type = getMemoryType(file.type, file.name);
      let content = "";

      if (type === "note" || type === "code" || type === "document") {
        content = await file.text();
      } else if (type === "link") {
        content = await file.text();
      } else {
        content = `Uploaded file: ${file.name}`;
      }

      const analysis = await analyzeMemory(content, type);

      const memory = await createMemory({
        user_id: "demo-user",
        title: analysis.title,
        content,
        summary: analysis.summary,
        type,
        category: analysis.category,
        tags: analysis.tags,
        keywords: analysis.keywords,
        importance: analysis.importance,
        is_pinned: false,
        is_favorite: false,
        file_url: URL.createObjectURL(file),
        file_name: file.name,
        file_size: file.size,
        metadata: { url: type === "link" ? content : undefined },
      });

      addMemory(memory);
    }
  };

  const getMemoryType = (mimeType: string, fileName: string): MemoryType => {
    if (mimeType.startsWith("image/")) return "image";
    if (mimeType.startsWith("audio/")) return "audio";
    if (mimeType.startsWith("video/")) return "video";
    if (mimeType === "application/pdf") return "pdf";
    if (mimeType.includes("json") || fileName.endsWith(".js") || fileName.endsWith(".ts") || fileName.endsWith(".py")) return "code";
    if (mimeType.includes("html") || mimeType.includes("css")) return "code";
    return "document";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Upload
        </h2>
        <p className="text-gray-500 dark:text-gray-400">
          Save anything to your second brain
        </p>
      </div>

      <UploadZone onUpload={handleUpload} />

      {/* Supported Formats */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
        <h3 className="text-lg font-semibold mb-4">Supported Formats</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Documents", formats: "PDF, TXT, MD, DOCX" },
            { label: "Images", formats: "PNG, JPG, GIF, WebP" },
            { label: "Audio", formats: "MP3, WAV, OGG, M4A" },
            { label: "Video", formats: "MP4, WebM, MOV" },
            { label: "Code", formats: "JS, TS, Python, HTML" },
            { label: "Links", formats: "Any URL" },
            { label: "Data", formats: "JSON, CSV" },
            { label: "Archives", formats: "ZIP" },
          ].map((item) => (
            <div key={item.label} className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50">
              <p className="text-sm font-medium">{item.label}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{item.formats}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
