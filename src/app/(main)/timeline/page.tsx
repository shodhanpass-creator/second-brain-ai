"use client";

import { useState, useMemo } from "react";
import { Clock, Calendar as CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MemoryDetail } from "@/components/memories/memory-detail";
import { useMemories } from "@/hooks";
import { formatDate, getCategoryColor } from "@/lib/utils";
import { format, subDays, subWeeks, subMonths, isSameDay, isSameWeek, isSameMonth } from "date-fns";
import type { Memory } from "@/types";

export default function TimelinePage() {
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const { memories, isLoading } = useMemories();

  const timeline = useMemo(() => {
    const now = new Date();
    const today: Memory[] = [];
    const yesterday: Memory[] = [];
    const thisWeek: Memory[] = [];
    const thisMonth: Memory[] = [];
    const older: Memory[] = [];

    memories.forEach((memory) => {
      const date = new Date(memory.created_at);
      if (isSameDay(date, now)) {
        today.push(memory);
      } else if (isSameDay(date, subDays(now, 1))) {
        yesterday.push(memory);
      } else if (isSameWeek(date, now)) {
        thisWeek.push(memory);
      } else if (isSameMonth(date, now)) {
        thisMonth.push(memory);
      } else {
        older.push(memory);
      }
    });

    return [
      { label: "Today", date: format(now, "MMM d, yyyy"), memories: today },
      { label: "Yesterday", date: format(subDays(now, 1), "MMM d, yyyy"), memories: yesterday },
      { label: "This Week", date: "Past 7 days", memories: thisWeek },
      { label: "This Month", date: format(now, "MMMM yyyy"), memories: thisMonth },
      { label: "Older", date: "Before this month", memories: older },
    ].filter((section) => section.memories.length > 0);
  }, [memories]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Timeline
        </h2>
        <p className="text-gray-500 dark:text-gray-400">
          Scroll through your memories over time
        </p>
      </div>

      {/* Timeline */}
      {isLoading ? (
        <div className="space-y-8">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="h-6 w-32 bg-gray-200 dark:bg-gray-800 rounded mb-4" />
              <div className="space-y-3">
                {Array.from({ length: 2 }).map((_, j) => (
                  <div key={j} className="h-24 bg-gray-200 dark:bg-gray-800 rounded-xl" />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : timeline.length === 0 ? (
        <div className="text-center py-12">
          <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
            No memories yet
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            Start adding memories to see your timeline
          </p>
        </div>
      ) : (
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-800" />

          <div className="space-y-8">
            {timeline.map((section) => (
              <div key={section.label} className="relative">
                {/* Timeline Dot */}
                <div className="absolute left-8 -translate-x-1/2 w-4 h-4 rounded-full bg-violet-500 border-4 border-white dark:border-gray-950 z-10" />

                {/* Section Header */}
                <div className="pl-16 mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    {section.label}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {section.date}
                  </p>
                </div>

                {/* Memories */}
                <div className="pl-16 space-y-3">
                  {section.memories.map((memory) => (
                    <Card
                      key={memory.id}
                      hover
                      className="ml-4"
                      onClick={() => setSelectedMemory(memory)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-4">
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900 dark:text-gray-100">
                              {memory.title}
                            </h4>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                              {memory.summary}
                            </p>
                            <div className="flex items-center gap-2 mt-2">
                              <Badge variant="secondary" className={getCategoryColor(memory.category)}>
                                {memory.category}
                              </Badge>
                              <span className="text-xs text-gray-400">
                                {format(new Date(memory.created_at), "h:mm a")}
                              </span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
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
