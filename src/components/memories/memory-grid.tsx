"use client";

import { MemoryCard } from "./memory-card";
import { EmptyState } from "@/components/ui/empty-state";
import { MemoryCardSkeleton } from "@/components/ui/skeleton";
import { Brain } from "lucide-react";
import type { Memory } from "@/types";

interface MemoryGridProps {
  memories: Memory[];
  isLoading?: boolean;
  onPin?: (id: string) => void;
  onFavorite?: (id: string) => void;
  onDelete?: (id: string) => void;
  onClick?: (memory: Memory) => void;
}

export function MemoryGrid({
  memories,
  isLoading,
  onPin,
  onFavorite,
  onDelete,
  onClick,
}: MemoryGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <MemoryCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (memories.length === 0) {
    return (
      <EmptyState
        icon={<Brain className="h-8 w-8" />}
        title="No memories yet"
        description="Start saving notes, images, links, and more. Your AI-powered second brain will organize everything automatically."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {memories.map((memory) => (
        <MemoryCard
          key={memory.id}
          memory={memory}
          onPin={onPin}
          onFavorite={onFavorite}
          onDelete={onDelete}
          onClick={onClick}
        />
      ))}
    </div>
  );
}
