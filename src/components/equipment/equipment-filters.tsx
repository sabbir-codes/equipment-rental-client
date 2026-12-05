"use client";

import { useEffect, useEffectEvent, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, RotateCcw, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { categories } from "@/config/categories";
import {
  availabilityOptions,
  rentalTypeOptions,
  sortOptions,
  toQueryString,
  type EquipmentQuery,
} from "@/lib/equipment-query";

const ALL = "all";
const DEBOUNCE_MS = 400;

const toNumber = (v: string) => (v.trim() === "" ? undefined : Number(v));

/**
 * Filter bar for All Equipment. It only writes the URL query;
 * the server component reads it and the API does the filtering.
 */
export function EquipmentFilters({ initial }: { initial: EquipmentQuery }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [search, setSearch] = useState(initial.search ?? "");
  const [minPrice, setMinPrice] = useState(initial.minPrice?.toString() ?? "");
  const [maxPrice, setMaxPrice] = useState(initial.maxPrice?.toString() ?? "");

  const min = toNumber(minPrice);
  const max = toNumber(maxPrice);
  const priceError =
    min !== undefined && max !== undefined && min > max ? "Min price can't exceed max price" : null;

  function apply(changes: Partial<EquipmentQuery>) {
    const qs = toQueryString({ ...initial, ...changes, page: undefined });
    startTransition(() => router.replace(qs ? `/equipment?${qs}` : "/equipment", { scroll: false }));
  }

  const applyText = useEffectEvent(() => {
    if (priceError) return;
    const changed =
      search.trim() !== (initial.search ?? "") || min !== initial.minPrice || max !== initial.maxPrice;
    if (changed) apply({ search: search.trim() || undefined, minPrice: min, maxPrice: max });
  });

  useEffect(() => {
    const timer = setTimeout(applyText, DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [search, minPrice, maxPrice]);

  const activeCount = [
    initial.search,
    initial.category,
    initial.rentalType,
    initial.availability,
    initial.minPrice,
    initial.maxPrice,
  ].filter((v) => v !== undefined).length;

  function reset() {
    setSearch("");
    setMinPrice("");
    setMaxPrice("");
    startTransition(() => router.replace("/equipment", { scroll: false }));
  }

  return (
    <div className="space-y-4 rounded-xl border bg-card p-4 shadow-card sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Name, category or location"
            aria-label="Search equipment"
            className="pr-9 pl-9"
          />
          {isPending && (
            <Loader2 className="absolute top-1/2 right-3 size-4 -translate-y-1/2 animate-spin text-muted-foreground" />
          )}
        </div>
        <Select value={initial.sort ?? "newest"} onValueChange={(v) => apply({ sort: v as EquipmentQuery["sort"] })}>
          <SelectTrigger className="w-full sm:w-56" aria-label="Sort by">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {sortOptions.map((o) => (
              <SelectItem key={o.value} value={o.value}>
                {o.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-[repeat(5,minmax(0,1fr))_auto]">
        <FilterSelect
          label="Category"
          value={initial.category}
          options={categories.map((c) => ({ value: c.slug, label: c.name }))}
          onChange={(v) => apply({ category: v as EquipmentQuery["category"] })}
          className="col-span-2 md:col-span-1"
        />
        <FilterSelect
          label="Rental type"
          value={initial.rentalType}
          options={rentalTypeOptions}
          onChange={(v) => apply({ rentalType: v as EquipmentQuery["rentalType"] })}
        />
        <FilterSelect
          label="Availability"
          value={initial.availability}
          options={availabilityOptions}
          onChange={(v) => apply({ availability: v as EquipmentQuery["availability"] })}
        />
        <PriceInput id="minPrice" label="Min price" value={minPrice} onChange={setMinPrice} invalid={!!priceError} />
        <PriceInput id="maxPrice" label="Max price" value={maxPrice} onChange={setMaxPrice} invalid={!!priceError} />
        <div className="col-span-2 flex items-end md:col-span-1">
          <Button variant="ghost" onClick={reset} disabled={activeCount === 0} className="w-full lg:w-auto">
            <RotateCcw />
            Reset{activeCount > 0 && ` (${activeCount})`}
          </Button>
        </div>
      </div>

      {priceError && (
        <p className="text-sm text-destructive" role="alert">
          {priceError}
        </p>
      )}
    </div>
  );
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
  className,
}: {
  label: string;
  value?: string;
  options: readonly { value: string; label: string }[];
  onChange: (value: string | undefined) => void;
  className?: string;
}) {
  return (
    <div className={`space-y-1.5 ${className ?? ""}`}>
      <Label className="spec-label">{label}</Label>
      <Select value={value ?? ALL} onValueChange={(v) => onChange(v === ALL ? undefined : v)}>
        <SelectTrigger className="w-full" aria-label={label}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL}>All</SelectItem>
          {options.map((o) => (
            <SelectItem key={o.value} value={o.value}>
              {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function PriceInput({
  id,
  label,
  value,
  onChange,
  invalid,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  invalid: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="spec-label">
        {label}
      </Label>
      <Input
        id={id}
        type="number"
        inputMode="numeric"
        min={0}
        placeholder="$"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={invalid}
      />
    </div>
  );
}
