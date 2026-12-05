import { Suspense } from "react";
import type { Metadata } from "next";
import { CalendarClock } from "lucide-react";

import { RentalsTable } from "@/components/dashboard/customer/rentals-table";
import { EmptyState, ErrorState, PageHeader, RoleNotice, TableSkeleton } from "@/components/dashboard/states";
import { getMyRentals } from "@/lib/data/dashboard";
import { requireAuth } from "@/lib/session";

export const metadata: Metadata = { title: "My Rentals" };

export default function MyRentalsPage({ searchParams }: PageProps<"/dashboard/rentals">) {
  return (
    <>
      <PageHeader title="My Rentals" description="Every booking you've made, newest first." />
      <Suspense fallback={<TableSkeleton />}>
        <Rentals searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function Rentals({ searchParams }: Pick<PageProps<"/dashboard/rentals">, "searchParams">) {
  const { token, role } = await requireAuth("/dashboard/rentals");
  if (role !== "customer") return <RoleNotice role={role} needed="customer" />;

  const pageParam = Number((await searchParams).page);
  const page = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1;

  const data = await getMyRentals(token, page).catch(() => null);
  if (!data) return <ErrorState what="your rentals" />;
  if (data.meta.total === 0) {
    return (
      <EmptyState
        icon={CalendarClock}
        title="No rentals yet"
        description="When you book equipment, your rentals and their payment status will appear here."
        actionLabel="Browse equipment"
        actionHref="/equipment"
      />
    );
  }
  return <RentalsTable data={data} />;
}
