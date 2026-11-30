import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/ui/Common";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { ReservationCTA } from "@/components/sections/CTAs";

export const metadata = pageMetadata({
  title: "Customer Reviews — Demo Testimonials",
  description:
    "Sample testimonials for SAFFRON & STONE. All reviews are fictional demo testimonials, not genuine customer feedback.",
  path: "/reviews",
  image: "/images/dining/couple.jpg",
});

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Customer Reviews"
        title="What Guests Might Say"
        text="A sample layout of customer testimonials. Every review on this page is fictional demo content."
        image="/images/dining/couple.jpg"
        imageAlt="Couple enjoying dinner in a bright restaurant"
      />
      <ReviewsSection limit={6} showLink={false} />
      <ReservationCTA />
    </>
  );
}
