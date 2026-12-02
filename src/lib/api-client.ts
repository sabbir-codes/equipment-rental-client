"use client";

import { apiFetch, ApiError, type ApiFetchInit } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

/** Browser-side API call with a fresh Better Auth JWT attached. */
export async function authedFetch<T>(path: string, init: Omit<ApiFetchInit, "token"> = {}): Promise<T> {
  const { data } = await authClient.token();
  if (!data?.token) throw new ApiError(401, "Your session has expired. Please log in again.");
  return apiFetch<T>(path, { ...init, token: data.token });
}
