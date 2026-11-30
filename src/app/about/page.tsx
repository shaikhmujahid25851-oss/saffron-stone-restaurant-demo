import Image from "next/image";
import { Flame, Gem, HeartHandshake } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { PageHero, SectionHeading, DemoNotice } from "@/components/ui/Common";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ReservationCTA } from "@/components/sections/CTAs";

export const metadata = pageMetadata({
  title: "Our Story — The Concept Behind SAFFRON & STONE",
  description:
    "Discover the fictional story and culinary philosophy of SAFFRON & STONE, a modern Indian fine-dining concept created as a NEXORA portfolio demo.",
  path: "/about",
  image: "/images/interior/modern.jpg",
});

const CHAPTERS = [
  {
    word: "Saffron",
    text: "Aroma, colour and celebration. Saffron is the thread of gold that runs through the menu — in the warmth of the spices, the glow of the room, and the sense that every meal is a small occasion.",
    image: "/images/food/brass-butter-chicken.jpg",
    alt: "Butter chicken in a brass bowl on a wooden table",
  },
  {
    word: "Stone",
    text: "Patience, fire and permanence. Stone stands for the tandoor, for slow-cooked gravies and for the kind of table you return to again and again. It is the quiet foundation beneath every plate.",
    image: "/images/interior/table-warm.jpg",
    alt: "Elegant table setting under warm restaurant lighting",
  },
];

const VALUES = [
  { icon: Flame, title: "Honest Flavour", text: "Generously spiced, confidently balanced dishes that taste like they mean it." },
  { icon: Gem, title: "Quiet Elegance", text: "Contemporary plating and warm, understated surroundings — never fussy." },
  { icon: HeartHandshake, title: "True Hospitality", text: "Attentive, unhurried service that makes every guest feel looked after." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="Gold Thread, Patient Fire"
        text="The story of SAFFRON & STONE — a fictional restaurant concept imagined for a portfolio demo."
        image="/images/interior/modern.jpg"
        imageAlt="Modern restaurant interior with warm, muted lighting"
      />

      <section className="bg-cream py-20 sm:py-28">
        <div className="mx-auto max-w-7xl space-y-20 px-5 sm:space-y-28 sm:px-8">
          <DemoNotice className="mx-auto max-w-3xl">
            <strong>Fictional brand story.</strong> SAFFRON &amp; STONE is not a real restaurant. The story, philosophy and details on this page are invented for demonstration and make no claims about real history, sourcing, awards or certifications.
          </DemoNotice>
          {CHAPTERS.map((c, i) => (
            <div key={c.word} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
              <Reveal className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-soft">
                  <Image src={c.image} alt={c.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
                </div>
              </Reveal>
              <Reveal delay={120}>
                <p className="eyebrow mb-3 text-saffron-deep">The name, part {i + 1}</p>
                <h2 className="text-5xl font-medium italic sm:text-7xl">{c.word}</h2>
                <p className="mt-6 text-lg leading-relaxed text-brown/90">{c.text}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-espresso py-20 text-cream sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading tone="dark" eyebrow="Culinary Philosophy" title="What We Believe" text="Three ideas guide the imagined kitchen and dining room." />
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 100}>
                <div className="h-full rounded-2xl border border-cream/15 bg-cream/[0.04] p-8">
                  <v.icon className="h-8 w-8 text-saffron" aria-hidden="true" />
                  <h3 className="mt-5 text-3xl font-medium">{v.title}</h3>
                  <p className="mt-3 text-beige/80">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-cream py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <h2 className="text-[2.3rem] leading-[1.05] font-medium sm:text-5xl">The Dining Experience</h2>
            <p className="mt-6 text-lg leading-relaxed text-brown/90">
              Imagine arriving to soft light and the scent of warm spices. A table set with care. Dishes arriving in
              sequence, designed to be shared and savoured. A dessert that lingers, and a cup of chai to close.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-brown/90">
              That is the feeling SAFFRON &amp; STONE is designed around: <em className="font-serif text-xl">a taste worth remembering.</em>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/menu" variant="dark">Explore the Menu</Button>
              <Button href="/chefs" variant="outline">Meet the Chefs</Button>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl"><Image src="/images/dining/serving.jpg" alt="Waiter presenting a gourmet dish" fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover" /></div>
              <div className="relative mt-10 aspect-[3/4] overflow-hidden rounded-2xl"><Image src="/images/chefs/kitchen-3.jpg" alt="Chef preparing food at a professional kitchen counter" fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover" /></div>
            </div>
          </Reveal>
        </div>
      </section>
      <ReservationCTA />
    </>
  );
}
