"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";

import { Skeleton } from "@/components/ui/skeleton";
import { dashboardNav, toRole } from "@/config/dashboard";
import { useSession } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

/** Role-aware sidebar links. Visual only — every page and API checks access itself. */
export function DashboardNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  // The sidebar and the mobile menu each render this nav; keep their highlights independent.
  const layoutGroup = onNavigate ? "mobile" : "sidebar";
  const { data: session, isPending } = useSession();

  if (isPending) {
    return (
      <div className="space-y-2 p-3">
        {Array.from({ length: 3 }, (_, i) => (
          <Skeleton key={i} className="h-10 bg-sidebar-accent" />
        ))}
      </div>
    );
  }

  const role = toRole(session?.user.role);
  const items = dashboardNav[role];
  // The most specific matching link wins (e.g. /my-equipment/new over /my-equipment).
  const activeHref = items
    .filter(({ href }) => pathname === href || pathname.startsWith(`${href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;

  return (
    <nav className="flex flex-col gap-1 p-3" aria-label="Dashboard">
      <p className="spec-label px-3 pt-2 pb-3 text-sidebar-foreground/60 capitalize">{role} dashboard</p>
      {items.map(({ title, href, icon: Icon }) => {
        const active = href === activeHref;
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              active
                ? "text-sidebar-primary-foreground"
                : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
            )}
          >
            {active && (
              // The highlight slides between items when the page changes.
              <motion.span
                layoutId={`dashboard-nav-active-${layoutGroup}`}
                className="absolute inset-0 rounded-lg bg-sidebar-primary"
                transition={{ type: "spring", stiffness: 500, damping: 40 }}
                aria-hidden
              />
            )}
            <Icon className="relative size-4" aria-hidden />
            <span className="relative">{title}</span>
          </Link>
        );
      })}
    </nav>
  );
}
