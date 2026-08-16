"use client";

import { useState, useMemo } from "react";
import {
  FolderOpen,
  Plus,
  MoreHorizontal,
  Edit,
  Trash2,
  ChevronRight,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { MemoryGrid } from "@/components/memories/memory-grid";
import { MemoryDetail } from "@/components/memories/memory-detail";
import { useMemories } from "@/hooks";
import { getCollections } from "@/services/memory";
import { COLLECTIONS } from "@/lib/constants";
import type { Memory, Collection, CollectionType } from "@/types";

export default function CollectionsPage() {
  const [selectedCategory, setSelectedCategory] = useState<CollectionType | null>(null);
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const { memories, isLoading } = useMemories(
    selectedCategory
      ? { category: [selectedCategory] }
      : undefined
  );

  const collections = useMemo(() => {
    return COLLECTIONS.map((col) => {
      const count = memories.filter((m) => m.category === col.value).length;
      return { ...col, count };
    });
  }, [memories]);

  const selectedCollection = selectedCategory
    ? COLLECTIONS.find((c) => c.value === selectedCategory)
    : null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Collections
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Your memories organized by topic
          </p>
        </div>
      </div>

      {selectedCategory ? (
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              onClick={() => setSelectedCategory(null)}
            >
              ← Back to Collections
            </Button>
            <h3 className="text-lg font-semibold capitalize">
              {selectedCollection?.label}
            </h3>
            <Badge variant="secondary">{memories.length} items</Badge>
          </div>
          <MemoryGrid
            memories={memories}
            isLoading={isLoading}
            onClick={setSelectedMemory}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {collections.map((collection) => {
            const Icon = collection.icon;
            return (
              <Card
                key={collection.value}
                hover
                onClick={() => setSelectedCategory(collection.value)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl ${collection.color} text-white`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{collection.label}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {collection.count} items
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="h-5 w-5 text-gray-400" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <MemoryDetail
        memory={selectedMemory}
        isOpen={!!selectedMemory}
        onClose={() => setSelectedMemory(null)}
      />
    </div>
  );
}
