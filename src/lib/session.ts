import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { toRole, type Role } from "@/config/dashboard";
import { auth } from "@/lib/auth";

/**
 * For private pages: verified session + API token, or redirect to login (returning to `path`).
 * The UI role check is for navigation only — the API enforces roles on every request.
 */
export async function requireAuth(path: string) {
  const loginUrl = `/login?redirect=${encodeURIComponent(path)}`;
  const session = await getSession();
  if (!session) redirect(loginUrl);
  const token = await getApiToken();
  if (!token) redirect(loginUrl);
  return { session, token, role: toRole(session.user.role) as Role };
}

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
