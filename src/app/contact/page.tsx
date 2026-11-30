import { AtSign, Clock, Mail, MapPin, Phone, Share2 } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { PLACEHOLDERS, SITE } from "@/lib/site";
import { PageHero, DemoNotice } from "@/components/ui/Common";
import { Button } from "@/components/ui/Button";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata = pageMetadata({
  title: "Contact — Call or Message SAFFRON & STONE",
  description:
    "Contact SAFFRON & STONE (demo restaurant). Call +91 82874 42290 or try the demo contact form. Address, email and opening hours are placeholders.",
  path: "/contact",
  image: "/images/interior/lounge.jpg",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We'd Love to Hear from You"
        text="Tap the number to call, or try the demo contact form."
        image="/images/interior/lounge.jpg"
        imageAlt="Elegant restaurant interior with wooden furniture and warm lighting"
      />
      <section className="bg-cream py-12 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl bg-espresso p-6 text-cream shadow-soft sm:p-9">
              <p className="eyebrow text-saffron">Call us</p>
              <a
                href={SITE.phoneHref}
                aria-label={`Call SAFFRON & STONE on ${SITE.phoneDisplay}`}
                className="mt-3 flex min-h-12 items-center gap-3 font-serif text-[1.65rem] leading-none font-semibold text-cream hover:text-saffron min-[400px]:text-[2rem] sm:text-4xl"
              >
                <Phone className="h-6 w-6 shrink-0 text-saffron" aria-hidden="true" />
                {SITE.phoneDisplay}
              </a>
              <p className="mt-3 text-sm text-beige/80">Tap to call on mobile. Opening hours are not yet confirmed.</p>
              <Button href={SITE.phoneHref} size="lg" className="mt-6 w-full">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Now
              </Button>
            </div>

            <ul className="divide-y divide-espresso/10 rounded-2xl border border-espresso/10 bg-white shadow-card">
              {[
                { icon: MapPin, title: "Address", text: PLACEHOLDERS.address },
                { icon: Mail, title: "Email", text: PLACEHOLDERS.email },
                { icon: Clock, title: "Business Hours", text: PLACEHOLDERS.hours },
                { icon: AtSign, title: "Instagram", text: "[Social media placeholder — not yet supplied]" },
                { icon: Share2, title: "Facebook", text: "[Social media placeholder — not yet supplied]" },
              ].map((r) => (
                <li key={r.title} className="flex gap-4 p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-saffron/15 text-saffron-deep">
                    <r.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-sans text-xs font-medium tracking-[0.16em] text-brown/70 uppercase">{r.title}</h2>
                    <p className="mt-1 break-words text-espresso">{r.text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div
              role="img"
              aria-label="Map placeholder — location not yet supplied"
              className="relative flex aspect-[16/10] flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-espresso/30 bg-beige text-center"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(36,24,18,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(36,24,18,0.07) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            >
              <MapPin className="h-9 w-9 text-saffron-deep" aria-hidden="true" />
              <p className="mt-2 font-serif text-2xl">Map placeholder</p>
              <p className="px-6 text-sm text-brown/80">An embedded map will appear here once a real address is supplied.</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-espresso/10 bg-white p-5 shadow-card sm:p-9">
              <h2 className="mb-6 text-3xl font-medium sm:text-4xl">Send a Message</h2>
              <ContactForm />
            </div>
            <DemoNotice className="mt-6">
              This site is a NEXORA portfolio demo. The restaurant is fictional; address, email and opening hours have
              deliberately not been invented.
            </DemoNotice>
          </div>
        </div>
      </section>
    </>
  );
}
