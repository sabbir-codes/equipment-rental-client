/**
 * TEMPORARY MOCK DATA — remove once GET /api/equipment/featured exists on the server.
 * Used only in development when the API is unreachable (see lib/data/equipment.ts).
 */
import type { EquipmentSummary } from "@/types/equipment";

const placeholder = "/mock/equipment-placeholder.svg";

export const mockFeaturedEquipment: EquipmentSummary[] = [
  {
    _id: "mock-1",
    name: "Mid-Size Hydraulic Excavator",
    image: placeholder,
    category: "Construction",
    rentalPrice: 180,
    rentalType: "daily",
    location: "Dhaka, Gulshan",
    availableQuantity: 2,
  },
  {
    _id: "mock-2",
    name: "Full-Frame Mirrorless Camera Kit",
    image: placeholder,
    category: "Photography",
    rentalPrice: 45,
    rentalType: "daily",
    location: "Chattogram, Agrabad",
    availableQuantity: 4,
  },
  {
    _id: "mock-3",
    name: "Refrigerated Delivery Van",
    image: placeholder,
    category: "Vehicles",
    rentalPrice: 520,
    rentalType: "weekly",
    location: "Sylhet, Zindabazar",
    availableQuantity: 1,
  },
  {
    _id: "mock-4",
    name: "Compact Utility Tractor",
    image: placeholder,
    category: "Agriculture",
    rentalPrice: 1400,
    rentalType: "monthly",
    location: "Rajshahi, Shaheb Bazar",
    availableQuantity: 3,
  },
  {
    _id: "mock-5",
    name: "Portable 20 kVA Generator",
    image: placeholder,
    category: "Electronics",
    rentalPrice: 60,
    rentalType: "daily",
    location: "Khulna, Sonadanga",
    availableQuantity: 0,
  },
  {
    _id: "mock-6",
    name: "Event Stage & Lighting Package",
    image: placeholder,
    category: "Event",
    rentalPrice: 750,
    rentalType: "weekly",
    location: "Dhaka, Banani",
    availableQuantity: 2,
  },
];
