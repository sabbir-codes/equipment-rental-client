import { Skeleton } from "@/components/ui/skeleton";

export const equipmentGridClass = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";

export function EquipmentGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className={equipmentGridClass} aria-busy="true" aria-label="Loading equipment">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="overflow-hidden rounded-xl border bg-card">
          <Skeleton className="aspect-[4/3] rounded-none" />
          <div className="space-y-3 p-5">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-9 w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}
