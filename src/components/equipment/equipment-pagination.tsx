import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { toQueryString, type EquipmentQuery } from "@/lib/equipment-query";
import type { PaginationMeta } from "@/types/equipment";

function pageHref(query: EquipmentQuery, page: number) {
  const qs = toQueryString({ ...query, page });
  return qs ? `/equipment?${qs}` : "/equipment";
}

/** Compact page list: 1 … 4 5 6 … 12 */
function pageList(current: number, total: number): (number | "gap")[] {
  const pages = new Set([1, total, current - 1, current, current + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  return sorted.flatMap((p, i) => (i > 0 && p - (sorted[i - 1] ?? p) > 1 ? ["gap" as const, p] : [p]));
}

export function EquipmentPagination({ query, meta }: { query: EquipmentQuery; meta: PaginationMeta }) {
  if (meta.totalPages <= 1) return null;
  const { page, totalPages } = meta;

  return (
    <nav className="flex items-center justify-center gap-1" aria-label="Pagination">
      <Button variant="outline" size="icon-sm" asChild={page > 1} disabled={page <= 1} aria-label="Previous page">
        {page > 1 ? (
          <Link href={pageHref(query, page - 1)} scroll={false}>
            <ChevronLeft />
          </Link>
        ) : (
          <ChevronLeft />
        )}
      </Button>

      {pageList(page, totalPages).map((p, i) =>
        p === "gap" ? (
          <span key={`gap-${i}`} className="px-2 text-muted-foreground">
            …
          </span>
        ) : (
          <Button
            key={p}
            variant={p === page ? "default" : "ghost"}
            size="icon-sm"
            className="font-mono"
            asChild
          >
            <Link href={pageHref(query, p)} scroll={false} aria-current={p === page ? "page" : undefined}>
              {p}
            </Link>
          </Button>
        ),
      )}

      <Button
        variant="outline"
        size="icon-sm"
        asChild={page < totalPages}
        disabled={page >= totalPages}
        aria-label="Next page"
      >
        {page < totalPages ? (
          <Link href={pageHref(query, page + 1)} scroll={false}>
            <ChevronRight />
          </Link>
        ) : (
          <ChevronRight />
        )}
      </Button>
    </nav>
  );
}
