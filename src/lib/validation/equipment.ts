import { z } from "zod";

import { categories } from "@/config/categories";

const categorySlugs = categories.map((c) => c.slug) as [string, ...string[]];

export const conditionOptions = ["New", "Like new", "Good", "Fair"] as const;

const IMGBB = /^https:\/\/i\.ibb\.co\//;

/** Mirrors the API validator (server re-validates everything). */
export const equipmentSchema = z.object({
  name: z.string().trim().min(3, "At least 3 characters").max(100, "At most 100 characters"),
  description: z.string().trim().min(10, "At least 10 characters").max(2000, "At most 2000 characters"),
  category: z.enum(categorySlugs, { error: "Choose a category" }),
  location: z.string().trim().min(2, "At least 2 characters").max(100, "At most 100 characters"),
  rentalPrice: z
    .number({ error: "Enter a price" })
    .positive("Price must be greater than 0")
    .max(1_000_000, "At most 1,000,000")
    .refine((v) => Math.round(v * 100) / 100 === v, "At most 2 decimal places"),
  rentalType: z.enum(["daily", "weekly", "monthly"], { error: "Choose a rental type" }),
  availableQuantity: z
    .number({ error: "Enter a quantity" })
    .int("Whole numbers only")
    .min(0, "Can't be negative")
    .max(10_000, "At most 10,000"),
  condition: z.string().trim().min(2, "Choose a condition").max(50),
  brand: z.string().trim().min(1, "Required").max(50, "At most 50 characters"),
  model: z.string().trim().min(1, "Required").max(50, "At most 50 characters"),
  image: z
    .string()
    .trim()
    .min(1, "Upload an image")
    .refine((v) => IMGBB.test(v), "Image must be uploaded to imgbb (https://i.ibb.co/...)"),
  terms: z.string().trim().min(10, "At least 10 characters").max(2000, "At most 2000 characters"),
});

export type EquipmentFormValues = z.infer<typeof equipmentSchema>;

/**
 * Edit mode: an unchanged existing image is accepted even if it predates imgbb uploads
 * (it is not sent to the API unless it changes, and the API validates whatever is sent).
 */
export function equipmentSchemaFor(existingImage?: string) {
  if (!existingImage) return equipmentSchema;
  return equipmentSchema.extend({
    image: z
      .string()
      .trim()
      .min(1, "Upload an image")
      .refine((v) => v === existingImage || IMGBB.test(v), "Image must be uploaded to imgbb (https://i.ibb.co/...)"),
  });
}
