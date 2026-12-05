import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";

import { RemoveFavoriteButton } from "@/components/dashboard/customer/remove-favorite-button";
import { PriceTag } from "@/components/shared/price-tag";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getCategoryName } from "@/config/categories";
import type { FavoriteView } from "@/types/booking";

function availability(f: FavoriteView) {
  if (f.equipment.status !== "approved") return "unavailable" as const;
  return f.equipment.availableQuantity > 0 ? ("available" as const) : ("unavailable" as const);
}

function Actions({ f }: { f: FavoriteView }) {
  return (
    <div className="flex items-center justify-end gap-1">
      <Button variant="outline" size="sm" asChild>
        <Link href={`/equipment/${f.equipment._id}`}>
          View Details
          <ArrowUpRight />
        </Link>
      </Button>
      <RemoveFavoriteButton equipmentId={f.equipment._id} name={f.equipment.name} />
    </div>
  );
}

function Thumb({ f }: { f: FavoriteView }) {
  return (
    <span className="relative size-12 shrink-0 overflow-hidden rounded-lg border bg-muted">
      <Image src={f.equipment.image} alt="" fill sizes="48px" className="object-cover" />
    </span>
  );
}

export function FavoritesTable({ favorites }: { favorites: FavoriteView[] }) {
  return (
    <>
      <div className="hidden overflow-hidden rounded-xl border bg-card shadow-card md:block">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="spec-label">Equipment</TableHead>
              <TableHead className="spec-label">Category</TableHead>
              <TableHead className="spec-label">Location</TableHead>
              <TableHead className="spec-label">Price</TableHead>
              <TableHead className="spec-label">Availability</TableHead>
              <TableHead className="spec-label text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {favorites.map((f) => (
              <TableRow key={f.equipment._id}>
                <TableCell className="max-w-64">
                  <span className="flex items-center gap-3">
                    <Thumb f={f} />
                    <span className="truncate font-medium">{f.equipment.name}</span>
                  </span>
                </TableCell>
                <TableCell>{getCategoryName(f.equipment.category)}</TableCell>
                <TableCell>{f.equipment.location}</TableCell>
                <TableCell>
                  <PriceTag amount={f.equipment.rentalPrice} rentalType={f.equipment.rentalType} className="[&>span:first-child]:text-base" />
                </TableCell>
                <TableCell>
                  <StatusBadge status={availability(f)} />
                </TableCell>
                <TableCell>
                  <Actions f={f} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <ul className="space-y-3 md:hidden">
        {favorites.map((f) => (
          <li key={f.equipment._id} className="space-y-3 rounded-xl border bg-card p-4 shadow-card">
            <div className="flex items-start gap-3">
              <Thumb f={f} />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{f.equipment.name}</p>
                <p className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="size-3" aria-hidden />
                  {f.equipment.location} · {getCategoryName(f.equipment.category)}
                </p>
              </div>
              <StatusBadge status={availability(f)} />
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-dashed pt-3">
              <PriceTag amount={f.equipment.rentalPrice} rentalType={f.equipment.rentalType} className="[&>span:first-child]:text-base" />
              <Actions f={f} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
