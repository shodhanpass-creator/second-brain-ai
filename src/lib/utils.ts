import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatBytes(bytes: number, decimals = 2): string {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
}

export function formatDate(date: string): string {
  const d = new Date(date);
  const now = new Date();
  const diff = now.getTime() - d.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
  if (days < 365) return `${Math.floor(days / 30)} months ago`;
  return `${Math.floor(days / 365)} years ago`;
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + "...";
}

export function generateId(): string {
  return crypto.randomUUID();
}

export function getMemoryTypeIcon(type: string): string {
  const icons: Record<string, string> = {
    note: "FileText",
    image: "Image",
    audio: "Mic",
    pdf: "FileText",
    video: "Video",
    link: "Link",
    document: "File",
    screenshot: "Camera",
    code: "Code",
    receipt: "Receipt",
    business_card: "Contact",
  };
  return icons[type] || "File";
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    college: "bg-blue-500",
    programming: "bg-green-500",
    finance: "bg-yellow-500",
    health: "bg-red-500",
    travel: "bg-purple-500",
    work: "bg-indigo-500",
    personal: "bg-pink-500",
    recipes: "bg-orange-500",
    ideas: "bg-cyan-500",
    other: "bg-gray-500",
  };
  return colors[category] || "bg-gray-500";
}

export function getImportanceColor(importance: string): string {
  const colors: Record<string, string> = {
    low: "text-gray-500",
    medium: "text-yellow-500",
    high: "text-orange-500",
    critical: "text-red-500",
  };
  return colors[importance] || "text-gray-500";
}
