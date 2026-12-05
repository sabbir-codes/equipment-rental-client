"use client";

import { useEffect, useEffectEvent, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Loader2, Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const ALL = "all";

export interface FilterSelect {
  param: string;
  label: string;
  options: readonly { value: string; label: string }[];
}

/** Search box + dropdown filters that write to the URL (the server does the filtering). */
export function ListFilters({ searchPlaceholder, selects = [] }: { searchPlaceholder?: string; selects?: FilterSelect[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [search, setSearch] = useState(params.get("search") ?? "");

  function update(changes: Record<string, string | undefined>) {
    const next = new URLSearchParams(params);
    for (const [k, v] of Object.entries(changes)) {
      if (v) next.set(k, v);
      else next.delete(k);
    }
    next.delete("page");
    startTransition(() => router.replace(`${pathname}?${next}`, { scroll: false }));
  }

  const applySearch = useEffectEvent(() => {
    if (search.trim() !== (params.get("search") ?? "")) update({ search: search.trim() || undefined });
  });
  useEffect(() => {
    if (!searchPlaceholder) return;
    const t = setTimeout(applySearch, 400);
    return () => clearTimeout(t);
  }, [search, searchPlaceholder]);

  return (
    <div className="mb-4 flex flex-col gap-3 sm:flex-row">
      {searchPlaceholder && (
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="bg-card pr-9 pl-9"
          />
          {isPending && <Loader2 className="absolute top-1/2 right-3 size-4 -translate-y-1/2 animate-spin text-muted-foreground" />}
        </div>
      )}
      {selects.map((s) => (
        <Select key={s.param} value={params.get(s.param) ?? ALL} onValueChange={(v) => update({ [s.param]: v === ALL ? undefined : v })}>
          <SelectTrigger className="w-full sm:w-48" aria-label={s.label}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>All {s.label.toLowerCase()}</SelectItem>
            {s.options.map((o) => (
              <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      ))}
    </div>
  );
}
