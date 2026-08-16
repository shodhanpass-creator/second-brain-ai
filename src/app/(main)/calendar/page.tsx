"use client";

import { useState, useMemo } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MemoryDetail } from "@/components/memories/memory-detail";
import { useMemories } from "@/hooks";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  addMonths,
  subMonths,
  isSameMonth,
  isSameDay,
} from "date-fns";
import type { Memory } from "@/types";

export default function CalendarPage() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const { memories } = useMemories();

  const calendarDays = useMemo(() => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const days: Date[] = [];
    let day = startDate;
    while (day <= endDate) {
      days.push(day);
      day = addDays(day, 1);
    }
    return days;
  }, [currentMonth]);

  const getMemoriesForDate = (date: Date) => {
    return memories.filter((m) => isSameDay(new Date(m.created_at), date));
  };

  const selectedDateMemories = selectedDate
    ? getMemoriesForDate(selectedDate)
    : [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Calendar
        </h2>
        <p className="text-gray-500 dark:text-gray-400">
          View your memories by date
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <CardTitle>
                {format(currentMonth, "MMMM yyyy")}
              </CardTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {/* Week Days */}
            <div className="grid grid-cols-7 mb-2">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <div
                  key={day}
                  className="text-center text-sm font-medium text-gray-500 dark:text-gray-400 py-2"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map((day, idx) => {
                const dayMemories = getMemoriesForDate(day);
                const isCurrentMonth = isSameMonth(day, currentMonth);
                const isToday = isSameDay(day, new Date());
                const isSelected = selectedDate && isSameDay(day, selectedDate);

                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedDate(day)}
                    className={`
                      relative p-2 rounded-xl text-sm transition-all
                      ${!isCurrentMonth ? "text-gray-300 dark:text-gray-700" : ""}
                      ${isToday ? "bg-violet-100 dark:bg-violet-900/30 font-bold" : ""}
                      ${isSelected ? "bg-violet-500 text-white" : ""}
                      ${isCurrentMonth && !isToday && !isSelected ? "hover:bg-gray-100 dark:hover:bg-gray-800" : ""}
                    `}
                  >
                    <span className={isSelected ? "text-white" : ""}>
                      {format(day, "d")}
                    </span>
                    {dayMemories.length > 0 && (
                      <div className="flex justify-center gap-0.5 mt-1">
                        {dayMemories.slice(0, 3).map((_, i) => (
                          <div
                            key={i}
                            className={`h-1 w-1 rounded-full ${
                              isSelected ? "bg-white" : "bg-violet-500"
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Selected Date Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarIcon className="h-5 w-5" />
              {selectedDate
                ? format(selectedDate, "MMM d, yyyy")
                : "Select a date"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedDateMemories.length === 0 ? (
              <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-8">
                {selectedDate
                  ? "No memories on this date"
                  : "Click a date to see memories"}
              </p>
            ) : (
              <div className="space-y-3">
                {selectedDateMemories.map((memory) => (
                  <div
                    key={memory.id}
                    className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    onClick={() => setSelectedMemory(memory)}
                  >
                    <h4 className="font-medium text-sm">{memory.title}</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                      {memory.summary}
                    </p>
                    <Badge variant="secondary" className="mt-2 text-xs">
                      {memory.category}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <MemoryDetail
        memory={selectedMemory}
        isOpen={!!selectedMemory}
        onClose={() => setSelectedMemory(null)}
      />
    </div>
  );
}
