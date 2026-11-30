import Image from "next/image";
import { Quote } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { DemoNotice } from "@/components/ui/Common";
import { CHEFS } from "@/data/content";

export function ChefSection() {
  const [lead, ...others] = CHEFS;
  return (
    <section className="bg-cream py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="order-2 lg:order-1 lg:col-span-6">
          <Reveal>
            <p className="eyebrow mb-4 flex items-center gap-3 text-saffron-deep">
              <span className="h-px w-8 bg-current" aria-hidden="true" />
              The Kitchen
            </p>
            <h2 className="text-[2.3rem] leading-[1.05] font-medium sm:text-5xl lg:text-6xl">
              Cooking Led by Curiosity &amp; Care
            </h2>
            <Quote className="mt-8 h-8 w-8 text-saffron" aria-hidden="true" />
            <blockquote className="mt-3 font-serif text-2xl leading-snug text-brown italic sm:text-[1.75rem]">
              Good Indian food should feel generous. Our job is to make that generosity look as beautiful as it tastes.
            </blockquote>
            <p className="mt-4 text-sm tracking-[0.14em] text-brown/80 uppercase">
              — {lead.name}, {lead.role}
            </p>
            <p className="mt-6 text-lg leading-relaxed text-brown/90">{lead.bio}</p>
            <DemoNotice className="mt-6">
              <strong>Demo content:</strong> chef names, roles and quotes are fictional and illustrative. Photography is
              for illustration only.
            </DemoNotice>
            <div className="mt-8">
              <Button href="/chefs" variant="dark">
                Meet Our Chefs
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal className="order-1 lg:order-2 lg:col-span-6">
          <div className="grid grid-cols-5 gap-4">
            <div className="relative col-span-3 aspect-[3/4] overflow-hidden rounded-2xl shadow-soft">
              <Image
                src={lead.image}
                alt={lead.imageAlt}
                fill
                sizes="(min-width: 1024px) 28vw, 55vw"
                className="object-cover"
              />
            </div>
            <div className="col-span-2 flex flex-col gap-4">
              {others.slice(0, 2).map((c) => (
                <div key={c.slug} className="relative flex-1 overflow-hidden rounded-2xl shadow-soft">
                  <Image src={c.image} alt={c.imageAlt} fill sizes="(min-width: 1024px) 18vw, 35vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
