import { Suspense } from "react";
import type { Metadata } from "next";
import { ClipboardList } from "lucide-react";

import { OwnerRentalsTable } from "@/components/dashboard/owner/owner-rentals-table";
import { readPage } from "@/components/dashboard/simple-pagination";
import { EmptyState, ErrorState, PageHeader, RoleNotice, TableSkeleton } from "@/components/dashboard/states";
import { getOwnerRentals } from "@/lib/data/dashboard";
import { requireAuth } from "@/lib/session";

export const metadata: Metadata = { title: "Equipment Rentals" };

export default function EquipmentRentalsPage({ searchParams }: PageProps<"/dashboard/equipment-rentals">) {
  return (
    <>
      <PageHeader title="My Equipment Rentals" description="Bookings of your equipment, with customer and payment details." />
      <Suspense fallback={<TableSkeleton />}>
        <Rentals searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function Rentals({ searchParams }: Pick<PageProps<"/dashboard/equipment-rentals">, "searchParams">) {
  const { token, role } = await requireAuth("/dashboard/equipment-rentals");
  if (role !== "owner") return <RoleNotice role={role} needed="owner" />;

  const data = await getOwnerRentals(token, await readPage(searchParams)).catch(() => null);
  if (!data) return <ErrorState what="your equipment rentals" />;
  if (data.meta.total === 0) {
    return (
      <EmptyState
        icon={ClipboardList}
        title="No rentals yet"
        description="When customers book your approved equipment, their bookings will show up here."
        actionLabel="View my equipment"
        actionHref="/dashboard/my-equipment"
      />
    );
  }
  return <OwnerRentalsTable data={data} />;
}
