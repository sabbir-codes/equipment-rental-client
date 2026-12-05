"use client";

import { useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarCheck, CircleCheck, Loader2, ShieldCheck } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { formatPrice } from "@/components/shared/price-tag";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { authedFetch } from "@/lib/api-client";
import { estimateTotal, rentalDays, todayIso } from "@/lib/pricing";
import { createBookingSchema, type BookingFormValues } from "@/lib/validation/booking";
import type { BookingQuote, RentalType } from "@/types/equipment";

const unitLabel: Record<RentalType, string> = { daily: "day", weekly: "week", monthly: "month" };

interface BookingDialogProps {
  equipmentId: string;
  equipmentName: string;
  rentalPrice: number;
  rentalType: RentalType;
  availableQuantity: number;
}

export function BookingDialog(props: BookingDialogProps) {
  const { equipmentId, equipmentName, rentalPrice, rentalType, availableQuantity } = props;
  const [open, setOpen] = useState(false);
  const [quote, setQuote] = useState<BookingQuote | null>(null);
  const [quotedValues, setQuotedValues] = useState<BookingFormValues | null>(null);
  const [redirecting, setRedirecting] = useState(false);

  const schema = useMemo(() => createBookingSchema(availableQuantity), [availableQuantity]);
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { startDate: "", endDate: "", quantity: 1, contactNumber: "", deliveryAddress: "", notes: "" },
  });

  const [startDate, endDate, quantity] = useWatch({ control, name: ["startDate", "endDate", "quantity"] });
  const estimate = useMemo(() => {
    if (!startDate || !endDate || endDate < startDate || !Number.isInteger(quantity) || quantity < 1) return null;
    const days = rentalDays(startDate, endDate);
    return { days, ...estimateTotal(rentalPrice, rentalType, days, quantity) };
  }, [startDate, endDate, quantity, rentalPrice, rentalType]);

  async function onSubmit(values: BookingFormValues) {
    try {
      // Server re-checks availability and recalculates the amount; its result is authoritative.
      const result = await authedFetch<BookingQuote>("/api/bookings/quote", {
        method: "POST",
        body: JSON.stringify({
          equipmentId,
          startDate: values.startDate,
          endDate: values.endDate,
          quantity: values.quantity,
        }),
      });
      setQuote(result);
      setQuotedValues(values);
      toast.success("Equipment is available for your dates");
    } catch (error) {
      toast.error((error as Error).message || "Couldn't check availability");
    }
  }

  /** Creates the pending booking + Stripe session on the server, then leaves for Stripe Checkout. */
  async function startPayment() {
    if (!quotedValues) return;
    setRedirecting(true);
    try {
      const { url } = await authedFetch<{ url: string; bookingId: string; sessionId: string }>("/api/payments/checkout", {
        method: "POST",
        body: JSON.stringify({
          equipmentId,
          startDate: quotedValues.startDate,
          endDate: quotedValues.endDate,
          quantity: quotedValues.quantity,
          contactNumber: quotedValues.contactNumber,
          deliveryAddress: quotedValues.deliveryAddress,
          notes: quotedValues.notes || undefined,
        }),
      });
      window.location.assign(url);
    } catch (error) {
      setRedirecting(false);
      toast.error((error as Error).message || "Couldn't start the payment");
    }
  }

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (!next) {
      setQuote(null);
      reset();
    }
  }

  const today = todayIso();

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button variant="signal" size="xl" className="w-full" disabled={availableQuantity < 1}>
          <CalendarCheck />
          {availableQuantity < 1 ? "Currently unavailable" : "Book Now"}
        </Button>
      </DialogTrigger>

      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">{quote ? "Booking summary" : "Book this equipment"}</DialogTitle>
          <DialogDescription>{equipmentName}</DialogDescription>
        </DialogHeader>

        {quote ? (
          <QuoteSummary quote={quote} onEdit={() => setQuote(null)} onPay={startPayment} redirecting={redirecting} />
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
            <FieldGroup className="gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field data-invalid={!!errors.startDate}>
                  <FieldLabel htmlFor="startDate">Rental start date</FieldLabel>
                  <Input id="startDate" type="date" min={today} aria-invalid={!!errors.startDate} {...register("startDate")} />
                  <FieldError errors={[errors.startDate]} />
                </Field>
                <Field data-invalid={!!errors.endDate}>
                  <FieldLabel htmlFor="endDate">Rental end date</FieldLabel>
                  <Input
                    id="endDate"
                    type="date"
                    min={startDate || today}
                    aria-invalid={!!errors.endDate}
                    {...register("endDate")}
                  />
                  <FieldError errors={[errors.endDate]} />
                </Field>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field data-invalid={!!errors.quantity}>
                  <FieldLabel htmlFor="quantity">Required quantity</FieldLabel>
                  <Input
                    id="quantity"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={availableQuantity}
                    aria-invalid={!!errors.quantity}
                    {...register("quantity", { valueAsNumber: true })}
                  />
                  <FieldError errors={[errors.quantity]} />
                </Field>
                <Field data-invalid={!!errors.contactNumber}>
                  <FieldLabel htmlFor="contactNumber">Contact number</FieldLabel>
                  <Input
                    id="contactNumber"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+8801XXXXXXXXX"
                    aria-invalid={!!errors.contactNumber}
                    {...register("contactNumber")}
                  />
                  <FieldError errors={[errors.contactNumber]} />
                </Field>
              </div>

              <Field data-invalid={!!errors.deliveryAddress}>
                <FieldLabel htmlFor="deliveryAddress">Delivery address</FieldLabel>
                <Textarea
                  id="deliveryAddress"
                  rows={2}
                  autoComplete="street-address"
                  aria-invalid={!!errors.deliveryAddress}
                  {...register("deliveryAddress")}
                />
                <FieldError errors={[errors.deliveryAddress]} />
              </Field>

              <Field data-invalid={!!errors.notes}>
                <FieldLabel htmlFor="notes">Additional notes (optional)</FieldLabel>
                <Textarea id="notes" rows={2} aria-invalid={!!errors.notes} {...register("notes")} />
                <FieldError errors={[errors.notes]} />
              </Field>
            </FieldGroup>

            <div className="rounded-xl border border-dashed bg-muted/50 p-4" aria-live="polite">
              <p className="spec-label">Estimated rental amount</p>
              {estimate ? (
                <div className="mt-2 flex items-end justify-between gap-4">
                  <p className="text-sm text-muted-foreground">
                    {formatPrice(rentalPrice)}/{unitLabel[rentalType]} × {estimate.units} {unitLabel[rentalType]}
                    {estimate.units > 1 ? "s" : ""} × {quantity} unit{quantity > 1 ? "s" : ""}
                    <br />
                    <span className="text-xs">
                      {estimate.days} day{estimate.days > 1 ? "s" : ""}
                      {rentalType !== "daily" && ", partial periods round up"}
                    </span>
                  </p>
                  <p className="font-mono text-2xl font-semibold">{formatPrice(estimate.total)}</p>
                </div>
              ) : (
                <p className="mt-2 text-sm text-muted-foreground">Pick your dates and quantity to see the total.</p>
              )}
            </div>

            <DialogFooter>
              <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="animate-spin" />}
                Check availability
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

function QuoteSummary({
  quote,
  onEdit,
  onPay,
  redirecting,
}: {
  quote: BookingQuote;
  onEdit: () => void;
  onPay: () => void;
  redirecting: boolean;
}) {
  const unit = unitLabel[quote.rentalType];
  const rows: [string, string][] = [
    ["Dates", `${quote.startDate} → ${quote.endDate}`],
    ["Duration", `${quote.days} day${quote.days > 1 ? "s" : ""} (${quote.billableUnits} ${unit}${quote.billableUnits > 1 ? "s" : ""})`],
    ["Rate", `${formatPrice(quote.unitPrice)} / ${unit}`],
    ["Quantity", `${quote.quantity} unit${quote.quantity > 1 ? "s" : ""}`],
  ];

  return (
    <div className="space-y-5">
      <p className="flex items-center gap-2 rounded-lg border border-success/25 bg-success/10 px-3 py-2 text-sm text-success">
        <CircleCheck className="size-4 shrink-0" />
        Available — {quote.available} unit(s) free for these dates
      </p>
      <dl className="divide-y rounded-xl border">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 px-4 py-3 text-sm">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="text-right font-medium">{value}</dd>
          </div>
        ))}
        <div className="flex items-end justify-between px-4 py-4">
          <dt className="spec-label">Total amount</dt>
          <dd className="font-mono text-2xl font-semibold">{formatPrice(quote.totalAmount)}</dd>
        </div>
      </dl>
      <p className="flex items-start gap-2 text-xs text-muted-foreground">
        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
        You&apos;ll pay securely on Stripe. Your units are held for 30 minutes while you complete payment.
      </p>
      <DialogFooter className="gap-2">
        <Button variant="outline" onClick={onEdit} disabled={redirecting}>
          Edit details
        </Button>
        <Button variant="signal" onClick={onPay} disabled={redirecting}>
          {redirecting && <Loader2 className="animate-spin" />}
          {redirecting ? "Redirecting to Stripe…" : "Continue to payment"}
        </Button>
      </DialogFooter>
    </div>
  );
}
