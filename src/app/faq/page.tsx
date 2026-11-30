import { Phone } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { FAQS } from "@/data/content";
import { SITE } from "@/lib/site";
import { PageHero } from "@/components/ui/Common";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";

export const metadata = pageMetadata({
  title: "FAQ — Frequently Asked Questions",
  description:
    "Answers to common questions about the SAFFRON & STONE demo restaurant website: reservations, menu, private dining, contact details and data handling.",
  path: "/faq",
  image: "/images/interior/table-cosy.jpg",
});

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Questions, Answered."
        text="Everything you might want to know about this demo restaurant."
        image="/images/interior/table-cosy.jpg"
        imageAlt="Cosy restaurant table with warm lighting"
      />
      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Accordion items={FAQS} />
          <div className="mt-14 rounded-2xl bg-espresso p-8 text-center text-cream">
            <h2 className="text-3xl font-medium">Still have a question?</h2>
            <p className="mt-2 text-beige/85">Give us a call or send a message.</p>
            <div className="mt-6 flex flex-col justify-center gap-3 min-[480px]:flex-row">
              <Button href={SITE.phoneHref}>
                <Phone className="h-4 w-4" aria-hidden="true" />
                {SITE.phoneDisplay}
              </Button>
              <Button href="/contact" variant="outline-light">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </>
  );
}
