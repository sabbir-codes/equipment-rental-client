import { Suspense } from "react";
import type { Metadata } from "next";

import { DashboardNav } from "@/components/dashboard/dashboard-nav";
import { DashboardTopbar } from "@/components/dashboard/dashboard-topbar";

export const metadata: Metadata = { title: { default: "Dashboard", template: "%s | Dashboard" } };

/** Full-width dashboard shell: ink sidebar on desktop, slide-out menu on mobile. */
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <DashboardTopbar />
      <div className="flex flex-1">
        <aside className="hidden w-64 shrink-0 border-r border-sidebar-border bg-sidebar text-sidebar-foreground lg:block">
          <div className="sticky top-16">
            <Suspense>
              <DashboardNav />
            </Suspense>
          </div>
        </aside>
        <main className="min-w-0 flex-1 bg-muted/30 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
