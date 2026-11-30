import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/Common";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const TILES = [
  { src: "/images/interior/table-warm.jpg", alt: "Restaurant interior with an elegant set table", label: "Restaurant Interior", cls: "col-span-2 row-span-2" },
  { src: "/images/food/butter-chicken.jpg", alt: "Signature butter chicken dish", label: "Signature Dishes", cls: "" },
  { src: "/images/interior/lounge.jpg", alt: "Table settings with wooden furniture and foliage", label: "Table Settings", cls: "" },
  { src: "/images/chefs/kitchen-1.jpg", alt: "Chef preparing food in a professional kitchen", label: "Chef Preparation", cls: "" },
  { src: "/images/dining/wine-pour.jpg", alt: "Dining atmosphere with a waiter pouring wine", label: "Dining Atmosphere", cls: "" },
  { src: "/images/food/paneer-tikka.jpg", alt: "Paneer tikka on a black platter", label: "Signature Dishes", cls: "col-span-2 sm:col-span-4" },
];

export function GalleryPreview() {
  return (
    <section className="bg-beige/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Dining Gallery"
          title="A Glimpse of the Table"
          text="Interiors, signature dishes, table settings, kitchen craft and the atmosphere in between."
        />
        <div className="mt-12 grid auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] sm:grid-cols-4 sm:gap-4 lg:auto-rows-[14rem]">
          {TILES.map((t, i) => (
            <Reveal key={t.src} delay={i * 70} className={`${t.cls} group relative overflow-hidden rounded-2xl`}>
              <Link href="/gallery" aria-label={`${t.label} — open the full gallery`} className="absolute inset-0 block">
                <Image
                  src={t.src}
                  alt={t.alt}
                  fill
                  sizes="(min-width: 1024px) 28vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                <span className="absolute bottom-3 left-4 text-[0.68rem] tracking-[0.2em] text-cream uppercase sm:bottom-4">
                  {t.label}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <Button href="/gallery" size="lg" variant="dark">
            View Full Gallery
          </Button>
        </div>
      </div>
    </section>
  );
}
