import { Suspense } from "react";
import type { Metadata } from "next";
import { PackageSearch } from "lucide-react";

import { AdminEquipmentTable, StatusTabs } from "@/components/dashboard/admin/equipment-table";
import { ListFilters } from "@/components/dashboard/admin/list-filters";
import { param, readPage } from "@/components/dashboard/simple-pagination";
import { ErrorState, PageHeader, RoleNotice, TableSkeleton } from "@/components/dashboard/states";
import { getAdminEquipment } from "@/lib/data/dashboard";
import { requireAuth } from "@/lib/session";

export const metadata: Metadata = { title: "All Equipment" };

export default function AllEquipmentAdminPage({ searchParams }: PageProps<"/dashboard/admin/equipment">) {
  return (
    <>
      <PageHeader title="All Equipment" description="Review new listings and manage everything in the catalogue." />
      <Suspense fallback={null}>
        <ListFilters searchPlaceholder="Search by name, location or owner" />
      </Suspense>
      <Suspense fallback={<TableSkeleton />}>
        <EquipmentList searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function EquipmentList({ searchParams }: Pick<PageProps<"/dashboard/admin/equipment">, "searchParams">) {
  const { token, role } = await requireAuth("/dashboard/admin/equipment");
  if (role !== "admin") return <RoleNotice role={role} needed="admin" />;

  const sp = await searchParams;
  const status = ["pending", "approved", "rejected"].includes(param(sp.status) ?? "") ? param(sp.status) : undefined;
  const query = { search: param(sp.search), status };
  const data = await getAdminEquipment(token, { page: await readPage(searchParams), ...query }).catch(() => null);
  if (!data) return <ErrorState what="equipment" />;

  return (
    <>
      <StatusTabs counts={data.counts} active={status} search={query.search} />
      {data.meta.total === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed bg-card py-14 text-center">
          <PackageSearch className="size-8 text-muted-foreground" aria-hidden />
          <p className="font-medium">{status === "pending" ? "Nothing waiting for review" : "No equipment matches these filters"}</p>
        </div>
      ) : (
        <AdminEquipmentTable data={data} query={query} />
      )}
    </>
  );
}
