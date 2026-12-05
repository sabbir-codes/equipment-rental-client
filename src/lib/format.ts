/** "2026-12-24" -> "Dec 24, 2026" (calendar day, timezone-independent). */
export function formatDay(isoDate: string): string {
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${isoDate.slice(0, 10)}T00:00:00Z`),
  );
}

/** ISO timestamp -> "Dec 24, 2026" in the viewer's timezone. */
export function formatTimestamp(iso: string): string {
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date(iso));
}
