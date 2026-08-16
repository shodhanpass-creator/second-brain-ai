"use client";

import { useState } from "react";
import {
  Search,
  Filter,
  X,
  Calendar,
  Tag,
  FolderOpen,
  Star,
  Pin,
  AlertCircle,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { MemoryGrid } from "@/components/memories/memory-grid";
import { MemoryDetail } from "@/components/memories/memory-detail";
import { useSearch, useDebounce } from "@/hooks";
import { MEMORY_TYPES, COLLECTIONS, IMPORTANCE_LEVELS } from "@/lib/constants";
import type { Memory, SearchFilters, MemoryType, CollectionType, ImportanceLevel } from "@/types";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedTypes, setSelectedTypes] = useState<MemoryType[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<CollectionType[]>([]);
  const [selectedImportance, setSelectedImportance] = useState<ImportanceLevel[]>([]);
  const [showPinned, setShowPinned] = useState(false);
  const [showFavorite, setShowFavorite] = useState(false);
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);

  const debouncedQuery = useDebounce(query, 300);
  const { results, isLoading } = useSearch();

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery);
  };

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

  const toggleImportance = (importance: ImportanceLevel) => {
    setSelectedImportance((prev) =>
      prev.includes(importance)
        ? prev.filter((i) => i !== importance)
        : [...prev, importance]
    );
  };

  const clearFilters = () => {
    setSelectedTypes([]);
    setSelectedCategories([]);
    setSelectedImportance([]);
    setShowPinned(false);
    setShowFavorite(false);
  };

  const hasActiveFilters =
    selectedTypes.length > 0 ||
    selectedCategories.length > 0 ||
    selectedImportance.length > 0 ||
    showPinned ||
    showFavorite;

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="flex gap-3">
        <div className="flex-1 relative">
          <Input
            placeholder="Search your memories naturally..."
            icon={<Search className="h-4 w-4" />}
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            className="h-12 text-lg"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <X className="h-4 w-4 text-gray-400 hover:text-gray-600" />
            </button>
          )}
        </div>
        <Button
          variant={showFilters ? "default" : "outline"}
          onClick={() => setShowFilters(!showFilters)}
          className="gap-2"
        >
          <Filter className="h-4 w-4" />
          Filters
          {hasActiveFilters && (
            <Badge className="ml-1 h-5 w-5 p-0 flex items-center justify-center">
              {selectedTypes.length +
                selectedCategories.length +
                selectedImportance.length +
                (showPinned ? 1 : 0) +
                (showFavorite ? 1 : 0)}
            </Badge>
          )}
        </Button>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Filters</h3>
            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                Clear all
              </Button>
            )}
          </div>

          {/* Type Filter */}
          <div>
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
              <Tag className="h-4 w-4" />
              Type
            </h4>
            <div className="flex flex-wrap gap-2">
              {MEMORY_TYPES.map((type) => (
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
          </div>

          {/* Category Filter */}
          <div>
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
              <FolderOpen className="h-4 w-4" />
              Category
            </h4>
            <div className="flex flex-wrap gap-2">
              {COLLECTIONS.map((collection) => (
                <Badge
                  key={collection.value}
                  variant={
                    selectedCategories.includes(collection.value)
                      ? "default"
                      : "outline"
                  }
                  className="cursor-pointer"
                  onClick={() => toggleCategory(collection.value)}
                >
                  {collection.label}
                </Badge>
              ))}
            </div>
          </div>

          {/* Importance Filter */}
          <div>
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
              <AlertCircle className="h-4 w-4" />
              Importance
            </h4>
            <div className="flex flex-wrap gap-2">
              {IMPORTANCE_LEVELS.map((level) => (
                <Badge
                  key={level.value}
                  variant={
                    selectedImportance.includes(level.value) ? "default" : "outline"
                  }
                  className="cursor-pointer"
                  onClick={() => toggleImportance(level.value)}
                >
                  {level.label}
                </Badge>
              ))}
            </div>
          </div>

          {/* Special Filters */}
          <div className="flex gap-2">
            <Badge
              variant={showPinned ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => setShowPinned(!showPinned)}
            >
              <Pin className="h-3 w-3 mr-1" />
              Pinned
            </Badge>
            <Badge
              variant={showFavorite ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => setShowFavorite(!showFavorite)}
            >
              <Star className="h-3 w-3 mr-1" />
              Favorites
            </Badge>
          </div>
        </Card>
      )}

      {/* Search Results */}
      <div>
        {query && (
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            {isLoading
              ? "Searching..."
              : `${results.length} results for "${query}"`}
          </p>
        )}
        <MemoryGrid
          memories={results.map((r) => r.memory)}
          isLoading={isLoading}
          onClick={setSelectedMemory}
        />
      </div>

      {/* Memory Detail Modal */}
      <MemoryDetail
        memory={selectedMemory}
        isOpen={!!selectedMemory}
        onClose={() => setSelectedMemory(null)}
      />
    </div>
  );
}
