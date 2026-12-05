import type { LucideIcon } from "lucide-react";
import { CalendarClock, ChartColumn, ClipboardList, Heart, PackagePlus, Receipt, ShieldCheck, UserRound, Users, Wrench } from "lucide-react";

export type Role = "customer" | "owner" | "admin";

export interface DashboardNavItem {
  title: string;
  href: string;
  icon: LucideIcon;
}

const overview: DashboardNavItem = { title: "Overview", href: "/dashboard/overview", icon: ChartColumn };
const profile: DashboardNavItem = { title: "My Profile", href: "/dashboard/profile", icon: UserRound };

/** Sidebar links per role. */
export const dashboardNav: Record<Role, DashboardNavItem[]> = {
  customer: [
    { title: "My Rentals", href: "/dashboard/rentals", icon: CalendarClock },
    { title: "Favorites", href: "/dashboard/favorites", icon: Heart },
    profile,
  ],
  owner: [
    overview,
    { title: "Add Equipment", href: "/dashboard/my-equipment/new", icon: PackagePlus },
    { title: "My Equipment", href: "/dashboard/my-equipment", icon: Wrench },
    { title: "Equipment Rentals", href: "/dashboard/equipment-rentals", icon: ClipboardList },
    profile,
  ],
  admin: [
    overview,
    { title: "All Users", href: "/dashboard/admin/users", icon: Users },
    { title: "All Equipment", href: "/dashboard/admin/equipment", icon: ShieldCheck },
    { title: "All Rentals", href: "/dashboard/admin/rentals", icon: Receipt },
    profile,
  ],
};

/** Where /dashboard lands for each role. */
export const dashboardHome: Record<Role, string> = {
  customer: "/dashboard/rentals",
  owner: "/dashboard/overview",
  admin: "/dashboard/overview",
};

export const toRole = (value: unknown): Role =>
  value === "owner" || value === "admin" ? value : "customer";
