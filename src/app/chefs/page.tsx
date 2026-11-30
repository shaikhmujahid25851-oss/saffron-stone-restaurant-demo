import Image from "next/image";
import { pageMetadata } from "@/lib/metadata";
import { CHEFS } from "@/data/content";
import { PageHero, SectionHeading, DemoNotice } from "@/components/ui/Common";
import { Reveal } from "@/components/ui/Reveal";
import { FinalCTA } from "@/components/sections/CTAs";

export const metadata = pageMetadata({
  title: "Our Chefs — Demo Chef Profiles",
  description:
    "Meet the fictional chefs of SAFFRON & STONE. All chef names, roles and profiles are demo content created for a NEXORA portfolio demo.",
  path: "/chefs",
  image: "/images/chefs/portrait-1.jpg",
});

export default function ChefsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Chefs"
        title="The Hands Behind the Plate"
        text="An imagined brigade of cooks, bakers and grill masters — shown here as demo profiles."
        image="/images/chefs/kitchen-2.jpg"
        imageAlt="Two chefs preparing dishes in an open kitchen"
      />
      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <DemoNotice className="mx-auto mb-12 max-w-3xl">
            <strong>Demo content:</strong> every chef profile on this page is fictional. Names, roles and biographies are invented, and the photographs are illustrative stock images of people unrelated to this brand.
          </DemoNotice>
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {CHEFS.map((c, i) => (
              <Reveal as="li" key={c.slug} delay={i * 100}>
                <article className="group h-full overflow-hidden rounded-2xl border border-espresso/10 bg-white shadow-card">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image src={c.image} alt={c.imageAlt} fill sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute top-3 left-3 rounded-full bg-espresso/90 px-3 py-1 text-[0.62rem] font-medium tracking-[0.14em] text-saffron uppercase">Demo profile</span>
                  </div>
                  <div className="p-6">
                    <h2 className="text-[1.7rem] leading-tight font-medium">{c.name}</h2>
                    <p className="mt-1 text-sm font-medium text-saffron-deep">{c.role}</p>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-brown/85">{c.bio}</p>
                    <p className="mt-4 border-t border-espresso/10 pt-3 text-xs tracking-[0.14em] text-brown/70 uppercase">Focus: {c.focus}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-espresso py-20 text-cream sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading tone="dark" eyebrow="In the Kitchen" title="Craft, Up Close" />
          <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {["kitchen-1", "kitchen-3", "kitchen-4", "kitchen-5"].map((k, i) => (
              <li key={k} className="relative aspect-[3/4] overflow-hidden rounded-xl">
                <Image src={`/images/chefs/${k}.jpg`} alt={["Chef cooking with steel pots", "Chef preparing food at the counter", "Chef organising ingredients", "Chef stirring a sauce in a steel pan"][i]} fill sizes="(min-width: 768px) 24vw, 48vw" className="object-cover" />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
