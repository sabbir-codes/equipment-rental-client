const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

/** Single entry point for calls to the Express API. Auth headers are added here later. */
export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  if (!API_URL) throw new Error("NEXT_PUBLIC_API_URL is not set");

  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });

  const body = (await res.json().catch(() => null)) as ApiResponse<T> | null;
  if (!res.ok || !body?.success) {
    throw new Error(body?.message ?? `API request failed: ${res.status} ${path}`);
  }
  return body.data;
}
