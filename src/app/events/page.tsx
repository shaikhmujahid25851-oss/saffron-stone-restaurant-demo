import Image from "next/image";
import { Phone } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { PageHero, SectionHeading, DemoNotice } from "@/components/ui/Common";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ReservationCTA } from "@/components/sections/CTAs";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Events & Celebrations — Birthdays, Anniversaries & More",
  description:
    "Birthday celebrations, anniversaries, family dinners, corporate gatherings and private events at SAFFRON & STONE (demo). Try the event enquiry form.",
  path: "/events",
  image: "/images/events/couple-toast.jpg",
});

const EVENTS = [
  { title: "Birthday Celebrations", text: "Candles, shared platters and a dessert moment to remember.", image: "/images/events/birthday-party.jpg", alt: "Birthday celebration with sparklers in a restaurant" },
  { title: "Anniversaries", text: "A quiet corner, a considered menu and an evening just for two.", image: "/images/events/couple-toast.jpg", alt: "Couple toasting at a romantic anniversary dinner" },
  { title: "Family Dinners", text: "Generous tables for every generation, from the youngest to the eldest.", image: "/images/private/family.jpg", alt: "Long wooden table set for a family dinner" },
  { title: "Corporate Gatherings", text: "Refined, relaxed hospitality for teams, partners and clients.", image: "/images/dining/wine-pour.jpg", alt: "Waiter pouring wine for guests at a group dinner" },
  { title: "Private Events", text: "Bespoke evenings shaped around your guest list and your vision.", image: "/images/private/twinkle.jpg", alt: "Candlelit private event setting with twinkle lights" },
  { title: "Dessert Moments", text: "Finish a celebration with something sweet and sparkling.", image: "/images/events/dessert-candle.jpg", alt: "Celebration desserts with a sparkling candle" },
];

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Events & Celebrations"
        title="Moments Worth Celebrating"
        text="From birthdays to boardroom dinners, SAFFRON & STONE imagines an event experience that feels effortless."
        image="/images/events/birthday-party.jpg"
        imageAlt="Joyful birthday celebration in a restaurant"
      >
        <div className="flex flex-col gap-3 min-[480px]:flex-row">
          <Button href="#enquiry" size="lg">
            Event Enquiry
          </Button>
          <Button href={SITE.phoneHref} variant="outline-light" size="lg">
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {SITE.phoneDisplay}
          </Button>
        </div>
      </PageHero>

      <section className="bg-cream py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Celebrate With Us"
            title="Every Occasion, Considered"
            text="Event availability and packages are not offered in this demo. The following shows how a real restaurant could present its celebration services."
          />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {EVENTS.map((e, i) => (
              <Reveal as="li" key={e.title} delay={(i % 3) * 90}>
                <article className="group h-full overflow-hidden rounded-2xl border border-espresso/10 bg-white shadow-card">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={e.image} alt={e.alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-[1.7rem] font-medium">{e.title}</h3>
                    <p className="mt-2 text-brown/85">{e.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
          <DemoNotice className="mx-auto mt-10 max-w-2xl">
            <strong>No availability is implied.</strong> Dates, packages and pricing for events are placeholders until a real restaurant supplies them.
          </DemoNotice>
        </div>
      </section>

      <section id="enquiry" className="bg-beige/60 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-4 text-saffron-deep">Event Enquiry</p>
            <h2 className="text-[2.3rem] leading-[1.05] font-medium sm:text-5xl">Tell Us About Your Event</h2>
            <p className="mt-5 text-lg text-brown/90">Try the enquiry form, or tap to call and speak to us directly.</p>
            <div className="mt-7 flex flex-col gap-3 min-[480px]:flex-row">
              <Button href={SITE.phoneHref} variant="dark" size="lg">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Now
              </Button>
              <Button href="/reservations" variant="outline" size="lg">
                Reserve a Table
              </Button>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-espresso/10 bg-white p-5 shadow-card sm:p-9">
              <EnquiryForm kind="events" />
            </div>
          </div>
        </div>
      </section>
      <ReservationCTA />
    </>
  );
}
