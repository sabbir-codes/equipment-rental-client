import Link from "next/link";
import { CloudOff, ShieldAlert, type LucideIcon } from "lucide-react";

import { RetryButton } from "@/components/shared/retry-button";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export function PageHeader({ title, description, children }: { title: string; description?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div className="space-y-1">
        <h1 className="heading-section text-2xl sm:text-3xl">{title}</h1>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      {children}
    </div>
  );
}

function StateCard({ icon: Icon, title, description, action }: { icon: LucideIcon; title: string; description: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed bg-card px-6 py-14 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary">
        <Icon className="size-6" aria-hidden />
      </span>
      <h2 className="heading-card">{title}</h2>
      <p className="max-w-sm text-sm text-muted-foreground">{description}</p>
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

export function EmptyState(props: { icon: LucideIcon; title: string; description: string; actionLabel: string; actionHref: string }) {
  return (
    <StateCard
      icon={props.icon}
      title={props.title}
      description={props.description}
      action={
        <Button asChild>
          <Link href={props.actionHref}>{props.actionLabel}</Link>
        </Button>
      }
    />
  );
}

export function ErrorState({ what }: { what: string }) {
  return (
    <StateCard
      icon={CloudOff}
      title={`Couldn't load ${what}`}
      description="The service isn't responding right now. Please try again in a moment."
      action={<RetryButton />}
    />
  );
}

export function RoleNotice({ role, needed }: { role: string; needed: string }) {
  return (
    <StateCard
      icon={ShieldAlert}
      title="Not available for your account"
      description={`This section is for ${needed} accounts. You're signed in as ${role}.`}
      action={
        <Button variant="outline" asChild>
          <Link href="/dashboard/profile">Go to my profile</Link>
        </Button>
      }
    />
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="overflow-hidden rounded-xl border bg-card" aria-busy="true" aria-label="Loading">
      <Skeleton className="h-11 rounded-none" />
      <div className="divide-y">
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="flex items-center gap-4 p-4">
            <Skeleton className="size-12 rounded-lg" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-3 w-1/4" />
            </div>
            <Skeleton className="hidden h-6 w-20 sm:block" />
          </div>
        ))}
      </div>
    </div>
  );
}
