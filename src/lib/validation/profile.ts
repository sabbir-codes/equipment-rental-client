import { z } from "zod";

/** Editable profile fields. Shared by the form and the server-side Better Auth hook. */
export const profileSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(60, "Name must be at most 60 characters"),
  image: z.union([z.literal(""), z.url("Enter a valid image URL (https://...)").max(500)]),
  phone: z.union([z.literal(""), z.string().trim().regex(/^\+?[0-9][0-9\s-]{6,15}$/, "Enter a valid phone number")]),
  address: z.string().trim().max(200, "Address must be at most 200 characters"),
});

export type ProfileValues = z.infer<typeof profileSchema>;

/** Fields a user may change via /update-user. Everything else (role, email, ...) is refused. */
export const PROFILE_UPDATABLE_FIELDS = ["name", "image", "phone", "address"] as const;
