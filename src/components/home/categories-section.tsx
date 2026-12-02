import Link from "next/link";
import {
  ArrowUpRight,
  Camera,
  Cpu,
  HardHat,
  PartyPopper,
  Tractor,
  Truck,
  type LucideIcon,
} from "lucide-react";

import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { categories, type CategorySlug } from "@/config/categories";

const iconBySlug: Record<CategorySlug, LucideIcon> = {
  construction: HardHat,
  photography: Camera,
  vehicles: Truck,
  agriculture: Tractor,
  electronics: Cpu,
  event: PartyPopper,
};

export function CategoriesSection() {
  return (
    <section className="section-y border-y bg-card">
      <div className="container-page space-y-10">
        <SectionHeading
          eyebrow="Categories"
          title="Browse by category"
          description="Six specialised catalogues, one booking flow."
          align="center"
        />

        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => {
            const Icon = iconBySlug[category.slug];
            return (
              <StaggerItem key={category.slug} className="h-full">
                <Link
                  href={`/equipment?category=${category.slug}`}
                  className="group flex h-full items-start gap-4 rounded-xl border bg-background p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card"
                >
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <span className="flex-1 space-y-1">
                    <span className="spec-label block">{String(index + 1).padStart(2, "0")}</span>
                    <span className="heading-card block">{category.name}</span>
                    <span className="block text-sm text-muted-foreground">{category.description}</span>
                  </span>
                  <ArrowUpRight
                    className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                    aria-hidden
                  />
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
