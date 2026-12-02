import { z } from "zod";

import { rentalDays, todayIso } from "@/lib/pricing";

export const MAX_RENTAL_DAYS = 365;

/** Booking modal schema; quantity is capped by the item's available units. */
export function createBookingSchema(maxQuantity: number) {
  return z
    .object({
      startDate: z.string().min(1, "Select a start date"),
      endDate: z.string().min(1, "Select an end date"),
      quantity: z
        .number({ error: "Enter a quantity" })
        .int("Use a whole number")
        .min(1, "At least 1 unit")
        .max(maxQuantity, `Only ${maxQuantity} unit(s) available`),
      contactNumber: z
        .string()
        .trim()
        .regex(/^\+?[0-9][0-9\s-]{6,15}$/, "Enter a valid phone number"),
      deliveryAddress: z
        .string()
        .trim()
        .min(5, "Enter a full delivery address")
        .max(200, "Keep the address under 200 characters"),
      notes: z.string().trim().max(500, "Keep notes under 500 characters"),
    })
    .superRefine((v, ctx) => {
      if (v.startDate && v.startDate < todayIso()) {
        ctx.addIssue({ code: "custom", path: ["startDate"], message: "Start date can't be in the past" });
      }
      if (v.startDate && v.endDate && v.endDate < v.startDate) {
        ctx.addIssue({ code: "custom", path: ["endDate"], message: "End date must be on or after the start date" });
      } else if (v.startDate && v.endDate && rentalDays(v.startDate, v.endDate) > MAX_RENTAL_DAYS) {
        ctx.addIssue({ code: "custom", path: ["endDate"], message: `Maximum rental period is ${MAX_RENTAL_DAYS} days` });
      }
    });
}

export type BookingFormValues = z.infer<ReturnType<typeof createBookingSchema>>;
