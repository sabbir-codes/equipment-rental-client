import { RentalActions } from "@/components/dashboard/admin/rental-actions";
import { SimplePagination } from "@/components/dashboard/simple-pagination";
import { formatPrice } from "@/components/shared/price-tag";
import { StatusBadge } from "@/components/shared/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDay, formatTimestamp } from "@/lib/format";
import type { BookingView, Paginated } from "@/types/booking";

function Person({ p, extra }: { p: { name: string; email: string }; extra?: string }) {
  return (
    <div className="min-w-0 text-sm">
      <p className="truncate font-medium">{p.name}</p>
      <p className="truncate text-xs text-muted-foreground">{p.email}</p>
      {extra && <p className="text-xs text-muted-foreground">{extra}</p>}
    </div>
  );
}

const duration = (b: BookingView) => `${formatDay(b.startDate)} – ${formatDay(b.endDate)}`;

export function AdminRentalsTable({ data, query }: { data: Paginated<BookingView>; query: Record<string, string | undefined> }) {
  const { items, meta } = data;
  return (
    <div className="space-y-4">
      <div className="hidden overflow-x-auto rounded-xl border bg-card shadow-card xl:block">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="spec-label">Customer</TableHead>
              <TableHead className="spec-label">Owner</TableHead>
              <TableHead className="spec-label">Equipment</TableHead>
              <TableHead className="spec-label">Rental duration</TableHead>
              <TableHead className="spec-label text-right">Amount</TableHead>
              <TableHead className="spec-label">Payment</TableHead>
              <TableHead className="spec-label">Booking</TableHead>
              <TableHead className="spec-label text-right">Manage</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((b) => (
              <TableRow key={b._id} className="align-top">
                <TableCell className="max-w-48"><Person p={b.customer} extra={b.contactNumber} /></TableCell>
                <TableCell className="max-w-48"><Person p={b.owner} /></TableCell>
                <TableCell className="max-w-48">
                  <p className="truncate font-medium">{b.equipment.name}</p>
                  <p className="text-xs text-muted-foreground">Qty {b.quantity}</p>
                </TableCell>
                <TableCell>
                  <p className="whitespace-nowrap text-sm">{duration(b)}</p>
                  <p className="text-xs text-muted-foreground">{b.days} day{b.days > 1 ? "s" : ""}</p>
                </TableCell>
                <TableCell className="text-right">
                  <p className="font-mono font-semibold">{formatPrice(b.totalAmount)}</p>
                  <p className="text-xs text-muted-foreground">{formatTimestamp(b.bookedAt)}</p>
                </TableCell>
                <TableCell><StatusBadge status={b.paymentStatus} /></TableCell>
                <TableCell><StatusBadge status={b.bookingStatus} /></TableCell>
                <TableCell><RentalActions booking={b} /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <ul className="space-y-3 xl:hidden">
        {items.map((b) => (
          <li key={b._id} className="space-y-3 rounded-xl border bg-card p-4 shadow-card">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-medium">{b.equipment.name} <span className="text-xs font-normal text-muted-foreground">× {b.quantity}</span></p>
                <p className="text-sm">{duration(b)}</p>
              </div>
              <p className="font-mono font-semibold">{formatPrice(b.totalAmount)}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 border-t border-dashed pt-3">
              <div><p className="spec-label">Customer</p><Person p={b.customer} extra={b.contactNumber} /></div>
              <div><p className="spec-label">Owner</p><Person p={b.owner} /></div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="flex gap-1.5"><StatusBadge status={b.paymentStatus} /><StatusBadge status={b.bookingStatus} /></span>
              <RentalActions booking={b} />
            </div>
          </li>
        ))}
      </ul>

      <SimplePagination basePath="/dashboard/admin/rentals" page={meta.page} totalPages={meta.totalPages} query={query} />
    </div>
  );
}
