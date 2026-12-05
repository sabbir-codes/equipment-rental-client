"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";

import { cn } from "@/lib/utils";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: "desktop" | "mobile";
  onClick?: () => void;
}

/** Nav link with active state: sliding accent underline (desktop) or tinted row (mobile). */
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
        active && "text-foreground",
      )}
    >
      {children}
      {active && (
        // Shared layoutId: the underline slides from the old link to the new one.
        <motion.span
          layoutId="site-nav-underline"
          className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-signal"
          transition={{ type: "spring", stiffness: 500, damping: 40 }}
          aria-hidden
        />
      )}
    </Link>
  );
}
