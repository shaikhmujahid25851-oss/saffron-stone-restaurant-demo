import { pageMetadata } from "@/lib/metadata";
import { PageHero, DemoNotice } from "@/components/ui/Common";
import { MenuBrowser } from "@/components/menu/MenuBrowser";
import { FinalCTA } from "@/components/sections/CTAs";

export const metadata = pageMetadata({
  title: "Digital Menu — Modern Indian Dishes",
  description:
    "Browse the SAFFRON & STONE demo menu: starters, main course, Indian specialities, desserts and beverages. Search, filter and sort illustrative dishes priced in INR.",
  path: "/menu",
  image: "/images/food/butter-chicken.jpg",
});

export default function MenuPage() {
  return (
    <>
      <PageHero
        eyebrow="The Menu"
        title="A Menu Made for Sharing"
        text="Browse starters, mains, Indian specialities, desserts and drinks. Search, filter and sort to find your table's favourites."
        image="/images/food/spread-dark.jpg"
        imageAlt="A spread of Indian curries in bowls on a dark wooden table"
      />
      <section className="bg-cream py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <DemoNotice className="mb-8">
            <strong>Demo menu:</strong> all dishes and prices (INR) are fictional and illustrative. Allergen and dietary
            information would be confirmed by a real restaurant — please do not rely on this demo for dietary needs.
          </DemoNotice>
          <MenuBrowser />
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
