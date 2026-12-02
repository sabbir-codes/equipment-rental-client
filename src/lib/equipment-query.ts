import { categories, type CategorySlug } from "@/config/categories";
import type { RentalType } from "@/types/equipment";

/** Mirrors the server's GET /api/equipment query params. */
export interface EquipmentQuery {
  search?: string;
  category?: CategorySlug;
  rentalType?: RentalType;
  availability?: "available" | "unavailable";
  minPrice?: number;
  maxPrice?: number;
  sort?: "newest" | "price_asc" | "price_desc";
  page?: number;
}

export const rentalTypeOptions = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
] as const;

export const availabilityOptions = [
  { value: "available", label: "Available" },
  { value: "unavailable", label: "Unavailable" },
] as const;

export const sortOptions = [
  { value: "newest", label: "Recently added" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" },
] as const;

type RawParams = Record<string, string | string[] | undefined>;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)?.trim() || undefined;

function pick<T extends string>(value: string | undefined, allowed: readonly T[]): T | undefined {
  return value && (allowed as readonly string[]).includes(value) ? (value as T) : undefined;
}

const valuesOf = <T extends string>(options: readonly { value: T }[]) => options.map((o) => o.value);

function positive(value: string | undefined) {
  const n = Number(value);
  return value !== undefined && Number.isFinite(n) && n >= 0 ? n : undefined;
}

/** Reads URL search params into a typed query, dropping unknown/invalid values. */
export function parseEquipmentQuery(params: RawParams): EquipmentQuery {
  const page = positive(first(params.page));
  return {
    search: first(params.search),
    category: pick(first(params.category), categories.map((c) => c.slug)),
    rentalType: pick(first(params.rentalType), valuesOf(rentalTypeOptions)),
    availability: pick(first(params.availability), valuesOf(availabilityOptions)),
    minPrice: positive(first(params.minPrice)),
    maxPrice: positive(first(params.maxPrice)),
    sort: pick(first(params.sort), valuesOf(sortOptions)),
    page: page && page >= 1 ? Math.floor(page) : undefined,
  };
}

/** Serialises a query to a URL query string, omitting empty/default values. */
export function toQueryString(query: EquipmentQuery): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === "") continue;
    if (key === "sort" && value === "newest") continue;
    if (key === "page" && value === 1) continue;
    params.set(key, String(value));
  }
  return params.toString();
}
