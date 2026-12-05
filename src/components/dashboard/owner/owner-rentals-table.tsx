import { Mail, MapPin, Phone } from "lucide-react";

import { SimplePagination } from "@/components/dashboard/simple-pagination";
import { formatPrice } from "@/components/shared/price-tag";
import { StatusBadge } from "@/components/shared/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDay, formatTimestamp } from "@/lib/format";
import type { BookingView, Paginated } from "@/types/booking";

function Customer({ b }: { b: BookingView }) {
  return (
    <div className="min-w-0 space-y-0.5 text-sm">
      <p className="font-medium">{b.customer.name}</p>
      <p className="flex items-center gap-1 truncate text-xs text-muted-foreground"><Mail className="size-3 shrink-0" aria-hidden />{b.customer.email}</p>
      <p className="flex items-center gap-1 text-xs text-muted-foreground"><Phone className="size-3 shrink-0" aria-hidden />{b.contactNumber}</p>
    </div>
  );
}

function Duration({ b }: { b: BookingView }) {
  return (
    <div className="text-sm">
      <p className="whitespace-nowrap">{formatDay(b.startDate)} – {formatDay(b.endDate)}</p>
      <p className="text-xs text-muted-foreground">{b.days} day{b.days > 1 ? "s" : ""}</p>
    </div>
  );
}

export function OwnerRentalsTable({ data }: { data: Paginated<BookingView> }) {
  const { items, meta } = data;
  return (
    <div className="space-y-4">
      <div className="hidden overflow-x-auto rounded-xl border bg-card shadow-card lg:block">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="spec-label">Customer</TableHead>
              <TableHead className="spec-label">Equipment</TableHead>
              <TableHead className="spec-label">Rental duration</TableHead>
              <TableHead className="spec-label text-center">Qty</TableHead>
              <TableHead className="spec-label text-right">Amount</TableHead>
              <TableHead className="spec-label">Payment</TableHead>
              <TableHead className="spec-label">Booking</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((b) => (
              <TableRow key={b._id} className="align-top">
                <TableCell className="max-w-56"><Customer b={b} /></TableCell>
                <TableCell className="max-w-56">
                  <p className="truncate font-medium">{b.equipment.name}</p>
                  <p className="flex items-start gap-1 text-xs text-muted-foreground"><MapPin className="mt-0.5 size-3 shrink-0" aria-hidden /><span className="line-clamp-2 whitespace-normal">{b.deliveryAddress}</span></p>
                </TableCell>
                <TableCell><Duration b={b} /></TableCell>
                <TableCell className="text-center font-mono">{b.quantity}</TableCell>
                <TableCell className="text-right">
                  <p className="font-mono font-semibold">{formatPrice(b.totalAmount)}</p>
                  <p className="text-xs text-muted-foreground">Booked {formatTimestamp(b.bookedAt)}</p>
                </TableCell>
                <TableCell><StatusBadge status={b.paymentStatus} /></TableCell>
                <TableCell><StatusBadge status={b.bookingStatus} /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <ul className="space-y-3 lg:hidden">
        {items.map((b) => (
          <li key={b._id} className="space-y-3 rounded-xl border bg-card p-4 shadow-card">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-medium">{b.equipment.name}</p>
                <Duration b={b} />
              </div>
              <p className="font-mono font-semibold">{formatPrice(b.totalAmount)}</p>
            </div>
            <div className="border-t border-dashed pt-3"><Customer b={b} /></div>
            <p className="flex items-start gap-1 text-xs text-muted-foreground"><MapPin className="mt-0.5 size-3 shrink-0" aria-hidden />{b.deliveryAddress}</p>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-muted-foreground">Qty <span className="font-mono">{b.quantity}</span></span>
              <StatusBadge status={b.paymentStatus} />
              <StatusBadge status={b.bookingStatus} />
            </div>
          </li>
        ))}
      </ul>

      <SimplePagination basePath="/dashboard/equipment-rentals" page={meta.page} totalPages={meta.totalPages} />
    </div>
  );
}
