import { Suspense } from "react";
import type { Metadata } from "next";

import { EquipmentForm } from "@/components/dashboard/owner/equipment-form";
import { PageHeader, RoleNotice } from "@/components/dashboard/states";
import { Skeleton } from "@/components/ui/skeleton";
import { requireAuth } from "@/lib/session";

export const metadata: Metadata = { title: "Add Equipment" };

export default function AddEquipmentPage() {
  return (
    <>
      <PageHeader title="Add Equipment" description="List equipment for rent. It will be reviewed before it appears in the catalogue." />
      <Suspense fallback={<Skeleton className="h-[40rem] rounded-xl" />}>
        <Form />
      </Suspense>
    </>
  );
}

async function Form() {
  const { session, role } = await requireAuth("/dashboard/my-equipment/new");
  if (role !== "owner") return <RoleNotice role={role} needed="owner" />;
  return (
    <div className="rounded-xl border bg-card p-4 shadow-card sm:p-6">
      <EquipmentForm owner={{ name: session.user.name, email: session.user.email }} />
    </div>
  );
}
