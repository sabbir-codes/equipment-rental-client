"use client";

import Link from "next/link";
import { CloudOff } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function EquipmentDetailsError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="container-page section-y">
      <div className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-xl border border-dashed bg-card px-6 py-16 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary">
          <CloudOff className="size-6" aria-hidden />
        </span>
        <h1 className="heading-card">Couldn&apos;t load this equipment</h1>
        <p className="text-sm text-muted-foreground">The equipment service isn&apos;t responding. Please try again.</p>
        <div className="mt-2 flex gap-2">
          <Button onClick={reset}>Try again</Button>
          <Button variant="outline" asChild>
            <Link href="/equipment">Back to all equipment</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
