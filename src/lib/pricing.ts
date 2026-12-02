import type { RentalType } from "@/types/equipment";

/**
 * Client-side estimate. Mirrors the server's utils/pricing.ts —
 * the server quote is the authoritative amount.
 */
const DAY_MS = 86_400_000;

const toUtc = (isoDate: string) => new Date(`${isoDate}T00:00:00.000Z`).getTime();

/** Inclusive day count between two YYYY-MM-DD dates (1st–3rd = 3 days). */
export function rentalDays(start: string, end: string): number {
  return Math.round((toUtc(end) - toUtc(start)) / DAY_MS) + 1;
}

export function billableUnits(days: number, rentalType: RentalType): number {
  if (rentalType === "weekly") return Math.ceil(days / 7);
  if (rentalType === "monthly") return Math.ceil(days / 30);
  return days;
}

export function estimateTotal(price: number, rentalType: RentalType, days: number, quantity: number) {
  const units = billableUnits(days, rentalType);
  return { units, total: Math.round(price * units * quantity * 100) / 100 };
}

/** Today's date in the user's timezone as YYYY-MM-DD. */
export function todayIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
