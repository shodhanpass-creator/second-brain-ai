"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Pin,
  Star,
  Copy,
  Download,
  Trash2,
  Clock,
  Tag,
  FolderOpen,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDate, getCategoryColor, getImportanceColor } from "@/lib/utils";
import { getMemory, deleteMemory, togglePin, toggleFavorite } from "@/services/memory";
import type { Memory } from "@/types";

export default function MemoryDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [memory, setMemory] = useState<Memory | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchMemory = async () => {
      try {
        const data = await getMemory(params.id as string);
        setMemory(data);
      } catch (error) {
        console.error("Failed to fetch memory:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMemory();
  }, [params.id]);

  const handleCopy = async () => {
    if (!memory) return;
    await navigator.clipboard.writeText(memory.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDelete = async () => {
    if (!memory) return;
    await deleteMemory(memory.id);
    router.push("/feed");
  };

  const handlePin = async () => {
    if (!memory) return;
    await togglePin(memory.id);
    setMemory({ ...memory, is_pinned: !memory.is_pinned });
  };

  const handleFavorite = async () => {
    if (!memory) return;
    await toggleFavorite(memory.id);
    setMemory({ ...memory, is_favorite: !memory.is_favorite });
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64" />
        <Skeleton className="h-32" />
      </div>
    );
  }

  if (!memory) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
          Memory not found
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mb-4">
          The memory you&apos;re looking for doesn&apos;t exist.
        </p>
        <Button onClick={() => router.push("/feed")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Feed
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {memory.title}
          </h1>
          <div className="flex items-center gap-3 mt-2 text-sm text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {formatDate(memory.created_at)}
            </div>
            <div className="flex items-center gap-1">
              <FolderOpen className="h-4 w-4" />
              {memory.category}
            </div>
            <div className="flex items-center gap-1">
              <AlertCircle className="h-4 w-4" />
              <span className={getImportanceColor(memory.importance)}>
                {memory.importance}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <Button variant="outline" onClick={handlePin}>
          <Pin
            className={`h-4 w-4 mr-1 ${
              memory.is_pinned ? "fill-violet-500 text-violet-500" : ""
            }`}
          />
          {memory.is_pinned ? "Unpin" : "Pin"}
        </Button>
        <Button variant="outline" onClick={handleFavorite}>
          <Star
            className={`h-4 w-4 mr-1 ${
              memory.is_favorite ? "fill-yellow-500 text-yellow-500" : ""
            }`}
          />
          {memory.is_favorite ? "Unfavorite" : "Favorite"}
        </Button>
        <Button variant="outline" onClick={handleCopy}>
          <Copy className="h-4 w-4 mr-1" />
          {copied ? "Copied!" : "Copy"}
        </Button>
        <Button variant="outline">
          <Download className="h-4 w-4 mr-1" />
          Export
        </Button>
        {memory.metadata && typeof memory.metadata === 'object' && 'url' in memory.metadata && (
          <a
            href={String((memory.metadata as { url: string }).url)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline">
              <ExternalLink className="h-4 w-4 mr-1" />
              Open Link
            </Button>
          </a>
        )}
      </div>

      {/* Summary */}
      {memory.summary && (
        <Card className="p-6 bg-violet-50 dark:bg-violet-900/20 border-violet-200 dark:border-violet-800">
          <h3 className="text-sm font-medium text-violet-700 dark:text-violet-400 mb-2">
            AI Summary
          </h3>
          <p className="text-gray-700 dark:text-gray-300">{memory.summary}</p>
        </Card>
      )}

      {/* Content */}
      <Card className="p-6">
        <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          Content
        </h3>
        <div className="prose prose-sm dark:prose-invert max-w-none">
          <p className="whitespace-pre-wrap text-gray-600 dark:text-gray-400">
            {memory.content}
          </p>
        </div>
      </Card>

      {/* Keywords */}
      {memory.keywords.length > 0 && (
        <Card className="p-6">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Keywords
          </h3>
          <div className="flex flex-wrap gap-2">
            {memory.keywords.map((keyword) => (
              <Badge key={keyword} variant="secondary">
                {keyword}
              </Badge>
            ))}
          </div>
        </Card>
      )}

      {/* Tags */}
      {memory.tags.length > 0 && (
        <Card className="p-6">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Tags
          </h3>
          <div className="flex flex-wrap gap-2">
            {memory.tags.map((tag) => (
              <Badge key={tag} variant="outline">
                <Tag className="h-3 w-3 mr-1" />
                {tag}
              </Badge>
            ))}
          </div>
        </Card>
      )}

      {/* Delete */}
      <div className="pt-6 border-t border-gray-200 dark:border-gray-800">
        <Button variant="destructive" onClick={handleDelete}>
          <Trash2 className="h-4 w-4 mr-1" />
          Delete Memory
        </Button>
      </div>
    </div>
  );
}
