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
