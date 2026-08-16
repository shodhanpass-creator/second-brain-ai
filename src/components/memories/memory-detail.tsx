"use client";

import { useState } from "react";
import {
  X,
  Pin,
  Star,
  Trash2,
  Copy,
  Download,
  ExternalLink,
  Clock,
  Tag,
  FolderOpen,
  AlertCircle,
} from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate, getCategoryColor, getImportanceColor } from "@/lib/utils";
import type { Memory } from "@/types";

interface MemoryDetailProps {
  memory: Memory | null;
  isOpen: boolean;
  onClose: () => void;
  onPin?: (id: string) => void;
  onFavorite?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export function MemoryDetail({
  memory,
  isOpen,
  onClose,
  onPin,
  onFavorite,
  onDelete,
}: MemoryDetailProps) {
  const [copied, setCopied] = useState(false);

  if (!memory) return null;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(memory.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} className="max-w-2xl">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              {memory.title}
            </h2>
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
          <button
            onClick={onClose}
            className="rounded-lg p-1 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPin?.(memory.id)}
          >
            <Pin
              className={`h-4 w-4 mr-1 ${
                memory.is_pinned ? "fill-violet-500 text-violet-500" : ""
              }`}
            />
            {memory.is_pinned ? "Unpin" : "Pin"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onFavorite?.(memory.id)}
          >
            <Star
              className={`h-4 w-4 mr-1 ${
                memory.is_favorite ? "fill-yellow-500 text-yellow-500" : ""
              }`}
            />
            {memory.is_favorite ? "Unfavorite" : "Favorite"}
          </Button>
          <Button variant="outline" size="sm" onClick={handleCopy}>
            <Copy className="h-4 w-4 mr-1" />
            {copied ? "Copied!" : "Copy"}
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-1" />
            Export
          </Button>
          {memory.metadata && typeof memory.metadata === 'object' && 'url' in memory.metadata && (
            <a
              href={String((memory.metadata as { url: string }).url)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="sm">
                <ExternalLink className="h-4 w-4 mr-1" />
                Open Link
              </Button>
            </a>
          )}
        </div>

        {/* Summary */}
        {memory.summary && (
          <div className="rounded-xl bg-violet-50 p-4 dark:bg-violet-900/20">
            <h4 className="text-sm font-medium text-violet-700 dark:text-violet-400 mb-2">
              AI Summary
            </h4>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              {memory.summary}
            </p>
          </div>
        )}

        {/* Content */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Content
          </h4>
          <div className="rounded-xl bg-gray-50 p-4 dark:bg-gray-800/50">
            <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
              {memory.content}
            </p>
          </div>
        </div>

        {/* Keywords */}
        {memory.keywords.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Keywords
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {memory.keywords.map((keyword) => (
                <Badge key={keyword} variant="secondary">
                  {keyword}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Tags */}
        {memory.tags.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Tags
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {memory.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  <Tag className="h-3 w-3 mr-1" />
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Delete */}
        <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
          <Button
            variant="destructive"
            size="sm"
            onClick={() => {
              onDelete?.(memory.id);
              onClose();
            }}
          >
            <Trash2 className="h-4 w-4 mr-1" />
            Delete Memory
          </Button>
        </div>
      </div>
    </Modal>
  );
}
