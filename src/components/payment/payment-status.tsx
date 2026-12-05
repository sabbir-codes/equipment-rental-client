"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CircleCheck, CircleX, Clock, Loader2 } from "lucide-react";

import { formatPrice } from "@/components/shared/price-tag";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { authedFetch } from "@/lib/api-client";

interface BookingView {
  _id: string;
  equipmentId: string;
  equipment: { name: string };
  startDate: string;
  endDate: string;
  days: number;
  quantity: number;
  totalAmount: number;
  bookingStatus: "pending" | "confirmed" | "active" | "completed" | "cancelled";
  paymentStatus: "unpaid" | "paid" | "failed" | "refunded";
}

interface CheckoutStatus {
  booking: BookingView;
  payment: { status: string; amount: number; transactionId: string | null; paidAt: string | null } | null;
}

const POLL_MS = 2000;
const MAX_POLLS = 15;

function Shell({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="container-page section-y">
      <div className="mx-auto flex max-w-lg flex-col items-center gap-4 rounded-2xl border bg-card p-8 text-center shadow-card">
        {icon}
        <h1 className="heading-section">{title}</h1>
        {children}
      </div>
    </div>
  );
}

function Summary({ booking, transactionId }: { booking: BookingView; transactionId?: string | null }) {
  const rows: [string, React.ReactNode][] = [
    ["Equipment", booking.equipment.name],
    ["Dates", `${booking.startDate} → ${booking.endDate}`],
    ["Quantity", booking.quantity],
    ["Total", <span key="t" className="font-mono">{formatPrice(booking.totalAmount)}</span>],
    ["Booking", <StatusBadge key="b" status={booking.bookingStatus} />],
    ["Payment", <StatusBadge key="p" status={booking.paymentStatus} />],
  ];
  if (transactionId) rows.push(["Transaction", <span key="x" className="font-mono text-xs break-all">{transactionId}</span>]);
  return (
    <dl className="w-full divide-y rounded-xl border text-left text-sm">
      {rows.map(([label, value]) => (
        <div key={label} className="flex items-center justify-between gap-4 px-4 py-2.5">
          <dt className="text-muted-foreground">{label}</dt>
          <dd className="text-right font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Success page: status comes from the server (webhook-verified), never from the redirect itself. */
export function PaymentSuccess() {
  const sessionId = useSearchParams().get("session_id");
  const [data, setData] = useState<CheckoutStatus | null>(null);
  const [error, setError] = useState<string | null>(sessionId ? null : "Missing payment session.");
  const [polls, setPolls] = useState(0);

  const settled = data && data.booking.paymentStatus !== "unpaid";
  const gaveUp = !settled && polls >= MAX_POLLS;

  useEffect(() => {
    if (!sessionId || settled || gaveUp || error) return;
    const timer = setTimeout(
      async () => {
        try {
          setData(await authedFetch<CheckoutStatus>(`/api/payments/session/${encodeURIComponent(sessionId)}`));
        } catch (e) {
          setError((e as Error).message);
        }
        setPolls((n) => n + 1);
      },
      polls === 0 ? 0 : POLL_MS,
    );
    return () => clearTimeout(timer);
  }, [sessionId, settled, gaveUp, error, polls]);

  if (error) {
    return (
      <Shell icon={<CircleX className="size-12 text-destructive" />} title="We couldn't check this payment">
        <p className="text-muted-foreground">{error}</p>
        <Button asChild>
          <Link href="/equipment">Browse equipment</Link>
        </Button>
      </Shell>
    );
  }

  if (!data || (!settled && !gaveUp)) {
    return (
      <Shell icon={<Loader2 className="size-12 animate-spin text-primary" />} title="Confirming your payment…">
        <p className="text-muted-foreground">We&apos;re waiting for Stripe to confirm the payment. This usually takes a few seconds.</p>
      </Shell>
    );
  }

  const { booking } = data;
  if (booking.paymentStatus === "paid") {
    return (
      <Shell icon={<CircleCheck className="size-12 text-success" />} title="Payment successful">
        <p className="text-muted-foreground">Your rental is confirmed. A summary is below.</p>
        <Summary booking={booking} transactionId={data.payment?.transactionId} />
        <div className="flex flex-wrap justify-center gap-2">
          <Button asChild>
            <Link href="/dashboard">Go to my rentals</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/equipment">Keep browsing</Link>
          </Button>
        </div>
      </Shell>
    );
  }

  if (booking.paymentStatus === "unpaid") {
    return (
      <Shell icon={<Clock className="size-12 text-warning" />} title="Payment is still processing">
        <p className="text-muted-foreground">
          Stripe hasn&apos;t confirmed this payment yet. Your booking will update automatically once it does.
        </p>
        <Summary booking={booking} />
        <Button variant="outline" onClick={() => setPolls(0)}>
          Check again
        </Button>
      </Shell>
    );
  }

  return (
    <Shell icon={<CircleX className="size-12 text-destructive" />} title={booking.paymentStatus === "refunded" ? "Payment refunded" : "Payment failed"}>
      <p className="text-muted-foreground">
        {booking.paymentStatus === "refunded"
          ? "The equipment was no longer available for your dates, so your payment has been refunded."
          : "The payment didn't go through and the booking was cancelled. You haven't been charged."}
      </p>
      <Summary booking={booking} />
      <Button asChild>
        <Link href={`/equipment/${booking.equipmentId}`}>Try again</Link>
      </Button>
    </Shell>
  );
}

/** Cancel page: releases the held units right away (server expires the Stripe session). */
export function PaymentCancelled() {
  const bookingId = useSearchParams().get("booking");
  const [booking, setBooking] = useState<BookingView | null>(null);
  const [done, setDone] = useState(!bookingId);

  useEffect(() => {
    if (!bookingId) return;
    authedFetch<BookingView>(`/api/payments/booking/${encodeURIComponent(bookingId)}/cancel`, { method: "POST" })
      .then(setBooking)
      .catch(() => undefined)
      .finally(() => setDone(true));
  }, [bookingId]);

  if (!done) {
    return <Shell icon={<Loader2 className="size-12 animate-spin text-primary" />} title="Cancelling checkout…"><span /></Shell>;
  }

  if (booking?.paymentStatus === "paid") {
    return (
      <Shell icon={<CircleCheck className="size-12 text-success" />} title="This booking is already paid">
        <Summary booking={booking} />
        <Button asChild>
          <Link href="/dashboard">Go to my rentals</Link>
        </Button>
      </Shell>
    );
  }

  return (
    <Shell icon={<CircleX className="size-12 text-muted-foreground" />} title="Payment cancelled">
      <p className="text-muted-foreground">No payment was taken and the equipment has been released.</p>
      <Button asChild>
        <Link href={booking ? `/equipment/${booking.equipmentId}` : "/equipment"}>Back to equipment</Link>
      </Button>
    </Shell>
  );
}
