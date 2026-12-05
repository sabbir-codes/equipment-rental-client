"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, Menu, Store } from "lucide-react";
import { toast } from "sonner";

import { DashboardNav } from "@/components/dashboard/dashboard-nav";
import { SiteLogo } from "@/components/layout/site-logo";
import { UserAvatar } from "@/components/layout/user-nav";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { signOut, useSession } from "@/lib/auth-client";

export function DashboardTopbar() {
  const router = useRouter();
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);

  async function logout() {
    await signOut();
    toast.success("You've been logged out");
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-background/90 px-4 backdrop-blur sm:px-6">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open dashboard menu">
            <Menu className="size-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-72 border-sidebar-border bg-sidebar p-0 text-sidebar-foreground">
          <SheetHeader className="border-b border-sidebar-border">
            <SheetTitle className="text-sidebar-foreground">Dashboard</SheetTitle>
            <SheetDescription className="sr-only">Dashboard navigation</SheetDescription>
          </SheetHeader>
          <Suspense>
            <DashboardNav onNavigate={() => setOpen(false)} />
          </Suspense>
        </SheetContent>
      </Sheet>

      <SiteLogo />

      <div className="ml-auto flex items-center gap-2">
        <Button variant="ghost" asChild className="hidden sm:inline-flex">
          <Link href="/equipment">
            <Store />
            Browse equipment
          </Link>
        </Button>
        {session && (
          <div className="flex items-center gap-2">
            <div className="hidden text-right md:block">
              <p className="text-sm leading-tight font-medium">{session.user.name}</p>
              <p className="text-xs text-muted-foreground capitalize">{session.user.role}</p>
            </div>
            <UserAvatar name={session.user.name} image={session.user.image} />
          </div>
        )}
        <Button variant="ghost" size="icon" onClick={logout} aria-label="Log out">
          <LogOut />
        </Button>
      </div>
    </header>
  );
}
