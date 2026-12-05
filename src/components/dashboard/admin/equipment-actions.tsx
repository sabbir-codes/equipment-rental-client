"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Eye, Pencil, X } from "lucide-react";

import { ConfirmAction } from "@/components/dashboard/admin/confirm-action";
import { DeleteEquipmentButton } from "@/components/dashboard/owner/delete-equipment-button";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import type { AdminEquipmentRow } from "@/types/booking";

/** Approve / Reject (with reason) / View / Edit / Delete — all via protected admin APIs. */
export function EquipmentActions({ item }: { item: AdminEquipmentRow }) {
  const [reason, setReason] = useState("");
  const reasonOk = reason.trim() === "" || reason.trim().length >= 3;

  return (
    <div className="flex flex-wrap items-center justify-end gap-1">
      {item.status !== "approved" && (
        <ConfirmAction
          label={<><Check />Approve</>}
          ariaLabel={`Approve ${item.name}`}
          className="border-success/30 text-success hover:text-success"
          title="Approve this equipment?"
          description={<p><strong>{item.name}</strong> by {item.owner.name} will appear in the public catalogue and can be booked.</p>}
          confirmLabel="Approve"
          request={() => ({ path: `/api/equipment/${item._id}/status`, method: "PATCH", body: { status: "approved" } })}
          successMessage={`Approved “${item.name}”`}
        />
      )}
      {item.status !== "rejected" && (
        <ConfirmAction
          label={<><X />Reject</>}
          ariaLabel={`Reject ${item.name}`}
          className="text-destructive hover:text-destructive"
          title="Reject this equipment?"
          description={<p><strong>{item.name}</strong> will be hidden from the catalogue. The owner sees the reason in their dashboard.</p>}
          confirmLabel="Reject"
          destructive
          canSubmit={() => reasonOk}
          request={() => ({ path: `/api/equipment/${item._id}/status`, method: "PATCH", body: { status: "rejected", ...(reason.trim() && { reason: reason.trim() }) } })}
          successMessage={`Rejected “${item.name}”`}
        >
          <Field data-invalid={!reasonOk || undefined}>
            <FieldLabel htmlFor={`reason-${item._id}`}>Reason (optional)</FieldLabel>
            <Textarea id={`reason-${item._id}`} rows={3} maxLength={500} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. Photo is unclear, please upload a clearer one." />
            <FieldDescription className={!reasonOk ? "text-destructive" : undefined}>
              {reasonOk ? "Shown to the owner." : "Use at least 3 characters, or leave it empty."}
            </FieldDescription>
          </Field>
        </ConfirmAction>
      )}
      <Button variant="ghost" size="icon-sm" asChild>
        <Link href={`/equipment/${item._id}`} aria-label={`View ${item.name}`}><Eye /></Link>
      </Button>
      <Button variant="ghost" size="icon-sm" asChild>
        <Link href={`/dashboard/my-equipment/${item._id}/edit`} aria-label={`Edit ${item.name}`}><Pencil /></Link>
      </Button>
      <DeleteEquipmentButton id={item._id} name={item.name} />
    </div>
  );
}
