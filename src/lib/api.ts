const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

/** Error with the HTTP status, so callers can map 401/403/404 to the right UI. */
export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export interface ApiFetchInit extends RequestInit {
  /** Better Auth JWT; sent as `Authorization: Bearer <token>`. */
  token?: string | null;
}

/** Single entry point for calls to the Express API (server or browser). */
export async function apiFetch<T>(path: string, { token, headers, ...init }: ApiFetchInit = {}): Promise<T> {
  if (!API_URL) throw new Error("NEXT_PUBLIC_API_URL is not set");

  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
  });

  const body = (await res.json().catch(() => null)) as ApiResponse<T> | null;
  if (!res.ok || !body?.success) {
    throw new ApiError(res.status, body?.message ?? `API request failed: ${res.status} ${path}`);
  }
  return body.data;
}
