import { Suspense } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";

import { MobileNav } from "@/components/layout/mobile-nav";
import { NavLink } from "@/components/layout/nav-link";
import { SiteLogo } from "@/components/layout/site-logo";
import { UserNav } from "@/components/layout/user-nav";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

/** Plain links shown while the active-state links (which read the URL) stream in. */
function StaticNavLinks() {
  return siteConfig.mainNav.map((item) => (
    <Link key={item.href} href={item.href} className="py-2 text-sm font-medium text-muted-foreground">
      {item.title}
    </Link>
  ));
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <SiteLogo />

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          <Suspense fallback={<StaticNavLinks />}>
            {siteConfig.mainNav.map((item) => (
              <NavLink key={item.href} href={item.href}>
                {item.title}
              </NavLink>
            ))}
          </Suspense>
        </nav>

        <div className="hidden md:block">
          <UserNav />
        </div>

        <Suspense
          fallback={
            <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu" disabled>
              <Menu className="size-5" />
            </Button>
          }
        >
          <MobileNav />
        </Suspense>
      </div>
    </header>
  );
}
