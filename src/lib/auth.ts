import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { jwt } from "better-auth/plugins";

import { db, mongoClient } from "@/lib/db";
import { isValidPassword, PASSWORD_RULE_MESSAGE } from "@/lib/validation/auth";
import { PROFILE_UPDATABLE_FIELDS, profileSchema } from "@/lib/validation/profile";

const googleConfigured = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);

export const auth = betterAuth({
  database: mongodbAdapter(db, { client: mongoClient }),

  emailAndPassword: { enabled: true, minPasswordLength: 6, autoSignIn: true },

  socialProviders: googleConfigured
    ? {
        google: {
          clientId: process.env.GOOGLE_CLIENT_ID!,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        },
      }
    : {},

  user: {
    additionalFields: {
      // input: false — users can never set their own role; new accounts (incl. Google) are customers.
      role: { type: "string", required: false, defaultValue: "customer", input: false },
      phone: { type: "string", required: false },
      address: { type: "string", required: false },
    },
  },

  session: { cookieCache: { enabled: true, maxAge: 5 * 60 } },

  // Server-side validation (never rely on the forms alone).
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path === "/sign-up/email" && !isValidPassword(ctx.body?.password)) {
        throw new APIError("BAD_REQUEST", { message: PASSWORD_RULE_MESSAGE });
      }
      if (ctx.path === "/update-user") {
        const body = (ctx.body ?? {}) as Record<string, unknown>;
        const disallowed = Object.keys(body).filter((k) => !(PROFILE_UPDATABLE_FIELDS as readonly string[]).includes(k));
        if (disallowed.length) {
          throw new APIError("BAD_REQUEST", { message: `These fields can't be changed: ${disallowed.join(", ")}` });
        }
        // null means "clear this field" — validate it like an empty string.
        const normalized = Object.fromEntries(Object.entries(body).map(([k, v]) => [k, v === null ? "" : v]));
        if (normalized.name === "") throw new APIError("BAD_REQUEST", { message: "Name is required" });
        const parsed = profileSchema.partial().safeParse(normalized);
        if (!parsed.success) {
          throw new APIError("BAD_REQUEST", { message: parsed.error.issues[0]?.message ?? "Invalid profile data" });
        }
      }
    }),
  },

  plugins: [
    // Issues short-lived JWTs (GET /api/auth/token) that the Express API verifies via /api/auth/jwks.
    jwt({ jwt: { expirationTime: "15m" } }),
    nextCookies(), // must stay last
  ],
});

export type Session = typeof auth.$Infer.Session;
export type SessionUser = Session["user"];
export const isGoogleAuthEnabled = googleConfigured;
