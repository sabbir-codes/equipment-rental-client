import { Suspense } from "react";

import { CategoriesSection } from "@/components/home/categories-section";
import { FeaturedEquipment, FeaturedEquipmentSkeleton } from "@/components/home/featured-equipment";
import { HeroSection } from "@/components/home/hero-section";
import { HowItWorks } from "@/components/home/how-it-works";
import { ReviewsSection } from "@/components/home/reviews-section";
import { TrustedOwners } from "@/components/home/trusted-owners";
import { WhyChooseUs } from "@/components/home/why-choose-us";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <Suspense fallback={<FeaturedEquipmentSkeleton />}>
        <FeaturedEquipment />
      </Suspense>
      <CategoriesSection />
      <HowItWorks />
      <WhyChooseUs />
      <TrustedOwners />
      <ReviewsSection />
    </>
  );
}
