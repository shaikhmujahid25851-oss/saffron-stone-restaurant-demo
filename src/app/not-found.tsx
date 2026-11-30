import Image from "next/image";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Page Not Found",
  description: "The page you were looking for could not be found.",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[70vh] items-center overflow-hidden bg-espresso text-center text-cream">
      <Image src="/images/interior/candlelit.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-35" />
      <div className="absolute inset-0 -z-10 bg-espresso/60" aria-hidden="true" />
      <div className="mx-auto max-w-2xl px-5 py-20">
        <p className="font-serif text-8xl font-medium text-saffron sm:text-9xl">404</p>
        <h1 className="mt-2 text-4xl font-medium sm:text-5xl">This Table Isn&apos;t Set.</h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-beige/90">
          The page you&apos;re looking for doesn&apos;t exist or may have moved. Let us guide you back to something delicious.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 min-[480px]:flex-row">
          <Button href="/" size="lg">
            Back to Home
          </Button>
          <Button href="/menu" variant="outline-light" size="lg">
            View Menu
          </Button>
        </div>
        <a href={SITE.phoneHref} className="mt-8 inline-flex min-h-11 items-center gap-2 text-saffron hover:underline" aria-label={`Call ${SITE.phoneDisplay}`}>
          <Phone className="h-4 w-4" aria-hidden="true" />
          {SITE.phoneDisplay}
        </a>
      </div>
    </section>
  );
}
