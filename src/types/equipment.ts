export type RentalType = "daily" | "weekly" | "monthly";

export type EquipmentStatus = "pending" | "approved" | "rejected";
export type PaymentStatus = "unpaid" | "paid" | "failed" | "refunded";
export type BookingStatus = "pending" | "confirmed" | "active" | "completed" | "cancelled";

/** Minimal shape needed to render an equipment card. */
export interface EquipmentSummary {
  _id: string;
  name: string;
  image: string;
  category: string;
  rentalPrice: number;
  rentalType: RentalType;
  location: string;
  availableQuantity: number;
}

export interface EquipmentOwner {
  id: string;
  name: string;
  email: string;
  image?: string | null;
}

export interface EquipmentDetails extends EquipmentSummary {
  description: string;
  condition: string;
  brand: string;
  model: string;
  terms: string;
  status: EquipmentStatus;
  owner: EquipmentOwner;
  createdAt: string;
  /** Only meaningful for customers. */
  isFavorite: boolean;
}

export interface BookingQuote {
  startDate: string;
  endDate: string;
  quantity: number;
  days: number;
  billableUnits: number;
  rentalType: RentalType;
  unitPrice: number;
  totalAmount: number;
  available: number;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface EquipmentListResponse {
  items: EquipmentSummary[];
  meta: PaginationMeta;
}
