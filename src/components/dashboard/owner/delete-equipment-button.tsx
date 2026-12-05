"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { authedFetch } from "@/lib/api-client";

export function DeleteEquipmentButton({ id, name }: { id: string; name: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [refreshing, startTransition] = useTransition();

  async function remove() {
    setDeleting(true);
    try {
      await authedFetch(`/api/equipment/${id}`, { method: "DELETE" });
      toast.success(`Deleted “${name}”`);
      setOpen(false);
      startTransition(() => router.refresh());
    } catch (error) {
      // e.g. 409 when paid rentals are still upcoming
      toast.error((error as Error).message || "Couldn't delete equipment");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon-sm" className="text-destructive hover:text-destructive" aria-label={`Delete ${name}`} disabled={refreshing}>
          {refreshing ? <Loader2 className="animate-spin" /> : <Trash2 />}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Delete this equipment?</DialogTitle>
          <DialogDescription>
            “{name}” will be removed from the catalogue and from customers&apos; favorites. This can&apos;t be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline" disabled={deleting}>Cancel</Button>
          </DialogClose>
          <Button variant="destructive" onClick={remove} disabled={deleting}>
            {deleting && <Loader2 className="animate-spin" />}
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
