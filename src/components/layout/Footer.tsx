import Link from "next/link";
import { AtSign, Clock, Mail, MapPin, Phone, Share2 } from "lucide-react";
import { FOOTER_LINKS, PLACEHOLDERS, SITE } from "@/lib/site";
import { Logo } from "@/components/ui/Logo";
import { PhoneLink } from "@/components/ui/Common";

function LinkList({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="eyebrow mb-5 font-sans text-saffron">{title}</h2>
      <ul className="space-y-1">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="inline-flex min-h-9 items-center text-[0.95rem] text-beige/85 transition-colors hover:text-saffron"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative bg-espresso text-cream">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-8 sm:px-8 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-beige/80">
              A fictional modern Indian restaurant, created by NEXORA as a portfolio demonstration. Thoughtfully crafted
              flavours, beautiful presentation and an unforgettable dining experience.
            </p>
            <p className="mt-6 font-serif text-2xl text-saffron italic">{SITE.tagline}</p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            <LinkList title="Explore" links={FOOTER_LINKS.explore} />
            <LinkList title="Dine With Us" links={FOOTER_LINKS.dine} />
            <div className="col-span-2 sm:col-span-1">
              <h2 className="eyebrow mb-5 font-sans text-saffron">Get in Touch</h2>
              <ul className="space-y-4 text-[0.95rem] text-beige/85">
                <li>
                  <PhoneLink className="text-lg text-cream" />
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-saffron" aria-hidden="true" />
                  <span>{PLACEHOLDERS.address}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-1 h-4 w-4 shrink-0 text-saffron" aria-hidden="true" />
                  <span>{PLACEHOLDERS.email}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-saffron" aria-hidden="true" />
                  <span>{PLACEHOLDERS.hours}</span>
                </li>
              </ul>
              <h3 className="eyebrow mt-7 mb-3 font-sans text-saffron">Social</h3>
              <ul className="space-y-2 text-sm text-beige/75">
                <li className="flex items-center gap-2.5">
                  <AtSign className="h-4 w-4 text-saffron" aria-hidden="true" />
                  Instagram — [placeholder, not yet supplied]
                </li>
                <li className="flex items-center gap-2.5">
                  <Share2 className="h-4 w-4 text-saffron" aria-hidden="true" />
                  Facebook — [placeholder, not yet supplied]
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-cream/15 pt-7 text-sm text-beige/70 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5">
            <p>
              © {new Date().getFullYear()} SAFFRON &amp; STONE. Fictional restaurant — a{" "}
              <span className="text-cream">NEXORA</span> client demo website.
            </p>
            <p className="text-xs text-beige/55">
              All menu items, prices, chefs and reviews are illustrative demo content. Photography via Pexels, used for
              illustration only.
            </p>
          </div>
          <ul className="flex flex-wrap gap-x-6">
            {FOOTER_LINKS.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-9 items-center hover:text-saffron">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={SITE.phoneHref} className="inline-flex min-h-9 items-center gap-1.5 hover:text-saffron" aria-label={`Call ${SITE.phoneDisplay}`}>
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                {SITE.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
