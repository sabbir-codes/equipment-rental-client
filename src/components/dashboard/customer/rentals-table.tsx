import Image from "next/image";
import Link from "next/link";

import { SimplePagination } from "@/components/dashboard/simple-pagination";
import { formatPrice } from "@/components/shared/price-tag";
import { StatusBadge } from "@/components/shared/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDay, formatTimestamp } from "@/lib/format";
import type { BookingView, Paginated } from "@/types/booking";

function EquipmentCell({ booking }: { booking: BookingView }) {
  return (
    <Link href={`/equipment/${booking.equipmentId}`} className="flex items-center gap-3 hover:underline">
      <span className="relative size-12 shrink-0 overflow-hidden rounded-lg border bg-muted">
        <Image src={booking.equipment.image} alt="" fill sizes="48px" className="object-cover" />
      </span>
      <span className="min-w-0">
        <span className="block truncate font-medium">{booking.equipment.name}</span>
        <span className="block text-xs text-muted-foreground">
          {booking.quantity} unit{booking.quantity > 1 ? "s" : ""}
        </span>
      </span>
    </Link>
  );
}

const dates = (b: BookingView) => `${formatDay(b.startDate)} – ${formatDay(b.endDate)}`;

export function RentalsTable({ data }: { data: Paginated<BookingView> }) {
  const { items, meta } = data;

  return (
    <div className="space-y-4">
      {/* Desktop / tablet */}
      <div className="hidden overflow-hidden rounded-xl border bg-card shadow-card md:block">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="spec-label">Equipment</TableHead>
              <TableHead className="spec-label">Rental dates</TableHead>
              <TableHead className="spec-label">Booked on</TableHead>
              <TableHead className="spec-label text-right">Amount</TableHead>
              <TableHead className="spec-label">Payment</TableHead>
              <TableHead className="spec-label">Booking</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((b) => (
              <TableRow key={b._id}>
                <TableCell className="max-w-64">
                  <EquipmentCell booking={b} />
                </TableCell>
                <TableCell>
                  <span className="block whitespace-nowrap">{dates(b)}</span>
                  <span className="text-xs text-muted-foreground">
                    {b.days} day{b.days > 1 ? "s" : ""}
                  </span>
                </TableCell>
                <TableCell className="whitespace-nowrap">{formatTimestamp(b.bookedAt)}</TableCell>
                <TableCell className="text-right font-mono font-semibold">{formatPrice(b.totalAmount)}</TableCell>
                <TableCell>
                  <StatusBadge status={b.paymentStatus} />
                </TableCell>
                <TableCell>
                  <StatusBadge status={b.bookingStatus} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Mobile */}
      <ul className="space-y-3 md:hidden">
        {items.map((b) => (
          <li key={b._id} className="space-y-3 rounded-xl border bg-card p-4 shadow-card">
            <EquipmentCell booking={b} />
            <dl className="grid grid-cols-2 gap-3 border-t border-dashed pt-3 text-sm">
              <div className="col-span-2">
                <dt className="spec-label">Rental dates</dt>
                <dd>{dates(b)}</dd>
              </div>
              <div>
                <dt className="spec-label">Booked on</dt>
                <dd>{formatTimestamp(b.bookedAt)}</dd>
              </div>
              <div>
                <dt className="spec-label">Amount</dt>
                <dd className="font-mono font-semibold">{formatPrice(b.totalAmount)}</dd>
              </div>
              <div>
                <dt className="spec-label">Payment</dt>
                <dd><StatusBadge status={b.paymentStatus} /></dd>
              </div>
              <div>
                <dt className="spec-label">Booking</dt>
                <dd><StatusBadge status={b.bookingStatus} /></dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>

      <SimplePagination basePath="/dashboard/rentals" page={meta.page} totalPages={meta.totalPages} />
    </div>
  );
}
