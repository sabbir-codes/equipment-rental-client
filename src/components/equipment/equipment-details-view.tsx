import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, ChevronRight, FileText, Mail, MapPin, Package } from "lucide-react";

import { BookingDialog } from "@/components/equipment/booking-dialog";
import { FavoriteButton } from "@/components/equipment/favorite-button";
import { UserAvatar } from "@/components/layout/user-nav";
import { PriceTag } from "@/components/shared/price-tag";
import { StatusBadge } from "@/components/shared/status-badge";
import { getCategoryName } from "@/config/categories";
import type { EquipmentDetails } from "@/types/equipment";

const rentalTypeLabel = { daily: "Daily", weekly: "Weekly", monthly: "Monthly" } as const;

export function EquipmentDetailsView({ equipment, viewerRole }: { equipment: EquipmentDetails; viewerRole: string }) {
  const e = equipment;
  const available = e.availableQuantity > 0;
  const isCustomer = viewerRole === "customer";

  const specs: [string, string][] = [
    ["Category", getCategoryName(e.category)],
    ["Brand", e.brand],
    ["Model", e.model],
    ["Condition", e.condition],
    ["Rental type", rentalTypeLabel[e.rentalType]],
    ["Location", e.location],
  ];

  return (
    <div className="container-page py-8 md:py-12">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm text-muted-foreground">
        <Link href="/equipment" className="hover:text-foreground">
          All Equipment
        </Link>
        <ChevronRight className="size-4" aria-hidden />
        <span className="truncate text-foreground">{e.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
        {/* Left: media + information */}
        <div className="space-y-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border bg-muted shadow-card">
            <Image src={e.image} alt={e.name} fill priority sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            <span className="absolute top-4 left-4 rounded-md bg-background/90 px-2 py-1 font-mono text-[0.7rem] tracking-wider uppercase backdrop-blur">
              {getCategoryName(e.category)}
            </span>
          </div>

          <section className="space-y-3">
            <h2 className="heading-card text-xl">About this equipment</h2>
            <p className="leading-relaxed whitespace-pre-line text-muted-foreground">{e.description}</p>
          </section>

          <section className="space-y-3">
            <h2 className="heading-card text-xl">Specifications</h2>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-3">
              {specs.map(([label, value]) => (
                <div key={label} className="bg-card p-4">
                  <dt className="spec-label">{label}</dt>
                  <dd className="mt-1 font-medium">{value || "—"}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="space-y-3">
            <h2 className="heading-card flex items-center gap-2 text-xl">
              <FileText className="size-5 text-primary" aria-hidden />
              Rental terms &amp; conditions
            </h2>
            <div className="rounded-xl border border-dashed bg-card p-5 text-sm leading-relaxed whitespace-pre-line">
              {e.terms}
            </div>
          </section>
        </div>

        {/* Right: booking panel + owner */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="space-y-6 rounded-2xl border bg-card p-6 shadow-card">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={available ? "available" : "unavailable"} />
                {e.status !== "approved" && <StatusBadge status={e.status} />}
              </div>
              <h1 className="heading-section">{e.name}</h1>
              <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="size-4" aria-hidden />
                {e.location}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 border-y border-dashed py-5">
              <div>
                <p className="spec-label">Rental price</p>
                <PriceTag amount={e.rentalPrice} rentalType={e.rentalType} className="mt-1 [&>span:first-child]:text-2xl" />
              </div>
              <div>
                <p className="spec-label">Available quantity</p>
                <p className="mt-1 flex items-center gap-1.5 font-mono text-2xl font-semibold">
                  <Package className="size-5 text-primary" aria-hidden />
                  {e.availableQuantity}
                </p>
              </div>
            </div>

            {isCustomer ? (
              <div className="space-y-3">
                <BookingDialog
                  equipmentId={e._id}
                  equipmentName={e.name}
                  rentalPrice={e.rentalPrice}
                  rentalType={e.rentalType}
                  availableQuantity={e.availableQuantity}
                />
                <FavoriteButton equipmentId={e._id} initialFavorite={e.isFavorite} />
              </div>
            ) : (
              <p className="rounded-lg bg-muted p-3 text-sm text-muted-foreground">
                Booking and favorites are available to customer accounts. You&apos;re signed in as{" "}
                <span className="font-medium capitalize text-foreground">{viewerRole}</span>.
              </p>
            )}
          </div>

          <div className="space-y-4 rounded-2xl border bg-card p-6">
            <p className="spec-label">Owner information</p>
            <div className="flex items-center gap-3">
              <UserAvatar name={e.owner.name} image={e.owner.image} className="size-12" />
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 font-semibold">
                  <span className="truncate">{e.owner.name}</span>
                  <BadgeCheck className="size-4 shrink-0 text-primary" aria-label="Verified owner" />
                </p>
                <a
                  href={`mailto:${e.owner.email}`}
                  className="flex items-center gap-1.5 truncate text-sm text-muted-foreground hover:text-foreground"
                >
                  <Mail className="size-3.5 shrink-0" aria-hidden />
                  {e.owner.email}
                </a>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export function EquipmentDetailsSkeleton() {
  return (
    <div className="container-page grid gap-8 py-8 md:py-12 lg:grid-cols-[1.35fr_1fr] lg:gap-12" aria-busy="true">
      <div className="space-y-6">
        <div className="aspect-[4/3] animate-pulse rounded-2xl bg-muted" />
        <div className="h-32 animate-pulse rounded-xl bg-muted" />
      </div>
      <div className="h-96 animate-pulse rounded-2xl bg-muted" />
    </div>
  );
}
