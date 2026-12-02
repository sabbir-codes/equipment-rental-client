import { z } from "zod";

export const PASSWORD_RULE_MESSAGE =
  "Password must be at least 6 characters and include an uppercase and a lowercase letter";

export function isValidPassword(password: unknown): password is string {
  return typeof password === "string" && password.length >= 6 && /[A-Z]/.test(password) && /[a-z]/.test(password);
}

export const passwordSchema = z
  .string()
  .min(6, "Password must be at least 6 characters")
  .regex(/[A-Z]/, "Password must include an uppercase letter")
  .regex(/[a-z]/, "Password must include a lowercase letter");

export const loginSchema = z.object({
  email: z.email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(60),
  email: z.email("Enter a valid email"),
  photoUrl: z.union([z.literal(""), z.url("Enter a valid image URL (https://...)")]),
  password: passwordSchema,
});

export type LoginValues = z.infer<typeof loginSchema>;
export type RegisterValues = z.infer<typeof registerSchema>;
