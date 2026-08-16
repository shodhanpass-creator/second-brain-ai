"use client";

import { useState, useMemo } from "react";
import {
  Brain,
  TrendingUp,
  Clock,
  Star,
  Pin,
  Lightbulb,
  ArrowRight,
  Plus,
  Zap,
  Target,
  BookOpen,
  Sparkles,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MemoryGrid } from "@/components/memories/memory-grid";
import { MemoryDetail } from "@/components/memories/memory-detail";
import { useMemories } from "@/hooks";
import { formatDate } from "@/lib/utils";
import type { Memory } from "@/types";

export default function DashboardPage() {
  const { memories, isLoading } = useMemories();
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);

  const stats = useMemo(() => {
    const pinned = memories.filter((m) => m.is_pinned);
    const favorites = memories.filter((m) => m.is_favorite);
    const thisWeek = memories.filter((m) => {
      const date = new Date(m.created_at);
      const now = new Date();
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      return date >= weekAgo;
    });

    const categories = memories.reduce((acc, m) => {
      acc[m.category] = (acc[m.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const topCategory = Object.entries(categories).sort(
      ([, a], [, b]) => b - a
    )[0];

    return {
      total: memories.length,
      pinned: pinned.length,
      favorites: favorites.length,
      thisWeek: thisWeek.length,
      topCategory: topCategory?.[0] || "none",
      storageUsed: "24.5 MB",
      storageLimit: "5 GB",
    };
  }, [memories]);

  const suggestions = [
    {
      icon: Lightbulb,
      title: "Review forgotten notes",
      description: "You have notes from last month that might need attention",
      action: "Review",
    },
    {
      icon: Target,
      title: "Organize your collection",
      description: "AI found 3 memories that could be better categorized",
      action: "Organize",
    },
    {
      icon: BookOpen,
      title: "Weekly summary ready",
      description: "Your AI-generated weekly summary is available",
      action: "View",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Welcome back
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Here&apos;s what&apos;s in your second brain today
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          New Memory
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-violet-500 to-purple-600 text-white border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-violet-100">Total Memories</p>
                <p className="text-3xl font-bold">{stats.total}</p>
              </div>
              <Brain className="h-10 w-10 text-violet-200" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">This Week</p>
                <p className="text-3xl font-bold">{stats.thisWeek}</p>
              </div>
              <TrendingUp className="h-10 w-10 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Pinned</p>
                <p className="text-3xl font-bold">{stats.pinned}</p>
              </div>
              <Pin className="h-10 w-10 text-violet-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Favorites</p>
                <p className="text-3xl font-bold">{stats.favorites}</p>
              </div>
              <Star className="h-10 w-10 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* AI Suggestions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-violet-500" />
                AI Suggestions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {suggestions.map((suggestion, index) => {
                  const Icon = suggestion.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{suggestion.title}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {suggestion.description}
                        </p>
                      </div>
                      <Button variant="ghost" size="sm">
                        {suggestion.action}
                        <ArrowRight className="h-4 w-4 ml-1" />
                      </Button>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Recent Memories */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Recent Memories</h3>
              <Button variant="ghost" size="sm">
                View all
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </div>
            <MemoryGrid
              memories={memories.slice(0, 6)}
              isLoading={isLoading}
              onClick={setSelectedMemory}
            />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Storage */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Storage</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">
                    {stats.storageUsed} used
                  </span>
                  <span className="text-gray-500 dark:text-gray-400">
                    {stats.storageLimit}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-600"
                    style={{ width: "0.5%" }}
                  />
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  0.5% of storage used
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Top Category */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Top Category</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400">
                  <Zap className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-medium capitalize">{stats.topCategory}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Most used category
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" className="h-auto py-3 flex-col gap-1">
                  <Plus className="h-5 w-5" />
                  <span className="text-xs">New Note</span>
                </Button>
                <Button variant="outline" className="h-auto py-3 flex-col gap-1">
                  <Brain className="h-5 w-5" />
                  <span className="text-xs">AI Chat</span>
                </Button>
                <Button variant="outline" className="h-auto py-3 flex-col gap-1">
                  <Clock className="h-5 w-5" />
                  <span className="text-xs">Timeline</span>
                </Button>
                <Button variant="outline" className="h-auto py-3 flex-col gap-1">
                  <BookOpen className="h-5 w-5" />
                  <span className="text-xs">Collections</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <MemoryDetail
        memory={selectedMemory}
        isOpen={!!selectedMemory}
        onClose={() => setSelectedMemory(null)}
      />
    </div>
  );
}
