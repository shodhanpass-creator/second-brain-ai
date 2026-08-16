import {
  Brain,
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
  Home,
  Search,
  FolderOpen,
  Clock,
  Calendar,
  Upload,
  MessageSquare,
  Settings,
  Shield,
  Zap,
  Star,
  BookOpen,
  GraduationCap,
  DollarSign,
  Heart,
  Plane,
  Briefcase,
  User,
  Utensils,
  Lightbulb,
  HelpCircle,
} from "lucide-react";

export const MEMORY_TYPES = [
  { value: "note", label: "Note", icon: FileText },
  { value: "image", label: "Image", icon: Image },
  { value: "audio", label: "Audio", icon: Mic },
  { value: "pdf", label: "PDF", icon: FileText },
  { value: "video", label: "Video", icon: Video },
  { value: "link", label: "Link", icon: Link },
  { value: "document", label: "Document", icon: File },
  { value: "screenshot", label: "Screenshot", icon: Camera },
  { value: "code", label: "Code", icon: Code },
  { value: "receipt", label: "Receipt", icon: Receipt },
  { value: "business_card", label: "Business Card", icon: Contact },
] as const;

export const COLLECTIONS = [
  { value: "college", label: "College", icon: GraduationCap, color: "bg-blue-500" },
  { value: "programming", label: "Programming", icon: Code, color: "bg-green-500" },
  { value: "finance", label: "Finance", icon: DollarSign, color: "bg-yellow-500" },
  { value: "health", label: "Health", icon: Heart, color: "bg-red-500" },
  { value: "travel", label: "Travel", icon: Plane, color: "bg-purple-500" },
  { value: "work", label: "Work", icon: Briefcase, color: "bg-indigo-500" },
  { value: "personal", label: "Personal", icon: User, color: "bg-pink-500" },
  { value: "recipes", label: "Recipes", icon: Utensils, color: "bg-orange-500" },
  { value: "ideas", label: "Ideas", icon: Lightbulb, color: "bg-cyan-500" },
  { value: "other", label: "Other", icon: HelpCircle, color: "bg-gray-500" },
] as const;

export const IMPORTANCE_LEVELS = [
  { value: "low", label: "Low", color: "text-gray-500 bg-gray-100" },
  { value: "medium", label: "Medium", color: "text-yellow-600 bg-yellow-100" },
  { value: "high", label: "High", color: "text-orange-600 bg-orange-100" },
  { value: "critical", label: "Critical", color: "text-red-600 bg-red-100" },
] as const;

export const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/feed", label: "Memory Feed", icon: Brain },
  { href: "/search", label: "Search", icon: Search },
  { href: "/collections", label: "Collections", icon: FolderOpen },
  { href: "/timeline", label: "Timeline", icon: Clock },
  { href: "/calendar", label: "Calendar", icon: Calendar },
  { href: "/upload", label: "Upload", icon: Upload },
  { href: "/voice", label: "Voice Notes", icon: Mic },
  { href: "/chat", label: "AI Chat", icon: MessageSquare },
  { href: "/settings", label: "Settings", icon: Settings },
] as const;

export const FEATURES = [
  {
    title: "AI Memory",
    description: "AI automatically categorizes, tags, and summarizes your content",
    icon: Brain,
  },
  {
    title: "Universal Search",
    description: "Find anything using natural language across all your content",
    icon: Search,
  },
  {
    title: "Smart Collections",
    description: "AI automatically groups your memories by topic",
    icon: FolderOpen,
  },
  {
    title: "Voice Notes",
    description: "Record, transcribe, and summarize voice notes with AI",
    icon: Mic,
  },
  {
    title: "PDF Intelligence",
    description: "Upload PDFs and ask questions about their content",
    icon: FileText,
  },
  {
    title: "Screenshot Intelligence",
    description: "AI extracts text and understands screenshots",
    icon: Camera,
  },
] as const;

export const FREE_PLAN_LIMIT = 100;
export const PREMIUM_PLAN_LIMIT = -1; // unlimited

export const ACCEPTED_FILE_TYPES = {
  "image/*": [".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg"],
  "audio/*": [".mp3", ".wav", ".ogg", ".m4a", ".webm"],
  "video/*": [".mp4", ".webm", ".ogg", ".mov"],
  "application/pdf": [".pdf"],
  "text/plain": [".txt"],
  "text/markdown": [".md"],
  "application/json": [".json"],
  "text/html": [".html", ".htm"],
  "text/css": [".css"],
  "text/javascript": [".js", ".ts", ".jsx", ".tsx"],
  "application/zip": [".zip"],
} as const;
