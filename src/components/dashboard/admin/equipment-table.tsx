import Image from "next/image";
import Link from "next/link";

import { EquipmentActions } from "@/components/dashboard/admin/equipment-actions";
import { SimplePagination } from "@/components/dashboard/simple-pagination";
import { PriceTag } from "@/components/shared/price-tag";
import { StatusBadge } from "@/components/shared/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getCategoryName } from "@/config/categories";
import { cn } from "@/lib/utils";
import type { AdminEquipmentList, AdminEquipmentRow } from "@/types/booking";

const tabs = [
  { value: undefined, label: "All" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
] as const;

/** Status tabs with counts; links keep the search term. */
export function StatusTabs({ counts, active, search }: { counts: AdminEquipmentList["counts"]; active?: string; search?: string }) {
  const total = (counts.pending ?? 0) + (counts.approved ?? 0) + (counts.rejected ?? 0);
  return (
    <div className="mb-4 flex gap-1 overflow-x-auto rounded-xl border bg-card p-1" role="tablist" aria-label="Filter by status">
      {tabs.map((t) => {
        const params = new URLSearchParams();
        if (t.value) params.set("status", t.value);
        if (search) params.set("search", search);
        const isActive = (active ?? undefined) === t.value;
        const count = t.value ? (counts[t.value] ?? 0) : total;
        return (
          <Link
            key={t.label}
            role="tab"
            aria-selected={isActive}
            href={`/dashboard/admin/equipment${params.size ? `?${params}` : ""}`}
            className={cn(
              "flex shrink-0 items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
              isActive ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent hover:text-foreground",
            )}
          >
            {t.label}
            <span className={cn("rounded-full px-1.5 font-mono text-xs", isActive ? "bg-primary-foreground/20" : "bg-muted")}>{count}</span>
          </Link>
        );
      })}
    </div>
  );
}

function Thumb({ item }: { item: AdminEquipmentRow }) {
  return (
    <span className="relative size-12 shrink-0 overflow-hidden rounded-lg border bg-muted">
      <Image src={item.image} alt="" fill sizes="48px" className="object-cover" />
    </span>
  );
}

function Status({ item }: { item: AdminEquipmentRow }) {
  return (
    <div className="space-y-1">
      <StatusBadge status={item.status} />
      {item.status === "rejected" && item.rejectionReason && <p className="max-w-44 text-xs text-destructive">{item.rejectionReason}</p>}
    </div>
  );
}

export function AdminEquipmentTable({ data, query }: { data: AdminEquipmentList; query: Record<string, string | undefined> }) {
  const { items, meta } = data;
  return (
    <div className="space-y-4">
      <div className="hidden overflow-x-auto rounded-xl border bg-card shadow-card lg:block">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="spec-label">Equipment</TableHead>
              <TableHead className="spec-label">Owner</TableHead>
              <TableHead className="spec-label">Price</TableHead>
              <TableHead className="spec-label text-center">Qty</TableHead>
              <TableHead className="spec-label">Status</TableHead>
              <TableHead className="spec-label text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item._id} className="align-top">
                <TableCell className="max-w-60">
                  <span className="flex items-center gap-3">
                    <Thumb item={item} />
                    <span className="min-w-0">
                      <span className="block truncate font-medium">{item.name}</span>
                      <span className="block text-xs text-muted-foreground">{getCategoryName(item.category)} · {item.location}</span>
                    </span>
                  </span>
                </TableCell>
                <TableCell>
                  <p className="font-medium">{item.owner.name}</p>
                  <p className="text-xs text-muted-foreground">{item.owner.email}</p>
                </TableCell>
                <TableCell><PriceTag amount={item.rentalPrice} rentalType={item.rentalType} className="[&>span:first-child]:text-base" /></TableCell>
                <TableCell className="text-center font-mono">{item.availableQuantity}</TableCell>
                <TableCell><Status item={item} /></TableCell>
                <TableCell><EquipmentActions item={item} /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <ul className="space-y-3 lg:hidden">
        {items.map((item) => (
          <li key={item._id} className="space-y-3 rounded-xl border bg-card p-4 shadow-card">
            <div className="flex items-start gap-3">
              <Thumb item={item} />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{item.name}</p>
                <p className="text-xs text-muted-foreground">by {item.owner.name}</p>
                <PriceTag amount={item.rentalPrice} rentalType={item.rentalType} className="[&>span:first-child]:text-sm" />
              </div>
              <Status item={item} />
            </div>
            <div className="border-t border-dashed pt-3"><EquipmentActions item={item} /></div>
          </li>
        ))}
      </ul>

      <SimplePagination basePath="/dashboard/admin/equipment" page={meta.page} totalPages={meta.totalPages} query={query} />
    </div>
  );
}
