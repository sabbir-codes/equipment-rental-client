"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";

/** Re-runs the current route's server components. */
export function RetryButton() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <Button variant="outline" disabled={isPending} onClick={() => startTransition(() => router.refresh())}>
      <RefreshCw className={isPending ? "animate-spin" : undefined} />
      Try again
    </Button>
  );
}
