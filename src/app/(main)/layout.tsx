"use client";

import { MainLayout } from "@/components/layout/main-layout";
import { useKeyboardShortcuts } from "@/hooks";

export default function MainGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useKeyboardShortcuts();

  return <MainLayout>{children}</MainLayout>;
}
