"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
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

type ButtonProps = React.ComponentProps<typeof Button>;

export interface ConfirmActionProps {
  /** Trigger button content + style. */
  label: React.ReactNode;
  ariaLabel?: string;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
  disabled?: boolean;
  title: string;
  description: React.ReactNode;
  confirmLabel: string;
  destructive?: boolean;
  /** Protected admin API call. `body` may be computed from extra inputs (see `children`). */
  request: () => { path: string; method: "PATCH" | "DELETE" | "POST"; body?: unknown };
  successMessage: string;
  /** Extra form content inside the dialog (e.g. a reason field). */
  children?: React.ReactNode;
  /** Return false to block submission (e.g. failed validation). */
  canSubmit?: () => boolean;
}

/** Button -> confirmation dialog -> protected API call -> toast -> refresh. */
export function ConfirmAction(props: ConfirmActionProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [refreshing, startTransition] = useTransition();

  async function confirm() {
    if (props.canSubmit && !props.canSubmit()) return;
    setBusy(true);
    try {
      const { path, method, body } = props.request();
      await authedFetch(path, { method, body: body === undefined ? undefined : JSON.stringify(body) });
      toast.success(props.successMessage);
      setOpen(false);
      startTransition(() => router.refresh());
    } catch (error) {
      toast.error((error as Error).message || "Action failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant={props.variant ?? "outline"}
          size={props.size ?? "sm"}
          className={props.className}
          disabled={props.disabled || refreshing}
          aria-label={props.ariaLabel}
        >
          {refreshing ? <Loader2 className="animate-spin" /> : props.label}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{props.title}</DialogTitle>
          <DialogDescription asChild>
            <div>{props.description}</div>
          </DialogDescription>
        </DialogHeader>
        {props.children}
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline" disabled={busy}>Cancel</Button>
          </DialogClose>
          <Button variant={props.destructive ? "destructive" : "default"} onClick={confirm} disabled={busy}>
            {busy && <Loader2 className="animate-spin" />}
            {props.confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
