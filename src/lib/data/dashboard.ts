import { apiFetch } from "@/lib/api";
import type { AdminAnalytics, AdminEquipmentList, AdminUserRow, BookingView, FavoriteView, OwnerAnalytics, OwnerEquipmentRow, Paginated } from "@/types/booking";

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

const qs = (params: Record<string, string | number | undefined>) =>
  new URLSearchParams(Object.entries(params).filter((e): e is [string, string | number] => e[1] !== undefined && e[1] !== "").map(([k, v]) => [k, String(v)])).toString();

export const ADMIN_PAGE_SIZE = 15;

/** Admin: all users. */
export function getUsers(token: string, q: { page: number; search?: string; role?: string }): Promise<Paginated<AdminUserRow>> {
  return apiFetch(`/api/users?${qs({ ...q, limit: ADMIN_PAGE_SIZE })}`, { token, cache: "no-store" });
}

/** Admin: all equipment, any status. */
export function getAdminEquipment(token: string, q: { page: number; search?: string; status?: string }): Promise<AdminEquipmentList> {
  return apiFetch(`/api/equipment/admin?${qs({ ...q, limit: ADMIN_PAGE_SIZE })}`, { token, cache: "no-store" });
}

/** Admin: all bookings. */
export function getAllRentals(token: string, q: { page: number; bookingStatus?: string; paymentStatus?: string }): Promise<Paginated<BookingView>> {
  return apiFetch(`/api/bookings?${qs({ ...q, limit: ADMIN_PAGE_SIZE })}`, { token, cache: "no-store" });
}

/** Admin: platform analytics (computed on the server from MongoDB). */
export function getAdminAnalytics(token: string): Promise<AdminAnalytics> {
  return apiFetch("/api/analytics/admin", { token, cache: "no-store" });
}

/** Owner: analytics for the signed-in owner only. */
export function getOwnerAnalytics(token: string): Promise<OwnerAnalytics> {
  return apiFetch("/api/analytics/owner", { token, cache: "no-store" });
}
