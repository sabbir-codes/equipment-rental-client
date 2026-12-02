"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: "desktop" | "mobile";
  onClick?: () => void;
}

/** Nav link with active state: amber underline (desktop) or tinted row (mobile). */
export function NavLink({ href, children, variant = "desktop", onClick }: NavLinkProps) {
  const pathname = usePathname();
  const active = href === "/" ? pathname === "/" : pathname.startsWith(href);

  if (variant === "mobile") {
    return (
      <Link
        href={href}
        onClick={onClick}
        aria-current={active ? "page" : undefined}
        className={cn(
          "rounded-md px-3 py-2.5 text-sm font-medium transition-colors hover:bg-accent",
          active && "bg-accent text-accent-foreground",
        )}
      >
        {children}
      </Link>
    );
  }

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
        "after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:origin-left after:scale-x-0 after:bg-signal after:transition-transform",
        active && "text-foreground after:scale-x-100",
      )}
    >
      {children}
    </Link>
  );
}
