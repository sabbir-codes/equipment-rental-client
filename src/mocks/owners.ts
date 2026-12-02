/**
 * TEMPORARY MOCK DATA — replace with a top-owners API endpoint later.
 */
export interface OwnerHighlight {
  name: string;
  location: string;
  specialty: string;
  rating: number;
  listings: number;
}

export const mockTrustedOwners: OwnerHighlight[] = [
  { name: "Rahim Builders", location: "Dhaka", specialty: "Heavy construction", rating: 4.9, listings: 18 },
  { name: "Lensworks Studio", location: "Chattogram", specialty: "Cameras & lighting", rating: 4.8, listings: 26 },
  { name: "GreenField Agro", location: "Rajshahi", specialty: "Farm machinery", rating: 4.9, listings: 11 },
  { name: "StageCraft Events", location: "Sylhet", specialty: "Stages & sound", rating: 4.7, listings: 15 },
];
