import Link from "next/link";
import type { LucideIcon } from "lucide-react";

/** Headline number tile. Text uses text tokens; the icon chip carries the accent. */
export function StatCard({
  icon: Icon,
  label,
  value,
  hint,
  href,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  hint?: string;
  href?: string;
}) {
  const body = (
    <>
      <div className="flex items-center justify-between gap-3">
        <span className="spec-label">{label}</span>
        <span className="flex size-9 items-center justify-center rounded-lg bg-secondary text-primary">
          <Icon className="size-4.5" aria-hidden />
        </span>
      </div>
      <p className="font-mono text-2xl font-semibold tracking-tight sm:text-3xl">{value}</p>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </>
  );
  const className = "flex h-full flex-col gap-2 rounded-xl border bg-card p-5 shadow-card";
  return href ? (
    <Link href={href} className={`${className} transition-shadow hover:shadow-lift`}>{body}</Link>
  ) : (
    <div className={className}>{body}</div>
  );
}
