"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, TriangleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";

/** Error boundary for every public page; the header and footer stay visible. */
export default function MainError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container-page section-y flex flex-col items-center text-center">
      <span className="mb-6 flex size-16 items-center justify-center rounded-2xl bg-secondary text-primary">
        <TriangleAlert className="size-8" aria-hidden />
      </span>
      <p className="eyebrow">Something went wrong</p>
      <h1 className="heading-section mt-3">This page hit a snag</h1>
      <p className="text-lead mt-4 max-w-md">
        We couldn&apos;t load this page right now. Please try again — if it keeps happening, come back in a few minutes.
      </p>
      {error.digest && <p className="spec-label mt-3">Reference: {error.digest}</p>}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button size="lg" onClick={reset}>
          Try again
        </Button>
        <Button size="lg" variant="outline" asChild>
          <Link href="/">
            <ArrowLeft />
            Back to home
          </Link>
        </Button>
      </div>
    </div>
  );
}
