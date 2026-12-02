import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-blueprint absolute inset-0 -z-10" aria-hidden />
      <div className="container-page section-y flex flex-col items-center gap-6 text-center md:py-32">
        <span className="eyebrow inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1.5">
          <ShieldCheck className="size-3.5" aria-hidden />
          Verified owners · Secure payments
        </span>
        <h1 className="heading-display max-w-4xl">
          Rent the right equipment, <span className="text-primary">right when you need it</span>
        </h1>
        <p className="text-lead max-w-2xl">{siteConfig.description}</p>
        <div className="flex w-full flex-col gap-3 xs:w-auto xs:flex-row">
          <Button size="xl" variant="signal" asChild>
            <Link href="/equipment">
              Browse Equipment
              <ArrowRight />
            </Link>
          </Button>
          <Button size="xl" variant="outline" asChild>
            <Link href="/register">List Your Equipment</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
