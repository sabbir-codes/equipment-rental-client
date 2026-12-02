export const categories = [
  {
    slug: "construction",
    name: "Construction Equipment",
    description: "Excavators, mixers, scaffolding and site tools.",
  },
  {
    slug: "photography",
    name: "Photography Equipment",
    description: "Cameras, lenses, drones and studio lighting.",
  },
  {
    slug: "vehicles",
    name: "Vehicles & Transportation",
    description: "Vans, pickups, trailers and cargo carriers.",
  },
  {
    slug: "agriculture",
    name: "Agriculture Equipment",
    description: "Tractors, tillers, sprayers and harvest gear.",
  },
  {
    slug: "electronics",
    name: "Electronics",
    description: "Generators, projectors, laptops and sound.",
  },
  {
    slug: "event",
    name: "Event Equipment",
    description: "Stages, tents, furniture and lighting rigs.",
  },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];

/** Display name for a stored category slug (falls back to the raw value). */
export function getCategoryName(slug: string): string {
  return categories.find((c) => c.slug === slug)?.name ?? slug;
}
