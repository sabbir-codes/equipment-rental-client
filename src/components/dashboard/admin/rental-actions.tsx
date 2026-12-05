"use client";

import { Ban, CircleCheck, Play } from "lucide-react";

import { ConfirmAction } from "@/components/dashboard/admin/confirm-action";
import { formatPrice } from "@/components/shared/price-tag";
import type { BookingView } from "@/types/booking";

/** Lifecycle actions for one booking. The API validates every transition (409 otherwise). */
export function RentalActions({ booking }: { booking: BookingView }) {
  const paid = booking.paymentStatus === "paid";
  const pendingCheckout = booking.bookingStatus === "pending" && booking.paymentStatus === "unpaid";
  const call = (status: string) => () => ({ path: `/api/bookings/${booking._id}/status`, method: "PATCH" as const, body: { status } });
  const who = <><strong>{booking.equipment.name}</strong> for {booking.customer.name}</>;

  const canProgress = paid && ["confirmed", "active"].includes(booking.bookingStatus);
  if (!pendingCheckout && !canProgress) return <span className="text-xs text-muted-foreground">No actions</span>;

  return (
    <div className="flex flex-wrap items-center justify-end gap-1">
      {paid && booking.bookingStatus === "confirmed" && (
        <ConfirmAction
          label={<><Play />Start</>}
          ariaLabel={`Mark ${booking.equipment.name} rental active`}
          title="Mark rental as active?"
          description={<p>{who} has been handed over and the rental period has started.</p>}
          confirmLabel="Mark active"
          request={call("active")}
          successMessage="Rental marked active"
        />
      )}
      {paid && ["confirmed", "active"].includes(booking.bookingStatus) && (
        <ConfirmAction
          label={<><CircleCheck />Complete</>}
          ariaLabel={`Complete ${booking.equipment.name} rental`}
          title="Mark rental as completed?"
          description={<p>{who} has been returned. This can&apos;t be undone.</p>}
          confirmLabel="Complete"
          request={call("completed")}
          successMessage="Rental completed"
        />
      )}
      {(pendingCheckout || (paid && ["confirmed", "active"].includes(booking.bookingStatus))) && (
        <ConfirmAction
          label={<><Ban />{paid ? "Cancel & refund" : "Cancel"}</>}
          ariaLabel={`Cancel ${booking.equipment.name} rental`}
          className="text-destructive hover:text-destructive"
          destructive
          title={paid ? "Cancel and refund this rental?" : "Cancel this checkout?"}
          description={
            paid ? (
              <p>{who} will be cancelled and <strong>{formatPrice(booking.totalAmount)}</strong> refunded to the customer through Stripe.</p>
            ) : (
              <p>The unpaid checkout for {who} will be cancelled and the held units released.</p>
            )
          }
          confirmLabel={paid ? "Cancel & refund" : "Cancel checkout"}
          request={call("cancelled")}
          successMessage={paid ? "Rental cancelled and refunded" : "Checkout cancelled"}
        />
      )}
    </div>
  );
}
