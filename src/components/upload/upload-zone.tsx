"use client";

import { useState, useCallback } from "react";
import {
  Upload,
  FileText,
  Image,
  Mic,
  Video,
  Link,
  File,
  Camera,
  X,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ACCEPTED_FILE_TYPES } from "@/lib/constants";
import type { UploadProgress } from "@/types";

interface UploadZoneProps {
  onUpload: (files: File[]) => Promise<void>;
}

export function UploadZone({ onUpload }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const [uploads, setUploads] = useState<UploadProgress[]>([]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    async (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const files = Array.from(e.dataTransfer.files);
      if (files.length > 0) {
        const newUploads = files.map((file) => ({
          file,
          progress: 0,
          status: "uploading" as const,
        }));
        setUploads((prev) => [...prev, ...newUploads]);
        await onUpload(files);
        setUploads((prev) =>
          prev.map((u) =>
            files.includes(u.file) ? { ...u, status: "complete", progress: 100 } : u
          )
        );
      }
    },
    [onUpload]
  );

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      const newUploads = files.map((file) => ({
        file,
        progress: 0,
        status: "uploading" as const,
      }));
      setUploads((prev) => [...prev, ...newUploads]);
      await onUpload(files);
      setUploads((prev) =>
        prev.map((u) =>
          files.includes(u.file) ? { ...u, status: "complete", progress: 100 } : u
        )
      );
    }
  };

  const handleUrlSubmit = async () => {
    if (!urlInput.trim()) return;

    const urlBlob = new Blob([urlInput], { type: "text/plain" });
    const urlFile = { name: "url-link.txt", size: urlBlob.size, type: "text/plain" } as unknown as File;
    const newUpload: UploadProgress = {
      file: urlFile,
      progress: 0,
      status: "uploading",
    };
    setUploads((prev) => [...prev, newUpload]);

    try {
      await onUpload([urlFile]);
      setUploads((prev) =>
        prev.map((u) =>
          u.file.name === "url" ? { ...u, status: "complete", progress: 100 } : u
        )
      );
      setUrlInput("");
    } catch {
      setUploads((prev) =>
        prev.map((u) =>
          u.file.name === "url"
            ? { ...u, status: "error", error: "Failed to process URL" }
            : u
        )
      );
    }
  };

  const removeUpload = (index: number) => {
    setUploads((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-6">
      {/* Drop Zone */}
      <Card
        className={cn(
          "border-2 border-dashed transition-all duration-200",
          isDragging
            ? "border-violet-500 bg-violet-50 dark:bg-violet-900/20"
            : "border-gray-300 dark:border-gray-700"
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center justify-center py-12">
          <div
            className={cn(
              "flex h-16 w-16 items-center justify-center rounded-2xl mb-4 transition-colors",
              isDragging
                ? "bg-violet-100 text-violet-600 dark:bg-violet-900/50 dark:text-violet-400"
                : "bg-gray-100 text-gray-400 dark:bg-gray-800 dark:text-gray-500"
            )}
          >
            <Upload className="h-8 w-8" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
            {isDragging ? "Drop your files here" : "Drag & drop files here"}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            or click to browse from your computer
          </p>
          <div className="flex items-center gap-2 flex-wrap justify-center">
            {[
              { icon: FileText, label: "Documents" },
              { icon: Image, label: "Images" },
              { icon: Mic, label: "Audio" },
              { icon: Video, label: "Video" },
              { icon: Link, label: "Links" },
            ].map(({ icon: Icon, label }) => (
              <Badge key={label} variant="secondary" className="gap-1">
                <Icon className="h-3 w-3" />
                {label}
              </Badge>
            ))}
          </div>
          <input
            type="file"
            multiple
            className="hidden"
            id="file-upload"
            accept={Object.keys(ACCEPTED_FILE_TYPES).join(",")}
            onChange={handleFileSelect}
          />
          <Button asChild className="mt-6">
            <label htmlFor="file-upload" className="cursor-pointer">
              <Upload className="h-4 w-4 mr-2" />
              Choose Files
            </label>
          </Button>
        </div>
      </Card>

      {/* URL Input */}
      <Card>
        <div className="flex items-center gap-3">
          <Link className="h-5 w-5 text-gray-400" />
          <Input
            placeholder="Paste a URL to save..."
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleUrlSubmit()}
            className="flex-1"
          />
          <Button onClick={handleUrlSubmit} disabled={!urlInput.trim()}>
            Save Link
          </Button>
        </div>
      </Card>

      {/* Upload Progress */}
      {uploads.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Uploads
          </h3>
          {uploads.map((upload, index) => (
            <Card key={index} className="p-4">
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-xl",
                    upload.status === "complete"
                      ? "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
                      : upload.status === "error"
                      ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
                      : "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
                  )}
                >
                  {upload.status === "complete" ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : upload.status === "error" ? (
                    <AlertCircle className="h-5 w-5" />
                  ) : (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">
                    {upload.file.name || "URL"}
                  </p>
                  <p className="text-xs text-gray-500">
                    {upload.status === "complete"
                      ? "Uploaded successfully"
                      : upload.status === "error"
                      ? upload.error
                      : "Uploading..."}
                  </p>
                </div>
                <button
                  onClick={() => removeUpload(index)}
                  className="rounded-lg p-1 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <X className="h-4 w-4 text-gray-400" />
                </button>
              </div>
              {upload.status === "uploading" && (
                <div className="mt-3 h-1.5 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-violet-500 transition-all duration-300"
                    style={{ width: `${upload.progress}%` }}
                  />
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
