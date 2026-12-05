import Link from "next/link";
import { ArrowRight, PackageSearch } from "lucide-react";

import { EquipmentCard } from "@/components/equipment/equipment-card";
import {
  EquipmentGridSkeleton,
  equipmentGridClass as gridClass,
} from "@/components/equipment/equipment-grid-skeleton";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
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
              <StaggerItem key={item._id} className="h-full" lift>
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
        <EquipmentGridSkeleton count={6} />
      </div>
    </section>
  );
}
