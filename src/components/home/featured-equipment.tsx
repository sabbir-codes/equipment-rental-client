import Link from "next/link";
import { ArrowRight, PackageSearch } from "lucide-react";

import { EquipmentCard } from "@/components/equipment/equipment-card";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getFeaturedEquipment } from "@/lib/data/equipment";

function FeaturedHeader() {
  return (
    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
      <SectionHeading
        eyebrow="Featured"
        title="Ready-to-rent equipment"
        description="Hand-picked, admin-approved listings from owners across the country."
      />
      <Button variant="outline" asChild className="w-fit">
        <Link href="/equipment">
          View all equipment
          <ArrowRight />
        </Link>
      </Button>
    </div>
  );
}

const gridClass = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";

export async function FeaturedEquipment() {
  const items = await getFeaturedEquipment();

  return (
    <section className="section-y">
      <div className="container-page space-y-10">
        <FeaturedHeader />

        {items.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed py-16 text-center">
            <PackageSearch className="size-8 text-muted-foreground" aria-hidden />
            <p className="font-medium">No featured equipment yet</p>
            <p className="text-sm text-muted-foreground">New listings appear here once approved.</p>
          </div>
        ) : (
          <Stagger className={gridClass}>
            {items.map((item) => (
              <StaggerItem key={item._id} className="h-full">
                <EquipmentCard equipment={item} />
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </div>
    </section>
  );
}

export function FeaturedEquipmentSkeleton() {
  return (
    <section className="section-y" aria-busy="true" aria-label="Loading featured equipment">
      <div className="container-page space-y-10">
        <FeaturedHeader />
        <div className={gridClass}>
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="overflow-hidden rounded-xl border bg-card">
              <Skeleton className="aspect-[4/3] rounded-none" />
              <div className="space-y-3 p-5">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-9 w-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
