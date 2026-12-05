"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { ApiError } from "@/lib/api";
import { authedFetch } from "@/lib/api-client";

export function RemoveFavoriteButton({ equipmentId, name }: { equipmentId: string; name: string }) {
  const router = useRouter();
  const [removing, setRemoving] = useState(false);
  const [isRefreshing, startTransition] = useTransition();

  async function remove() {
    setRemoving(true);
    try {
      await authedFetch(`/api/favorites/${equipmentId}`, { method: "DELETE" }).catch((error) => {
        if (!(error instanceof ApiError && error.status === 404)) throw error; // already gone
      });
      toast.success(`Removed “${name}” from favorites`);
      startTransition(() => router.refresh());
    } catch (error) {
      toast.error((error as Error).message || "Couldn't remove favorite");
    } finally {
      setRemoving(false);
    }
  }

  const busy = removing || isRefreshing;
  return (
    <Button variant="ghost" size="sm" onClick={remove} disabled={busy} className="text-destructive hover:text-destructive" aria-label={`Remove ${name} from favorites`}>
      {busy ? <Loader2 className="animate-spin" /> : <Trash2 />}
      Remove
    </Button>
  );
}
