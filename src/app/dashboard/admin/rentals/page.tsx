import { Suspense } from "react";
import type { Metadata } from "next";
import { Receipt } from "lucide-react";

import { ListFilters } from "@/components/dashboard/admin/list-filters";
import { AdminRentalsTable } from "@/components/dashboard/admin/rentals-table";
import { param, readPage } from "@/components/dashboard/simple-pagination";
import { ErrorState, PageHeader, RoleNotice, TableSkeleton } from "@/components/dashboard/states";
import { getAllRentals } from "@/lib/data/dashboard";
import { requireAuth } from "@/lib/session";

export const metadata: Metadata = { title: "All Rentals" };

const bookingOptions = ["pending", "confirmed", "active", "completed", "cancelled"].map((v) => ({ value: v, label: v[0]!.toUpperCase() + v.slice(1) }));
const paymentOptions = ["unpaid", "paid", "failed", "refunded"].map((v) => ({ value: v, label: v[0]!.toUpperCase() + v.slice(1) }));

export default function AllRentalsPage({ searchParams }: PageProps<"/dashboard/admin/rentals">) {
  return (
    <>
      <PageHeader title="All Rentals" description="Every booking on the platform. Start, complete or cancel rentals; cancelling a paid rental refunds it." />
      <Suspense fallback={null}>
        <ListFilters
          selects={[
            { param: "bookingStatus", label: "Booking statuses", options: bookingOptions },
            { param: "paymentStatus", label: "Payment statuses", options: paymentOptions },
          ]}
        />
      </Suspense>
      <Suspense fallback={<TableSkeleton />}>
        <RentalsList searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function RentalsList({ searchParams }: Pick<PageProps<"/dashboard/admin/rentals">, "searchParams">) {
  const { token, role } = await requireAuth("/dashboard/admin/rentals");
  if (role !== "admin") return <RoleNotice role={role} needed="admin" />;

  const sp = await searchParams;
  const query = { bookingStatus: param(sp.bookingStatus), paymentStatus: param(sp.paymentStatus) };
  const data = await getAllRentals(token, { page: await readPage(searchParams), ...query }).catch(() => null);
  if (!data) return <ErrorState what="rentals" />;
  if (data.meta.total === 0) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed bg-card py-14 text-center">
        <Receipt className="size-8 text-muted-foreground" aria-hidden />
        <p className="font-medium">No rentals match these filters</p>
      </div>
    );
  }
  return <AdminRentalsTable data={data} query={query} />;
}
