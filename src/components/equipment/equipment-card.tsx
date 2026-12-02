import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";

import { PriceTag } from "@/components/shared/price-tag";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { getCategoryName } from "@/config/categories";
import type { EquipmentSummary } from "@/types/equipment";

/** Equal-height card used on Home and All Equipment grids. */
export function EquipmentCard({ equipment }: { equipment: EquipmentSummary }) {
  const { _id, name, image, category, rentalPrice, rentalType, location, availableQuantity } =
    equipment;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card shadow-card transition-shadow hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-md bg-background/90 px-2 py-1 font-mono text-[0.7rem] tracking-wider uppercase backdrop-blur">
          {getCategoryName(category)}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="heading-card line-clamp-2">{name}</h3>
          <StatusBadge status={availableQuantity > 0 ? "available" : "unavailable"} />
        </div>

        <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="size-4 shrink-0" aria-hidden />
          <span className="truncate">{location}</span>
        </p>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-dashed pt-4">
          <div>
            <span className="spec-label">Rate</span>
            <PriceTag amount={rentalPrice} rentalType={rentalType} />
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href={`/equipment/${_id}`}>
              View Details
              <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
