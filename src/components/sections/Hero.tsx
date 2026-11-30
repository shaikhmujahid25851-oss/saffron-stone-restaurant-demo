import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-6.5rem)] items-center overflow-hidden bg-espresso text-cream">
      <Image
        src="/images/food/spread-dark.jpg"
        alt="A spread of Indian curries in bowls on a dark rustic wooden table"
        fill
        priority
        sizes="100vw"
        className="-z-20 animate-slow-zoom object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-espresso/95 via-espresso/70 to-espresso/20" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-espresso via-transparent to-espresso/40" aria-hidden="true" />

      <div className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <p className="eyebrow animate-fade-up mb-6 flex items-center gap-3 text-saffron">
          <span className="h-px w-10 bg-saffron" aria-hidden="true" />
          A Taste Worth Remembering
        </p>
        <h1 className="animate-fade-up max-w-3xl text-[2.9rem] leading-[1.02] font-medium [animation-delay:150ms] min-[400px]:text-6xl sm:text-7xl lg:text-[5.6rem]">
          Where Every Flavour <span className="text-saffron italic">Tells a Story.</span>
        </h1>
        <p className="animate-fade-up mt-7 max-w-xl text-base leading-relaxed text-beige/90 [animation-delay:300ms] sm:text-xl">
          Experience thoughtfully crafted cuisine, elegant surroundings, and moments worth sharing at SAFFRON &amp; STONE.
        </p>
        <div className="animate-fade-up mt-10 flex flex-col gap-3 [animation-delay:450ms] min-[480px]:flex-row min-[480px]:flex-wrap">
          <Button href="/menu" size="lg">
            Explore Our Menu
          </Button>
          <Button href="/reservations" variant="outline-light" size="lg">
            Reserve a Table
          </Button>
        </div>
        <p className="animate-fade-in mt-8 text-xs tracking-[0.18em] text-beige/60 uppercase [animation-delay:900ms]">
          Fictional restaurant · NEXORA portfolio demo
        </p>
      </div>

      <a
        href="#intro"
        aria-label="Scroll to the introduction"
        className="absolute bottom-5 left-1/2 hidden h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border border-cream/40 text-cream transition-colors hover:bg-saffron hover:text-espresso sm:flex"
      >
        <ChevronDown className="h-5 w-5 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
