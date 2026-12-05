import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function SimplePagination({
  basePath,
  page,
  totalPages,
  query = {},
}: {
  basePath: string;
  page: number;
  totalPages: number;
  /** Other params to keep (filters, search). */
  query?: Record<string, string | undefined>;
}) {
  if (totalPages <= 1) return null;
  const href = (p: number) => {
    const params = new URLSearchParams(Object.entries(query).filter((e): e is [string, string] => !!e[1]));
    params.set("page", String(p));
    return `${basePath}?${params}`;
  };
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

/** First value of a search param, trimmed. */
export const param = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)?.trim() || undefined;
