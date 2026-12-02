import { cacheLife } from "next/cache";

import { apiFetch } from "@/lib/api";
import { mockFeaturedEquipment } from "@/mocks/equipment";
import type { EquipmentSummary } from "@/types/equipment";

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
