import type { BookingStatus, PaymentStatus, RentalType } from "@/types/equipment";

/** Booking as returned by the API (decimal amounts, YYYY-MM-DD dates). */
export interface BookingView {
  _id: string;
  equipmentId: string;
  equipment: { name: string; image: string; rentalType: RentalType };
  customer: { id: string; name: string; email: string; image?: string | null };
  owner: { id: string; name: string; email: string; image?: string | null };
  startDate: string;
  endDate: string;
  days: number;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  currency: string;
  contactNumber: string;
  deliveryAddress: string;
  notes: string | null;
  bookingStatus: BookingStatus;
  paymentStatus: PaymentStatus;
  holdExpiresAt: string | null;
  bookedAt: string;
}

export interface Paginated<T> {
  items: T[];
  meta: { page: number; limit: number; total: number; totalPages: number };
}

/** Row of GET /api/equipment/mine. */
export interface OwnerEquipmentRow {
  _id: string;
  name: string;
  image: string;
  category: string;
  rentalPrice: number;
  rentalType: RentalType;
  location: string;
  availableQuantity: number;
  status: "pending" | "approved" | "rejected";
  rejectionReason: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface FavoriteView {
  favoritedAt: string;
  equipment: {
    _id: string;
    name: string;
    image: string;
    category: string;
    rentalPrice: number;
    rentalType: RentalType;
    location: string;
    availableQuantity: number;
    status: "pending" | "approved" | "rejected";
  };
}

export interface AdminUserRow {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: "customer" | "owner" | "admin";
  phone: string | null;
  createdAt: string;
}

export interface AdminEquipmentRow extends OwnerEquipmentRow {
  owner: { id: string; name: string; email: string; image?: string | null };
}

export interface AdminEquipmentList extends Paginated<AdminEquipmentRow> {
  counts: Partial<Record<"pending" | "approved" | "rejected", number>>;
}

export interface AdminAnalytics {
  totals: { users: number; equipment: number; bookings: number; pendingApprovals: number; completedRentals: number; revenue: number };
  bookingsByStatus: Partial<Record<"pending" | "confirmed" | "active" | "completed" | "cancelled", number>>;
  monthly: { month: string; bookings: number; cancelled: number; revenue: number }[];
}

export interface OwnerAnalytics {
  totals: { listedEquipment: number; approvedEquipment: number; pendingEquipment: number; completedRentals: number; activeRentals: number; earnings: number };
  monthly: { month: string; earnings: number; rentals: number }[];
}
