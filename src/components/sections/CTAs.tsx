import Image from "next/image";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/lib/site";

export function ReservationCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-espresso py-24 text-center text-cream sm:py-32">
      <Image
        src="/images/interior/table-cosy.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-45"
      />
      <div className="absolute inset-0 -z-10 bg-espresso/60" aria-hidden="true" />
      <Reveal className="mx-auto max-w-3xl px-5">
        <p className="eyebrow mb-5 text-saffron">Reservations</p>
        <h2 className="text-[2.6rem] leading-[1.04] font-medium sm:text-6xl lg:text-7xl">Your Table Is Waiting.</h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-beige/90 sm:text-xl">Make your next dining experience memorable.</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 min-[480px]:flex-row">
          <Button href="/reservations" size="lg">
            Reserve Your Table
          </Button>
          <Button href={SITE.phoneHref} variant="outline-light" size="lg">
            <Phone className="h-4 w-4" aria-hidden="true" />
            {SITE.phoneDisplay}
          </Button>
        </div>
        <p className="mt-6 text-xs tracking-wider text-beige/60 uppercase">Demo reservation form — no real table is booked</p>
      </Reveal>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-saffron py-20 text-center text-espresso sm:py-28">
      <div
        className="absolute inset-0 -z-10 opacity-[0.12]"
        style={{ backgroundImage: "radial-gradient(#241812 1px, transparent 1px)", backgroundSize: "18px 18px" }}
        aria-hidden="true"
      />
      <Reveal className="mx-auto max-w-3xl px-5">
        <h2 className="text-[2.5rem] leading-[1.05] font-semibold sm:text-6xl lg:text-7xl">Good Food. Beautiful Moments.</h2>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 min-[480px]:flex-row">
          <Button href="/menu" variant="dark" size="lg">
            View Menu
          </Button>
          <Button href="/contact" variant="outline" size="lg" className="border-espresso text-espresso">
            Contact Us
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
