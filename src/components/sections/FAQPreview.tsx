import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { FAQS } from "@/data/content";

export function FAQPreview() {
  return (
    <section className="bg-espresso py-20 text-cream sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow mb-4 flex items-center gap-3 text-saffron">
            <span className="h-px w-8 bg-saffron" aria-hidden="true" />
            FAQ
          </p>
          <h2 className="text-[2.3rem] leading-[1.05] font-medium sm:text-5xl">Questions, Answered.</h2>
          <p className="mt-5 text-lg text-beige/85">A few quick answers about this demo restaurant.</p>
          <div className="mt-8">
            <Button href="/faq" variant="outline-light">
              View All FAQs
            </Button>
          </div>
        </Reveal>
        <Reveal className="lg:col-span-8" delay={120}>
          <Accordion tone="dark" items={FAQS.slice(0, 5)} />
        </Reveal>
      </div>
    </section>
  );
}
