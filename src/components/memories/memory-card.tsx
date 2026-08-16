"use client";

import { useState } from "react";
import {
  FileText,
  Image,
  Mic,
  Video,
  Link,
  File,
  Camera,
  Code,
  Receipt,
  Contact,
  Pin,
  Star,
  MoreHorizontal,
  Trash2,
  Edit,
  ExternalLink,
  Clock,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate, truncate, getCategoryColor } from "@/lib/utils";
import type { Memory, MemoryType } from "@/types";

interface MemoryCardProps {
  memory: Memory;
  onPin?: (id: string) => void;
  onFavorite?: (id: string) => void;
  onDelete?: (id: string) => void;
  onClick?: (memory: Memory) => void;
}

const TYPE_ICONS: Record<MemoryType, React.ReactNode> = {
  note: <FileText className="h-5 w-5" />,
  image: <Image className="h-5 w-5" />,
  audio: <Mic className="h-5 w-5" />,
  pdf: <FileText className="h-5 w-5" />,
  video: <Video className="h-5 w-5" />,
  link: <Link className="h-5 w-5" />,
  document: <File className="h-5 w-5" />,
  screenshot: <Camera className="h-5 w-5" />,
  code: <Code className="h-5 w-5" />,
  receipt: <Receipt className="h-5 w-5" />,
  business_card: <Contact className="h-5 w-5" />,
};

const TYPE_COLORS: Record<MemoryType, string> = {
  note: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
  image: "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400",
  audio: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
  pdf: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400",
  video: "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
  link: "bg-cyan-100 text-cyan-600 dark:bg-cyan-900/30 dark:text-cyan-400",
  document: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
  screenshot: "bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400",
  code: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
  receipt: "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400",
  business_card: "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400",
};

export function MemoryCard({
  memory,
  onPin,
  onFavorite,
  onDelete,
  onClick,
}: MemoryCardProps) {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <Card
      hover
      className="group relative"
      onClick={() => onClick?.(memory)}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl ${TYPE_COLORS[memory.type]}`}
          >
            {TYPE_ICONS[memory.type]}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 line-clamp-1">
              {memory.title}
            </h3>
            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
              <Clock className="h-3 w-3" />
              {formatDate(memory.created_at)}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={(e) => {
              e.stopPropagation();
              onPin?.(memory.id);
            }}
          >
            <Pin
              className={`h-4 w-4 ${
                memory.is_pinned
                  ? "fill-violet-500 text-violet-500"
                  : "text-gray-400"
              }`}
            />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={(e) => {
              e.stopPropagation();
              onFavorite?.(memory.id);
            }}
          >
            <Star
              className={`h-4 w-4 ${
                memory.is_favorite
                  ? "fill-yellow-500 text-yellow-500"
                  : "text-gray-400"
              }`}
            />
          </Button>
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={(e) => {
                e.stopPropagation();
                setShowMenu(!showMenu);
              }}
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
            {showMenu && (
              <div className="absolute right-0 top-full mt-1 w-40 rounded-xl border border-gray-200 bg-white py-1 shadow-lg dark:border-gray-700 dark:bg-gray-900 z-10">
                <button className="flex w-full items-center gap-2 px-3 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800">
                  <Edit className="h-4 w-4" /> Edit
                </button>
                <button className="flex w-full items-center gap-2 px-3 py-2 text-sm hover:bg-gray-50 dark:hover:bg-gray-800">
                  <ExternalLink className="h-4 w-4" /> Open
                </button>
                <button
                  className="flex w-full items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete?.(memory.id);
                    setShowMenu(false);
                  }}
                >
                  <Trash2 className="h-4 w-4" /> Delete
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
        {memory.summary || truncate(memory.content, 150)}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        <Badge variant="secondary" className={getCategoryColor(memory.category)}>
          {memory.category}
        </Badge>
        {memory.tags.slice(0, 3).map((tag) => (
          <Badge key={tag} variant="outline">
            {tag}
          </Badge>
        ))}
        {memory.tags.length > 3 && (
          <Badge variant="secondary">+{memory.tags.length - 3}</Badge>
        )}
      </div>

      {/* Importance Indicator */}
      {memory.importance === "critical" && (
        <div className="absolute top-0 right-0">
          <div className="h-3 w-3 rounded-full bg-red-500 animate-pulse" />
        </div>
      )}
    </Card>
  );
}
