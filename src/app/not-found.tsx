import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, PackageSearch } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="bg-blueprint flex flex-1 items-center">
      <Reveal className="container-page section-y flex flex-col items-center text-center">
        <span className="mb-6 flex size-16 items-center justify-center rounded-2xl bg-secondary text-primary">
          <PackageSearch className="size-8" aria-hidden />
        </span>
        <p className="eyebrow">Error 404</p>
        <h1 className="heading-display mt-3">Nothing on this shelf</h1>
        <p className="text-lead mt-4 max-w-md">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. The equipment you need is probably one search away.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/equipment">Browse equipment</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/">
              <ArrowLeft />
              Back to {siteConfig.name}
            </Link>
          </Button>
        </div>
      </Reveal>
    </main>
  );
}
