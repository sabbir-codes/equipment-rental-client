"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import { formatPrice } from "@/components/shared/price-tag";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";

/** Formatter names (functions can't be passed from Server to Client Components). */
const formatters = {
  number: (v: number) => new Intl.NumberFormat("en-US").format(v),
  currency: (v: number) => formatPrice(v),
} as const;
export type ValueFormat = keyof typeof formatters;

const monthShort = (key: string) =>
  new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" }).format(new Date(`${key}-01T00:00:00Z`));
const monthLong = (key: string) =>
  new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${key}-01T00:00:00Z`));

/**
 * One series per chart (one axis, no legend — the title names it).
 * Thin bars with rounded data-ends, recessive horizontal grid, hover tooltip,
 * and a visually hidden table for screen readers.
 */
type MonthRow = { month: string } & Record<string, number | string>;

export function MonthlyBarChart({
  title,
  description,
  data,
  dataKey,
  label,
  color,
  valueFormat = "number",
}: {
  title: string;
  description: string;
  data: MonthRow[];
  dataKey: string;
  label: string;
  /** CSS color, e.g. "var(--chart-1)". */
  color: string;
  valueFormat?: ValueFormat;
}) {
  const format = formatters[valueFormat];
  const config = { [dataKey]: { label, color } } satisfies ChartConfig;
  const total = data.reduce((t, d) => t + Number(d[dataKey] ?? 0), 0);

  return (
    <section className="rounded-xl border bg-card p-5 shadow-card" aria-labelledby={`chart-${dataKey}`}>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 id={`chart-${dataKey}`} className="heading-card">{title}</h2>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
        <p className="sm:text-right">
          <span className="spec-label block">Last 12 months</span>
          <span className="font-mono text-lg font-semibold">{format(total)}</span>
        </p>
      </div>

      <ChartContainer config={config} className="aspect-auto h-64 w-full" aria-hidden>
        <BarChart data={data} margin={{ top: 4, right: 4, left: 4, bottom: 0 }} barCategoryGap="28%">
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} tickFormatter={monthShort} interval="preserveStartEnd" minTickGap={8} />
          <YAxis tickLine={false} axisLine={false} width={56} tickFormatter={(v: number) => format(v)} allowDecimals={false} />
          <ChartTooltip
            cursor={{ fillOpacity: 0.4 }}
            content={
              <ChartTooltipContent
                labelFormatter={(_, payload) => monthLong(String(payload?.[0]?.payload?.month ?? ""))}
                formatter={(value) => (
                  <span className="flex w-full items-center justify-between gap-4">
                    <span className="text-muted-foreground">{label}</span>
                    <span className="font-mono font-medium text-foreground">{format(Number(value))}</span>
                  </span>
                )}
              />
            }
          />
          <Bar dataKey={dataKey} fill={`var(--color-${dataKey})`} radius={[4, 4, 0, 0]} maxBarSize={32} />
        </BarChart>
      </ChartContainer>

      <table className="sr-only">
        <caption>{title}</caption>
        <thead>
          <tr><th scope="col">Month</th><th scope="col">{label}</th></tr>
        </thead>
        <tbody>
          {data.map((d) => (
            <tr key={d.month}><th scope="row">{monthLong(d.month)}</th><td>{format(Number(d[dataKey] ?? 0))}</td></tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
