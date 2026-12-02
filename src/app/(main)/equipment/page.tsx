import { Suspense } from "react";
import type { Metadata } from "next";

import { EquipmentFilters } from "@/components/equipment/equipment-filters";
import { EquipmentGridSkeleton } from "@/components/equipment/equipment-grid-skeleton";
import { EquipmentResults } from "@/components/equipment/equipment-results";
import { SectionHeading } from "@/components/shared/section-heading";
import { Skeleton } from "@/components/ui/skeleton";
import { EQUIPMENT_PAGE_SIZE } from "@/lib/data/equipment";
import { parseEquipmentQuery, toQueryString } from "@/lib/equipment-query";

export const metadata: Metadata = {
  title: "All Equipment",
  description: "Browse, search and filter approved equipment available for rent.",
};

export default function EquipmentPage({ searchParams }: PageProps<"/equipment">) {
  return (
    <div className="container-page section-y space-y-8">
      <SectionHeading
        eyebrow="Catalogue"
        title="All equipment"
        description="Every listing here is approved by our team. Search, filter and sort to find the right fit."
      />
      <Suspense
        fallback={
          <>
            <Skeleton className="h-36 rounded-xl" />
            <EquipmentGridSkeleton count={EQUIPMENT_PAGE_SIZE} />
          </>
        }
      >
        <EquipmentBrowser searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function EquipmentBrowser({ searchParams }: Pick<PageProps<"/equipment">, "searchParams">) {
  const query = parseEquipmentQuery(await searchParams);

  return (
    <>
      <EquipmentFilters initial={query} />
      {/* New key per query so the skeleton shows while the server fetches new results */}
      <Suspense key={toQueryString(query)} fallback={<EquipmentGridSkeleton count={EQUIPMENT_PAGE_SIZE} />}>
        <EquipmentResults query={query} />
      </Suspense>
    </>
  );
}
