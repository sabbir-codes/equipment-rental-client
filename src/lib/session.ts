import { headers } from "next/headers";

import { auth } from "@/lib/auth";

/** Current session in Server Components / Route Handlers (null when signed out). */
export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

/** Short-lived JWT for calling the Express API from the server, or null when signed out. */
export async function getApiToken(): Promise<string | null> {
  try {
    const { token } = await auth.api.getToken({ headers: await headers() });
    return token;
  } catch {
    return null;
  }
}
