"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";

import { NavLink } from "@/components/layout/nav-link";
import { SiteLogo } from "@/components/layout/site-logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/config/site";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[85vw] max-w-xs">
        <SheetHeader className="border-b">
          <SheetTitle asChild>
            <div>
              <SiteLogo />
            </div>
          </SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
        </SheetHeader>
        <nav className="flex flex-col gap-1 px-4" aria-label="Mobile">
          {siteConfig.mainNav.map((item) => (
            <NavLink key={item.href} href={item.href} variant="mobile" onClick={close}>
              {item.title}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-2 border-t p-4">
          <Button variant="outline" asChild>
            <Link href="/login" onClick={close}>
              Login
            </Link>
          </Button>
          <Button asChild>
            <Link href="/register" onClick={close}>
              Register
            </Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
