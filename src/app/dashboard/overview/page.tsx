import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CalendarCheck, CircleCheck, Clock, DollarSign, Package, Users, Wrench } from "lucide-react";

import { MonthlyBarChart } from "@/components/dashboard/analytics/monthly-bar-chart";
import { StatCard } from "@/components/dashboard/analytics/stat-card";
import { ErrorState, PageHeader } from "@/components/dashboard/states";
import { formatPrice } from "@/components/shared/price-tag";
import { StaggerGrid } from "@/components/motion/reveal";
import { StatusBadge } from "@/components/shared/status-badge";
import { Skeleton } from "@/components/ui/skeleton";
import { dashboardHome } from "@/config/dashboard";
import { getAdminAnalytics, getOwnerAnalytics } from "@/lib/data/dashboard";
import { requireAuth } from "@/lib/session";
import type { AdminAnalytics, OwnerAnalytics } from "@/types/booking";

export const metadata: Metadata = { title: "Overview" };

const num = (n: number) => new Intl.NumberFormat("en-US").format(n);
const money = (n: number) => formatPrice(n);

function OverviewSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-32 rounded-xl" />)}
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Skeleton className="h-80 rounded-xl" />
        <Skeleton className="h-80 rounded-xl" />
      </div>
    </div>
  );
}

export default function OverviewPage() {
  return (
    <Suspense fallback={<><PageHeader title="Overview" /><OverviewSkeleton /></>}>
      <Overview />
    </Suspense>
  );
}

async function Overview() {
  const { token, role } = await requireAuth("/dashboard/overview");
  if (role === "customer") redirect(dashboardHome.customer);

  if (role === "admin") {
    const data = await getAdminAnalytics(token).catch(() => null);
    return (
      <>
        <PageHeader title="Platform overview" description="Live figures from the database. Revenue counts successful payments; refunds are excluded." />
        {data ? <AdminOverview data={data} /> : <ErrorState what="analytics" />}
      </>
    );
  }

  const data = await getOwnerAnalytics(token).catch(() => null);
  return (
    <>
      <PageHeader title="My rental business" description="Your listings, rentals and earnings. Earnings count successful payments; refunds are excluded." />
      {data ? <OwnerOverview data={data} /> : <ErrorState what="your analytics" />}
    </>
  );
}

function AdminOverview({ data }: { data: AdminAnalytics }) {
  const t = data.totals;
  const statuses = ["pending", "confirmed", "active", "completed", "cancelled"] as const;
  return (
    <div className="space-y-6">
      <StaggerGrid className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard icon={Users} label="Total users" value={num(t.users)} href="/dashboard/admin/users" />
        <StatCard icon={Package} label="Total equipment" value={num(t.equipment)} href="/dashboard/admin/equipment" />
        <StatCard icon={CalendarCheck} label="Total bookings" value={num(t.bookings)} href="/dashboard/admin/rentals" />
        <StatCard
          icon={Clock}
          label="Pending approvals"
          value={num(t.pendingApprovals)}
          hint={t.pendingApprovals ? "Listings waiting for review" : "Nothing waiting for review"}
          href="/dashboard/admin/equipment?status=pending"
        />
        <StatCard icon={CircleCheck} label="Completed rentals" value={num(t.completedRentals)} />
        <StatCard icon={DollarSign} label="Total revenue" value={money(t.revenue)} hint="All time, successful payments" />
      </StaggerGrid>

      <div className="grid gap-6 xl:grid-cols-2">
        <MonthlyBarChart
          title="Bookings per month"
          description="New bookings by month created, excluding cancelled"
          data={data.monthly}
          dataKey="bookings"
          label="Bookings"
          color="var(--chart-1)"
          valueFormat="number"
        />
        <MonthlyBarChart
          title="Revenue per month"
          description="Successful payments by month paid"
          data={data.monthly}
          dataKey="revenue"
          label="Revenue"
          color="var(--chart-2)"
          valueFormat="currency"
        />
      </div>

      <section className="rounded-xl border bg-card p-5 shadow-card">
        <h2 className="heading-card mb-3">Bookings by status</h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {statuses.map((s) => (
            <li key={s} className="flex flex-col items-start gap-1.5 rounded-lg bg-muted/50 p-3">
              <StatusBadge status={s} />
              <span className="font-mono text-xl font-semibold">{num(data.bookingsByStatus[s] ?? 0)}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function OwnerOverview({ data }: { data: OwnerAnalytics }) {
  const t = data.totals;
  return (
    <div className="space-y-6">
      <StaggerGrid className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Wrench}
          label="Listed equipment"
          value={num(t.listedEquipment)}
          hint={`${t.approvedEquipment} approved · ${t.pendingEquipment} pending`}
          href="/dashboard/my-equipment"
        />
        <StatCard icon={CircleCheck} label="Completed rentals" value={num(t.completedRentals)} href="/dashboard/equipment-rentals" />
        <StatCard icon={CalendarCheck} label="Upcoming & active" value={num(t.activeRentals)} hint="Paid rentals not yet completed" href="/dashboard/equipment-rentals" />
        <StatCard icon={DollarSign} label="Total earnings" value={money(t.earnings)} hint="All time, successful payments" />
      </StaggerGrid>

      <div className="grid gap-6 xl:grid-cols-2">
        <MonthlyBarChart
          title="Earnings per month"
          description="Successful payments for your equipment, by month paid"
          data={data.monthly}
          dataKey="earnings"
          label="Earnings"
          color="var(--chart-2)"
          valueFormat="currency"
        />
        <MonthlyBarChart
          title="Paid rentals per month"
          description="Rentals of your equipment paid each month"
          data={data.monthly}
          dataKey="rentals"
          label="Paid rentals"
          color="var(--chart-1)"
          valueFormat="number"
        />
      </div>
    </div>
  );
}
