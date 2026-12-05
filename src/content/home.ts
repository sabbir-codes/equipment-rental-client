/** Static homepage copy. Not API data. */

/** Hero photo (local file in /public). Set to null to show the illustrated fallback. */
export const heroImage: string | null = "/images/hero-excavator.jpg";

/** Site-wide background photo (local file in /public) and its required attribution (CC BY-SA 4.0). */
export const siteBackground = {
  src: "/images/site-bg.jpg",
  credit: "Background: Grendelkhan, CC BY-SA 4.0",
  href: "https://commons.wikimedia.org/wiki/File:John_Deere_544K_at_construction_site_in_Sunnyvale.jpg",
};

/** Required attribution for the hero photo (CC BY-SA 4.0). */
export const heroImageCredit = {
  label: "Photo: Matthew T Rader, CC BY-SA 4.0",
  href: "https://commons.wikimedia.org/wiki/File:Caterpillar_330_excavator_on_a_pile_of_dirt.jpg",
};

export const benefits = [
  {
    title: "Fair, upfront pricing",
    description: "Daily, weekly and monthly rates shown before you book. No hidden fees at checkout.",
  },
  {
    title: "Verified owners",
    description: "Every listing is reviewed by our team before it goes live on the marketplace.",
  },
  {
    title: "Flexible rental periods",
    description: "Rent for a single day or a full season. Pick exact start and end dates.",
  },
  {
    title: "Secure payments",
    description: "Payments run through Stripe. Your card details never touch our servers.",
  },
] as const;

export const steps = [
  {
    title: "Find your equipment",
    description: "Search by name or location and filter by category, price and availability.",
  },
  {
    title: "Book your dates",
    description: "Choose rental dates and quantity. We check availability and total the cost instantly.",
  },
  {
    title: "Pay & pick up",
    description: "Pay securely with Stripe, then coordinate delivery or pickup with the owner.",
  },
] as const;

export const reviews = [
  {
    name: "Tanvir Ahmed",
    role: "Site engineer",
    rating: 5,
    comment:
      "Booked an excavator for a 4-day foundation job. The price matched the listing exactly and the owner delivered on time.",
  },
  {
    name: "Nusrat Jahan",
    role: "Wedding photographer",
    rating: 5,
    comment:
      "I rent a second camera body for big weddings. Far cheaper than buying, and the gear always arrives in great condition.",
  },
  {
    name: "Arif Hossain",
    role: "Farm manager",
    rating: 4,
    comment:
      "Rented a tractor for the planting season on a monthly rate. Simple booking and clear terms from start to finish.",
  },
  {
    name: "Sadia Rahman",
    role: "Event planner",
    rating: 5,
    comment:
      "The stage and lighting package saved our corporate event. Being able to compare owners side by side is a big plus.",
  },
] as const;
