"use client";

import { useEffect } from "react";
import Link from "next/link";

import "./globals.css";

/**
 * Last-resort boundary when the root layout itself fails. It replaces the whole document,
 * so it renders its own <html>/<body> and avoids components that depend on the layout.
 */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-background px-4 font-sans text-foreground antialiased">
        <main className="flex max-w-md flex-col items-center gap-4 text-center">
          <p className="eyebrow">EquipRent</p>
          <h1 className="text-3xl font-semibold tracking-tight">Something went wrong</h1>
          <p className="text-muted-foreground">
            The site couldn&apos;t load right now. Please try again in a moment.
          </p>
          {error.digest && <p className="spec-label">Reference: {error.digest}</p>}
          <div className="mt-2 flex gap-3">
            <button
              type="button"
              onClick={reset}
              className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Try again
            </button>
            <Link href="/" className="rounded-lg border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-muted">
              Back to home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
