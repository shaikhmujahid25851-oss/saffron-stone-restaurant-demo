import { pageMetadata } from "@/lib/metadata";
import { PageHero, DemoNotice } from "@/components/ui/Common";
import { GalleryBrowser } from "@/components/gallery/GalleryBrowser";
import { ReservationCTA } from "@/components/sections/CTAs";

export const metadata = pageMetadata({
  title: "Gallery — Food, Interiors & Dining Experience",
  description:
    "Browse the SAFFRON & STONE demo gallery: signature dishes, restaurant interiors, dining experience, chefs and events. Filter by category and open any image in the lightbox.",
  path: "/gallery",
  image: "/images/interior/candlelit.jpg",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="The Look & Feel of an Evening"
        text="Dishes, rooms, hands at work and tables in the glow of candlelight."
        image="/images/interior/candlelit.jpg"
        imageAlt="Candlelit fine dining table setting"
      />
      <section className="bg-cream py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <DemoNotice className="mx-auto mb-10 max-w-3xl">
            Illustrative stock photography is used throughout this demo. Images do not depict a real restaurant.
          </DemoNotice>
          <GalleryBrowser />
        </div>
      </section>
      <ReservationCTA />
    </>
  );
}
