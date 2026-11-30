import Image from "next/image";
import { Briefcase, Cake, Phone, Users, Sparkles } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { PageHero, SectionHeading, DemoNotice } from "@/components/ui/Common";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Private Dining — Celebrations, Family & Business Dinners",
  description:
    "Explore private dining at SAFFRON & STONE (demo): private celebrations, family gatherings, business dinners and special occasions. Capacity and packages are placeholders.",
  path: "/private-dining",
  image: "/images/private/long-table.jpg",
});

const USES = [
  { icon: Cake, title: "Private Celebrations", text: "Birthdays, milestones and reunions in a room that feels entirely your own.", image: "/images/private/candlelit.jpg", alt: "Candlelit dinner table with flowers" },
  { icon: Users, title: "Family Gatherings", text: "Long tables, shared platters and generations around one meal.", image: "/images/private/family.jpg", alt: "Dining room with a long wooden table set for a family gathering" },
  { icon: Briefcase, title: "Business Dinners", text: "A calm, polished setting for client dinners and team celebrations.", image: "/images/private/long-table.jpg", alt: "Beautifully set long dining table with plates and silverware" },
  { icon: Sparkles, title: "Special Occasions", text: "Proposals, anniversaries and evenings worth planning properly.", image: "/images/private/twinkle.jpg", alt: "Romantic candlelit dinner setup with twinkle lights" },
];

const PLACEHOLDER_ROWS = [
  { room: "Private Room A", capacity: "[Capacity placeholder]", package: "[Package placeholder]" },
  { room: "Private Room B", capacity: "[Capacity placeholder]", package: "[Package placeholder]" },
  { room: "Full Restaurant Buyout", capacity: "[Capacity placeholder]", package: "[Package placeholder]" },
];

export default function PrivateDiningPage() {
  return (
    <>
      <PageHero
        eyebrow="Private Dining"
        title="Your Gathering, Beautifully Hosted"
        text="Intimate settings for the evenings that matter — shaped around your guests, your occasion and your menu."
        image="/images/private/long-table.jpg"
        imageAlt="Long dining table set for a private gathering"
      >
        <div className="flex flex-col gap-3 min-[480px]:flex-row">
          <Button href="#enquiry" size="lg">
            Make an Enquiry
          </Button>
          <Button href={SITE.phoneHref} variant="outline-light" size="lg">
            <Phone className="h-4 w-4" aria-hidden="true" />
            {SITE.phoneDisplay}
          </Button>
        </div>
      </PageHero>

      <section className="bg-cream py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Ways to Gather"
            title="A Room for Every Occasion"
            text="Private dining at SAFFRON & STONE is a concept for this demo. The following describes how a real restaurant might present these experiences."
          />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2">
            {USES.map((u, i) => (
              <Reveal as="li" key={u.title} delay={(i % 2) * 100}>
                <article className="group h-full overflow-hidden rounded-2xl border border-espresso/10 bg-white shadow-card">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={u.image} alt={u.alt} fill sizes="(min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-6 sm:p-8">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-saffron/15 text-saffron-deep">
                      <u.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-3xl font-medium">{u.title}</h3>
                    <p className="mt-2 text-brown/85">{u.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-beige/60 py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <SectionHeading eyebrow="Rooms & Packages" title="Capacity & Packages" text="All details below are placeholders until actual information is supplied by the restaurant." />
          <div className="mt-10 overflow-hidden rounded-2xl border border-espresso/10 bg-white shadow-card">
            <div className="hidden grid-cols-3 bg-espresso px-6 py-4 text-xs tracking-[0.16em] text-saffron uppercase sm:grid">
              <span>Space</span>
              <span>Capacity</span>
              <span>Package</span>
            </div>
            <ul className="divide-y divide-espresso/10">
              {PLACEHOLDER_ROWS.map((r) => (
                <li key={r.room} className="grid gap-1 px-5 py-5 sm:grid-cols-3 sm:gap-0 sm:px-6">
                  <span className="font-serif text-2xl font-semibold">{r.room}</span>
                  <span className="text-brown/80"><span className="sm:hidden font-medium text-espresso">Capacity: </span>{r.capacity}</span>
                  <span className="text-brown/80"><span className="sm:hidden font-medium text-espresso">Package: </span>{r.package}</span>
                </li>
              ))}
            </ul>
          </div>
          <DemoNotice className="mt-6">
            <strong>Placeholder content:</strong> room names, capacities and packages are not real and are shown only to illustrate the page layout.
          </DemoNotice>
        </div>
      </section>

      <section id="enquiry" className="bg-cream py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-4 text-saffron-deep">Enquire</p>
            <h2 className="text-[2.3rem] leading-[1.05] font-medium sm:text-5xl">Plan Your Private Dinner</h2>
            <p className="mt-5 text-lg text-brown/90">
              Share a few details and see how the enquiry experience works. Prefer to talk it through? Call us directly.
            </p>
            <Button href={SITE.phoneHref} variant="dark" size="lg" className="mt-7">
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {SITE.phoneDisplay}
            </Button>
            <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-2xl shadow-soft lg:block">
              <Image src="/images/private/family.jpg" alt="Warm dining room with a long table and soft lighting" fill sizes="40vw" className="object-cover" />
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-espresso/10 bg-white p-5 shadow-card sm:p-9">
              <EnquiryForm kind="private-dining" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
