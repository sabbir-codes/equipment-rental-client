import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PackagePlus, Wrench } from "lucide-react";

import { MyEquipmentTable } from "@/components/dashboard/owner/my-equipment-table";
import { EmptyState, ErrorState, PageHeader, RoleNotice, TableSkeleton } from "@/components/dashboard/states";
import { Button } from "@/components/ui/button";
import { getMyEquipment } from "@/lib/data/dashboard";
import { requireAuth } from "@/lib/session";

export const metadata: Metadata = { title: "My Equipment" };

export default function MyEquipmentPage() {
  return (
    <>
      <PageHeader title="My Equipment" description="Your listings and their review status.">
        <Button asChild>
          <Link href="/dashboard/my-equipment/new">
            <PackagePlus />
            Add equipment
          </Link>
        </Button>
      </PageHeader>
      <Suspense fallback={<TableSkeleton />}>
        <List />
      </Suspense>
    </>
  );
}

async function List() {
  const { token, role } = await requireAuth("/dashboard/my-equipment");
  if (role !== "owner") return <RoleNotice role={role} needed="owner" />;

  const items = await getMyEquipment(token).catch(() => null);
  if (!items) return <ErrorState what="your equipment" />;
  if (items.length === 0) {
    return (
      <EmptyState
        icon={Wrench}
        title="No equipment listed yet"
        description="Add your first item. It goes live as soon as an admin approves it."
        actionLabel="Add equipment"
        actionHref="/dashboard/my-equipment/new"
      />
    );
  }
  return <MyEquipmentTable items={items} />;
}
