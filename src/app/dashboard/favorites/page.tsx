import { Suspense } from "react";
import type { Metadata } from "next";
import { Heart } from "lucide-react";

import { FavoritesTable } from "@/components/dashboard/customer/favorites-table";
import { EmptyState, ErrorState, PageHeader, RoleNotice, TableSkeleton } from "@/components/dashboard/states";
import { getMyFavorites } from "@/lib/data/dashboard";
import { requireAuth } from "@/lib/session";

export const metadata: Metadata = { title: "Favorites" };

export default function FavoritesPage() {
  return (
    <>
      <PageHeader title="Favorites" description="Equipment you've saved for later." />
      <Suspense fallback={<TableSkeleton rows={4} />}>
        <Favorites />
      </Suspense>
    </>
  );
}

async function Favorites() {
  const { token, role } = await requireAuth("/dashboard/favorites");
  if (role !== "customer") return <RoleNotice role={role} needed="customer" />;

  const favorites = await getMyFavorites(token).catch(() => null);
  if (!favorites) return <ErrorState what="your favorites" />;
  if (favorites.length === 0) {
    return (
      <EmptyState
        icon={Heart}
        title="No favorites yet"
        description="Tap “Add to Favorites” on any equipment page to save it here."
        actionLabel="Browse equipment"
        actionHref="/equipment"
      />
    );
  }
  return <FavoritesTable favorites={favorites} />;
}
