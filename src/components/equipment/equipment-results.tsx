import Link from "next/link";
import { CloudOff, PackageSearch } from "lucide-react";

import { EquipmentCard } from "@/components/equipment/equipment-card";
import { equipmentGridClass } from "@/components/equipment/equipment-grid-skeleton";
import { EquipmentPagination } from "@/components/equipment/equipment-pagination";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { RetryButton } from "@/components/shared/retry-button";
import { Button } from "@/components/ui/button";
import { getEquipmentList } from "@/lib/data/equipment";
import type { EquipmentQuery } from "@/lib/equipment-query";
import type { EquipmentListResponse } from "@/types/equipment";

function StateMessage({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: typeof PackageSearch;
  title: string;
  description: string;
  action: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed bg-card px-6 py-16 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary">
        <Icon className="size-6" aria-hidden />
      </span>
      <h2 className="heading-card">{title}</h2>
      <p className="max-w-sm text-sm text-muted-foreground">{description}</p>
      <div className="mt-2">{action}</div>
    </div>
  );
}

export async function EquipmentResults({ query }: { query: EquipmentQuery }) {
  let data: EquipmentListResponse;
  try {
    data = await getEquipmentList(query);
  } catch (error) {
    console.error("[equipment] list request failed:", (error as Error).message);
    return (
      <StateMessage
        icon={CloudOff}
        title="Couldn't load equipment"
        description="The equipment service isn't responding right now. Please try again in a moment."
        action={<RetryButton />}
      />
    );
  }

  const { items, meta } = data;

  if (items.length === 0) {
    return (
      <StateMessage
        icon={PackageSearch}
        title="No equipment matches your filters"
        description="Try a different search term, widen the price range or clear some filters."
        action={
          <Button variant="outline" asChild>
            <Link href="/equipment">Clear all filters</Link>
          </Button>
        }
      />
    );
  }

  const from = (meta.page - 1) * meta.limit + 1;
  const to = from + items.length - 1;

  return (
    <div className="space-y-8">
      <p className="text-sm text-muted-foreground" aria-live="polite">
        Showing <span className="font-mono font-medium text-foreground">{from}–{to}</span> of{" "}
        <span className="font-mono font-medium text-foreground">{meta.total}</span> items
      </p>
      <Stagger className={equipmentGridClass} stagger={0.05}>
        {items.map((item) => (
          <StaggerItem key={item._id} className="h-full" lift>
            <EquipmentCard equipment={item} />
          </StaggerItem>
        ))}
      </Stagger>
      <EquipmentPagination query={query} meta={meta} />
    </div>
  );
}
