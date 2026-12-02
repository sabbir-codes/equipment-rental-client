import { cacheLife } from "next/cache";

import { apiFetch } from "@/lib/api";
import { toQueryString, type EquipmentQuery } from "@/lib/equipment-query";
import { mockFeaturedEquipment } from "@/mocks/equipment";
import type { EquipmentDetails, EquipmentListResponse, EquipmentSummary } from "@/types/equipment";

export const EQUIPMENT_PAGE_SIZE = 9;

/** Private: requires a Better Auth JWT. Throws ApiError (401/404/...) on failure. */
export function getEquipmentDetails(id: string, token: string): Promise<EquipmentDetails> {
  return apiFetch<EquipmentDetails>(`/api/equipment/${encodeURIComponent(id)}`, { token, cache: "no-store" });
}

/** All Equipment page: search, filters, sort and pagination all run on the server. */
export async function getEquipmentList(query: EquipmentQuery): Promise<EquipmentListResponse> {
  const params = new URLSearchParams(toQueryString(query));
  params.set("limit", String(EQUIPMENT_PAGE_SIZE));
  return apiFetch<EquipmentListResponse>(`/api/equipment?${params}`, { cache: "no-store" });
}

/**
 * Up to 6 approved items for the homepage.
 * Expected server contract: GET /api/equipment/featured
 *   -> { success: true, data: EquipmentSummary[] }  (status "approved", MongoDB .limit(6))
 */
export async function getFeaturedEquipment(): Promise<EquipmentSummary[]> {
  "use cache";
  cacheLife("minutes");

  try {
    const items = await apiFetch<EquipmentSummary[]>("/api/equipment/featured");
    return items.slice(0, 6);
  } catch (error) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[featured] API unavailable, using mock data:", (error as Error).message);
      return mockFeaturedEquipment;
    }
    return [];
  }
}
