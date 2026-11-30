import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { Hero } from "@/components/sections/Hero";
import { BrandIntro } from "@/components/sections/BrandIntro";
import { SignatureDishes } from "@/components/sections/SignatureDishes";
import { Experience } from "@/components/sections/Experience";
import { ChefSection } from "@/components/sections/ChefSection";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { ReservationCTA, FinalCTA } from "@/components/sections/CTAs";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { FAQPreview } from "@/components/sections/FAQPreview";

const base = pageMetadata({
  title: "SAFFRON & STONE — Modern Indian Fine Dining (Demo)",
  description:
    "Where every flavour tells a story. Explore SAFFRON & STONE, a fictional modern Indian fine-dining restaurant created as a NEXORA portfolio demo — digital menu, gallery, private dining and reservations demo.",
  path: "/",
});

export const metadata: Metadata = {
  ...base,
  title: { absolute: "SAFFRON & STONE — A Taste Worth Remembering | Modern Indian Fine Dining (Demo)" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandIntro />
      <SignatureDishes />
      <Experience />
      <ChefSection />
      <GalleryPreview />
      <ReservationCTA />
      <ReviewsSection />
      <FAQPreview />
      <FinalCTA />
    </>
  );
}
