import { apiFetch } from "@/lib/api";
import type { BookingView, FavoriteView, OwnerEquipmentRow, Paginated } from "@/types/booking";

export const RENTALS_PAGE_SIZE = 10;

/** Current customer's bookings (the API scopes by the token's user). */
export function getMyRentals(token: string, page = 1): Promise<Paginated<BookingView>> {
  return apiFetch(`/api/bookings/my?page=${page}&limit=${RENTALS_PAGE_SIZE}`, { token, cache: "no-store" });
}

/** Current customer's favorites. */
export function getMyFavorites(token: string): Promise<FavoriteView[]> {
  return apiFetch("/api/favorites", { token, cache: "no-store" });
}

/** Current owner's listings (any status). */
export function getMyEquipment(token: string): Promise<OwnerEquipmentRow[]> {
  return apiFetch("/api/equipment/mine", { token, cache: "no-store" });
}

/** Bookings of the current owner's equipment. */
export function getOwnerRentals(token: string, page = 1): Promise<Paginated<BookingView>> {
  return apiFetch(`/api/bookings/owner?page=${page}&limit=${RENTALS_PAGE_SIZE}`, { token, cache: "no-store" });
}
