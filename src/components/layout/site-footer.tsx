import Link from "next/link";

import { XIcon } from "@/components/icons/x-icon";
import { SiteLogo } from "@/components/layout/site-logo";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { siteBackground } from "@/content/home";

export function SiteFooter() {
  return (
    <footer className="border-t bg-card">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4 lg:col-span-2">
          <SiteLogo />
          <p className="max-w-sm text-sm text-muted-foreground">{siteConfig.description}</p>
          <Button variant="outline" size="icon-sm" asChild>
            <a href={siteConfig.social.x} target="_blank" rel="noreferrer" aria-label="X">
              <XIcon className="size-3.5" />
            </a>
          </Button>
        </div>

        <div className="space-y-3">
          <p className="spec-label">Explore</p>
          <nav className="flex flex-col gap-2" aria-label="Footer">
            {siteConfig.mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.title}
              </Link>
            ))}
          </nav>
        </div>

        <div className="space-y-3">
          <p className="spec-label">Account</p>
          <nav className="flex flex-col gap-2" aria-label="Account">
            <Link href="/login" className="text-sm text-muted-foreground hover:text-foreground">
              Login
            </Link>
            <Link href="/register" className="text-sm text-muted-foreground hover:text-foreground">
              Register
            </Link>
          </nav>
        </div>
      </div>

      <div className="border-t">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted-foreground sm:flex-row">
          <span>
            &copy; {siteConfig.name}. All rights reserved. ·{" "}
            <a href={siteBackground.href} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:text-foreground hover:underline">
              {siteBackground.credit}
            </a>
          </span>
          <span className="font-mono tracking-wider uppercase">{siteConfig.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
