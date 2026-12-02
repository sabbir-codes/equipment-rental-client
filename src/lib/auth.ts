import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { nextCookies } from "better-auth/next-js";
import { jwt } from "better-auth/plugins";

import { db, mongoClient } from "@/lib/db";
import { isValidPassword, PASSWORD_RULE_MESSAGE } from "@/lib/validation/auth";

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

  // Enforce the password rule on the server too, not just in the form.
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path === "/sign-up/email" && !isValidPassword(ctx.body?.password)) {
        throw new APIError("BAD_REQUEST", { message: PASSWORD_RULE_MESSAGE });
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
