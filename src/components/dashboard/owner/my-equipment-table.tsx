import Image from "next/image";
import Link from "next/link";
import { Eye, Pencil } from "lucide-react";

import { DeleteEquipmentButton } from "@/components/dashboard/owner/delete-equipment-button";
import { PriceTag } from "@/components/shared/price-tag";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getCategoryName } from "@/config/categories";
import type { OwnerEquipmentRow } from "@/types/booking";

function Actions({ item }: { item: OwnerEquipmentRow }) {
  return (
    <div className="flex items-center justify-end gap-1">
      <Button variant="ghost" size="icon-sm" asChild>
        <Link href={`/equipment/${item._id}`} aria-label={`View ${item.name}`}>
          <Eye />
        </Link>
      </Button>
      <Button variant="ghost" size="icon-sm" asChild>
        <Link href={`/dashboard/my-equipment/${item._id}/edit`} aria-label={`Edit ${item.name}`}>
          <Pencil />
        </Link>
      </Button>
      <DeleteEquipmentButton id={item._id} name={item.name} />
    </div>
  );
}

function Status({ item }: { item: OwnerEquipmentRow }) {
  return (
    <div className="space-y-1">
      <StatusBadge status={item.status} />
      {item.status === "rejected" && item.rejectionReason && (
        <p className="max-w-48 text-xs text-destructive">{item.rejectionReason}</p>
      )}
    </div>
  );
}

function Thumb({ item }: { item: OwnerEquipmentRow }) {
  return (
    <span className="relative size-12 shrink-0 overflow-hidden rounded-lg border bg-muted">
      <Image src={item.image} alt="" fill sizes="48px" className="object-cover" />
    </span>
  );
}

export function MyEquipmentTable({ items }: { items: OwnerEquipmentRow[] }) {
  return (
    <>
      <div className="hidden overflow-hidden rounded-xl border bg-card shadow-card md:block">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="spec-label">Equipment</TableHead>
              <TableHead className="spec-label">Category</TableHead>
              <TableHead className="spec-label">Rental price</TableHead>
              <TableHead className="spec-label text-center">Available qty</TableHead>
              <TableHead className="spec-label">Status</TableHead>
              <TableHead className="spec-label text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item._id}>
                <TableCell className="max-w-64">
                  <span className="flex items-center gap-3">
                    <Thumb item={item} />
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{item.name}</span>
                      <span className="block text-xs text-muted-foreground">{item.location}</span>
                    </span>
                  </span>
                </TableCell>
                <TableCell>{getCategoryName(item.category)}</TableCell>
                <TableCell>
                  <PriceTag amount={item.rentalPrice} rentalType={item.rentalType} className="[&>span:first-child]:text-base" />
                </TableCell>
                <TableCell className="text-center font-mono">{item.availableQuantity}</TableCell>
                <TableCell><Status item={item} /></TableCell>
                <TableCell><Actions item={item} /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <ul className="space-y-3 md:hidden">
        {items.map((item) => (
          <li key={item._id} className="space-y-3 rounded-xl border bg-card p-4 shadow-card">
            <div className="flex items-start gap-3">
              <Thumb item={item} />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{item.name}</p>
                <p className="text-xs text-muted-foreground">{getCategoryName(item.category)}</p>
              </div>
              <Status item={item} />
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-dashed pt-3">
              <div>
                <PriceTag amount={item.rentalPrice} rentalType={item.rentalType} className="[&>span:first-child]:text-base" />
                <p className="text-xs text-muted-foreground">Qty: <span className="font-mono">{item.availableQuantity}</span></p>
              </div>
              <Actions item={item} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
