import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import type { RentalType } from "@/types/equipment";

const unitByType: Record<RentalType, string> = {
  daily: "day",
  weekly: "week",
  monthly: "month",
};

/** $180 for whole amounts, $35.50 otherwise — never rounds away cents. */
export function formatPrice(amount: number) {
  const whole = Number.isInteger(amount);
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: siteConfig.currency,
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2,
  }).format(amount);
}

/** Spec-sheet style price: bold mono amount + per-unit suffix. */
export function PriceTag({
  amount,
  rentalType,
  className,
}: {
  amount: number;
  rentalType: RentalType;
  className?: string;
}) {
  return (
    <p className={cn("flex items-baseline gap-1", className)}>
      <span className="font-mono text-xl font-semibold tracking-tight">{formatPrice(amount)}</span>
      <span className="text-sm text-muted-foreground">/ {unitByType[rentalType]}</span>
    </p>
  );
}
