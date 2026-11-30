import Image from "next/image";
import { Flame, Sparkles, HandPlatter, Wheat } from "lucide-react";
import { SectionHeading } from "@/components/ui/Common";
import { Reveal } from "@/components/ui/Reveal";
import { EXPERIENCE } from "@/data/content";

const ICONS = { flavours: Flame, atmosphere: Sparkles, hospitality: HandPlatter, fresh: Wheat } as const;

export function Experience() {
  return (
    <section className="relative isolate overflow-hidden bg-espresso py-20 text-cream sm:py-28">
      <Image
        src="/images/interior/modern.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-25"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-espresso via-espresso/80 to-espresso" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          tone="dark"
          eyebrow="Our Experience"
          title="An Evening, Thoughtfully Composed"
          text="From the first welcome to the last spoonful of dessert, every detail is considered."
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERIENCE.map((e, i) => {
            const Icon = ICONS[e.icon];
            return (
              <Reveal as="li" key={e.title} delay={i * 100}>
                <div className="h-full rounded-2xl border border-cream/15 bg-cream/[0.04] p-7 backdrop-blur-sm transition-colors duration-500 hover:border-saffron/60 hover:bg-cream/[0.07]">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-saffron/50 text-saffron">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-[1.7rem] leading-tight font-medium">{e.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-beige/80">{e.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
