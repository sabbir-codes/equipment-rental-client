"use client";

import { CloudOff } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function DashboardError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed bg-card px-6 py-14 text-center">
      <CloudOff className="size-8 text-muted-foreground" aria-hidden />
      <h1 className="heading-card">Something went wrong</h1>
      <p className="max-w-sm text-sm text-muted-foreground">This page couldn&apos;t be loaded. Please try again.</p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
