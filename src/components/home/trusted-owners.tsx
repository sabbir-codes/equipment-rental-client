import Link from "next/link";
import { BadgeCheck, MapPin, Star } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { mockTrustedOwners } from "@/mocks/owners";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function TrustedOwners() {
  return (
    <section className="section-y border-y bg-card">
      <div className="container-page space-y-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Trusted owners"
            title="Meet the people behind the gear"
            description="Top-rated owners with a track record of on-time, well-maintained rentals."
          />
          <Button variant="signal" asChild className="w-fit">
            <Link href="/register">Become an owner</Link>
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {mockTrustedOwners.map((owner, index) => (
            <Reveal key={owner.name} delay={index * 0.08} className="h-full">
              <article className="flex h-full flex-col gap-4 rounded-xl border bg-background p-5">
                <div className="flex items-center gap-3">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-secondary font-display text-lg font-semibold text-primary">
                    {initials(owner.name)}
                  </span>
                  <div className="min-w-0">
                    <h3 className="flex items-center gap-1.5 font-semibold">
                      <span className="truncate">{owner.name}</span>
                      <BadgeCheck className="size-4 shrink-0 text-primary" aria-label="Verified" />
                    </h3>
                    <p className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="size-3.5" aria-hidden />
                      {owner.location}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{owner.specialty}</p>
                <dl className="mt-auto grid grid-cols-2 gap-3 border-t border-dashed pt-4">
                  <div>
                    <dt className="spec-label">Rating</dt>
                    <dd className="mt-1 flex items-center gap-1 font-mono text-sm font-semibold">
                      <Star className="size-3.5 fill-signal text-signal" aria-hidden />
                      {owner.rating.toFixed(1)}
                    </dd>
                  </div>
                  <div>
                    <dt className="spec-label">Listings</dt>
                    <dd className="mt-1 font-mono text-sm font-semibold">{owner.listings}</dd>
                  </div>
                </dl>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
