export const siteConfig = {
  name: "EquipRent",
  tagline: "Equipment rental, on record.",
  description:
    "Rent construction, photography, event and other equipment from verified owners near you.",
  currency: "USD",
  mainNav: [
    { title: "Home", href: "/" },
    { title: "All Equipment", href: "/equipment" },
  ],
  social: {
    x: "https://x.com",
  },
} as const;

export type NavItem = (typeof siteConfig.mainNav)[number];
