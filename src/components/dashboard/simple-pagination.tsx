import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function SimplePagination({ basePath, page, totalPages }: { basePath: string; page: number; totalPages: number }) {
  if (totalPages <= 1) return null;
  const href = (p: number) => `${basePath}?page=${p}`;
  return (
    <nav className="flex items-center justify-between gap-2" aria-label="Pagination">
      <p className="text-sm text-muted-foreground">
        Page <span className="font-mono">{page}</span> of <span className="font-mono">{totalPages}</span>
      </p>
      <div className="flex gap-2">
        <Button variant="outline" size="sm" asChild={page > 1} disabled={page <= 1}>
          {page > 1 ? <Link href={href(page - 1)}><ChevronLeft />Previous</Link> : <span><ChevronLeft />Previous</span>}
        </Button>
        <Button variant="outline" size="sm" asChild={page < totalPages} disabled={page >= totalPages}>
          {page < totalPages ? <Link href={href(page + 1)}>Next<ChevronRight /></Link> : <span>Next<ChevronRight /></span>}
        </Button>
      </div>
    </nav>
  );
}

/** Reads ?page= safely. */
export async function readPage(searchParams: Promise<Record<string, string | string[] | undefined>>) {
  const raw = Number((await searchParams).page);
  return Number.isInteger(raw) && raw > 0 ? raw : 1;
}
