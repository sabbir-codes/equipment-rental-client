import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { EquipmentForm } from "@/components/dashboard/owner/equipment-form";
import { ErrorState, PageHeader, RoleNotice } from "@/components/dashboard/states";
import { Skeleton } from "@/components/ui/skeleton";
import { ApiError } from "@/lib/api";
import { getEquipmentDetails } from "@/lib/data/equipment";
import { requireAuth } from "@/lib/session";
import type { EquipmentFormValues } from "@/lib/validation/equipment";

export const metadata: Metadata = { title: "Edit Equipment" };

export default function EditEquipmentPage({ params }: PageProps<"/dashboard/my-equipment/[id]/edit">) {
  return (
    <>
      <PageHeader title="Edit Equipment" description="Update your listing. Changes apply immediately." />
      <Suspense fallback={<Skeleton className="h-[40rem] rounded-xl" />}>
        <Edit params={params} />
      </Suspense>
    </>
  );
}

async function Edit({ params }: Pick<PageProps<"/dashboard/my-equipment/[id]/edit">, "params">) {
  const { id } = await params;
  const { session, token, role } = await requireAuth(`/dashboard/my-equipment/${id}/edit`);
  if (role !== "owner" && role !== "admin") return <RoleNotice role={role} needed="owner or admin" />;

  const result = await getEquipmentDetails(id, token).then(
    (equipment) => ({ equipment }),
    (error: unknown) => ({ error }),
  );
  if ("error" in result) {
    if (result.error instanceof ApiError && (result.error.status === 404 || result.error.status === 400)) notFound();
    return <ErrorState what="this equipment" />;
  }

  const e = result.equipment;
  // Owners may edit only their own listings; admins may edit any. The API enforces this too (403 on PATCH).
  const isAdmin = role === "admin";
  if (!isAdmin && e.owner.id !== session.user.id) notFound();

  const values: EquipmentFormValues = {
    name: e.name, description: e.description, category: e.category, location: e.location,
    rentalPrice: e.rentalPrice, rentalType: e.rentalType, availableQuantity: e.availableQuantity,
    condition: e.condition, brand: e.brand, model: e.model, image: e.image, terms: e.terms,
  };

  return (
    <div className="rounded-xl border bg-card p-4 shadow-card sm:p-6">
      <EquipmentForm
        owner={isAdmin ? { name: e.owner.name, email: e.owner.email } : { name: session.user.name, email: session.user.email }}
        returnTo={isAdmin ? "/dashboard/admin/equipment" : "/dashboard/my-equipment"}
        existing={{ id, values, status: e.status, rejectionReason: (e as { rejectionReason?: string | null }).rejectionReason }}
      />
    </div>
  );
}
