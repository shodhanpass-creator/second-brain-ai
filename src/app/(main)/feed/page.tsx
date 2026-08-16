"use client";

import { useState } from "react";
import { Brain, Filter, SortAsc, Grid, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { MemoryGrid } from "@/components/memories/memory-grid";
import { MemoryDetail } from "@/components/memories/memory-detail";
import { useMemories } from "@/hooks";
import { MEMORY_TYPES, COLLECTIONS } from "@/lib/constants";
import type { Memory, MemoryType, CollectionType } from "@/types";

export default function FeedPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedTypes, setSelectedTypes] = useState<MemoryType[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<CollectionType[]>([]);
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);

  const { memories, isLoading } = useMemories({
    query: "",
    type: selectedTypes.length > 0 ? selectedTypes : undefined,
    category: selectedCategories.length > 0 ? selectedCategories : undefined,
  });

  const toggleType = (type: MemoryType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const toggleCategory = (category: CollectionType) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Memory Feed
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            All your memories in one place
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={viewMode === "grid" ? "default" : "ghost"}
            size="icon"
            onClick={() => setViewMode("grid")}
          >
            <Grid className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "ghost"}
            size="icon"
            onClick={() => setViewMode("list")}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 mr-2">
          <Filter className="h-4 w-4" />
          Type:
        </div>
        {MEMORY_TYPES.slice(0, 6).map((type) => (
          <Badge
            key={type.value}
            variant={selectedTypes.includes(type.value) ? "default" : "outline"}
            className="cursor-pointer"
            onClick={() => toggleType(type.value)}
          >
            {type.label}
          </Badge>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400 mr-2">
          <Filter className="h-4 w-4" />
          Category:
        </div>
        {COLLECTIONS.slice(0, 6).map((collection) => (
          <Badge
            key={collection.value}
            variant={
              selectedCategories.includes(collection.value) ? "default" : "outline"
            }
            className="cursor-pointer"
            onClick={() => toggleCategory(collection.value)}
          >
            {collection.label}
          </Badge>
        ))}
      </div>

      {/* Results */}
      <div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          {memories.length} memories
        </p>
        <MemoryGrid
          memories={memories}
          isLoading={isLoading}
          onClick={setSelectedMemory}
        />
      </div>

      <MemoryDetail
        memory={selectedMemory}
        isOpen={!!selectedMemory}
        onClose={() => setSelectedMemory(null)}
      />
    </div>
  );
}
