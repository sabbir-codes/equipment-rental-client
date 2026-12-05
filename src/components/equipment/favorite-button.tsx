"use client";

import { useState } from "react";
import { Heart, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { ApiError } from "@/lib/api";
import { authedFetch } from "@/lib/api-client";
import { cn } from "@/lib/utils";

export function FavoriteButton({ equipmentId, initialFavorite }: { equipmentId: string; initialFavorite: boolean }) {
  const [isFavorite, setIsFavorite] = useState(initialFavorite);
  const [pending, setPending] = useState(false);

  async function toggle() {
    setPending(true);
    try {
      if (isFavorite) {
        // 404 = already gone (e.g. removed in another tab): the end state is the same.
        await authedFetch(`/api/favorites/${equipmentId}`, { method: "DELETE" }).catch((error) => {
          if (!(error instanceof ApiError && error.status === 404)) throw error;
        });
        setIsFavorite(false);
        toast.success("Removed from favorites");
      } else {
        await authedFetch("/api/favorites", { method: "POST", body: JSON.stringify({ equipmentId }) });
        setIsFavorite(true);
        toast.success("Added to favorites");
      }
    } catch (error) {
      toast.error((error as Error).message || "Couldn't update favorites");
    } finally {
      setPending(false);
    }
  }

  return (
    <Button
      variant="outline"
      size="lg"
      onClick={toggle}
      disabled={pending}
      aria-pressed={isFavorite}
      className={cn("w-full", isFavorite && "border-destructive/30 text-destructive hover:text-destructive")}
    >
      {pending ? <Loader2 className="animate-spin" /> : <Heart className={cn(isFavorite && "fill-current")} />}
      {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
    </Button>
  );
}
