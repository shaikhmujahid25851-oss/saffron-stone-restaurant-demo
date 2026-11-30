import Image from "next/image";
import { Phone, CalendarDays, Users, Clock } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/ui/Common";
import { ReservationForm } from "@/components/forms/ReservationForm";
import { PhoneLink } from "@/components/ui/Common";
import { PLACEHOLDERS } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Reservations — Reserve a Table (Demo)",
  description:
    "Try the SAFFRON & STONE demo reservation form. This is a portfolio demonstration only — no real table is booked and no data is sent or stored.",
  path: "/reservations",
  image: "/images/interior/table-cosy.jpg",
});

export default function ReservationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Reservations"
        title="Your Table Is Waiting."
        text="Make your next dining experience memorable. Try our demonstration reservation form below."
        image="/images/interior/table-warm.jpg"
        imageAlt="Elegant restaurant table with warm lighting"
      />
      <section className="bg-cream py-12 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-espresso/10 bg-white p-5 shadow-card sm:p-9">
              <h2 className="mb-6 text-3xl font-medium sm:text-4xl">Request a Table</h2>
              <ReservationForm />
            </div>
          </div>
          <aside className="space-y-6 lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-soft">
              <Image src="/images/dining/serving.jpg" alt="A waiter presenting a gourmet dish at an elegant restaurant" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
            <div className="rounded-2xl bg-espresso p-7 text-cream">
              <h2 className="text-3xl font-medium">Prefer to speak to us?</h2>
              <p className="mt-3 text-beige/85">Tap the number below to call. On mobile this opens your phone dialler.</p>
              <PhoneLink className="mt-4 text-2xl text-saffron" withIcon />
            </div>
            <ul className="space-y-4 rounded-2xl border border-espresso/10 bg-beige/50 p-7 text-[0.95rem] text-brown">
              <li className="flex gap-3">
                <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-saffron-deep" aria-hidden="true" />
                <span>Date validation: choose today or a future date, up to 120 days ahead.</span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-saffron-deep" aria-hidden="true" />
                <span>{PLACEHOLDERS.hours} Time slots in the form are illustrative.</span>
              </li>
              <li className="flex gap-3">
                <Users className="mt-0.5 h-5 w-5 shrink-0 text-saffron-deep" aria-hidden="true" />
                <span>Large groups? Please call us or see our Private Dining page.</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-saffron-deep" aria-hidden="true" />
                <span>This demo does not send or store any information you type.</span>
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
