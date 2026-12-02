import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { EquipmentDetailsSkeleton, EquipmentDetailsView } from "@/components/equipment/equipment-details-view";
import { ApiError } from "@/lib/api";
import { getEquipmentDetails } from "@/lib/data/equipment";
import { getApiToken, getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Equipment details" };

export default function EquipmentDetailsPage({ params }: PageProps<"/equipment/[id]">) {
  return (
    <Suspense fallback={<EquipmentDetailsSkeleton />}>
      <Details params={params} />
    </Suspense>
  );
}

async function Details({ params }: Pick<PageProps<"/equipment/[id]">, "params">) {
  const { id } = await params;
  const loginUrl = `/login?redirect=${encodeURIComponent(`/equipment/${id}`)}`;

  // The proxy only checks that a cookie exists; verify the session for real here.
  const session = await getSession();
  if (!session) redirect(loginUrl);

  const token = await getApiToken();
  if (!token) redirect(loginUrl);

  const equipment = await getEquipmentDetails(id, token).catch((error: unknown) => {
    if (error instanceof ApiError && (error.status === 404 || error.status === 400)) notFound();
    if (error instanceof ApiError && error.status === 401) redirect(loginUrl);
    throw error; // handled by error.tsx
  });

  return <EquipmentDetailsView equipment={equipment} viewerRole={session.user.role ?? "customer"} />;
}
