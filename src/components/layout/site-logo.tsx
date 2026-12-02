import Link from "next/link";
import { Wrench } from "lucide-react";

import { siteConfig } from "@/config/site";

export function SiteLogo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label={`${siteConfig.name} home`}>
      <span className="relative flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Wrench className="size-4.5" aria-hidden />
        <span className="absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full bg-signal ring-2 ring-background" />
      </span>
      <span className="font-display text-xl font-semibold tracking-tight">{siteConfig.name}</span>
    </Link>
  );
}
