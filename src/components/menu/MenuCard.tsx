import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";
import type { MenuItem } from "@/data/menu";
import { CATEGORY_LABELS } from "@/data/menu";
import { formatINR } from "@/lib/utils";
import { DietMark } from "@/components/ui/Common";

export function MenuCard({ item, priority = false }: { item: MenuItem; priority?: boolean }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-espresso/10 bg-white shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-soft">
      <Link
        href={`/menu/${item.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-beige"
        aria-label={`View details for ${item.name}`}
        tabIndex={-1}
      >
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, (min-width: 520px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
          <DietMark diet={item.diet} className="h-[22px] w-[22px] shadow-sm" />
          {item.popular && (
            <span className="inline-flex items-center gap-1 rounded-full bg-espresso/90 px-3 py-1 text-[0.65rem] font-medium tracking-[0.16em] text-saffron uppercase backdrop-blur">
              <Flame className="h-3 w-3" aria-hidden="true" />
              Popular
            </span>
          )}
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="eyebrow text-[0.65rem] text-saffron-deep">{CATEGORY_LABELS[item.category]}</p>
        <h3 className="mt-2 text-[1.55rem] leading-tight font-semibold text-espresso">{item.name}</h3>
        <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-brown/80">{item.short}</p>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-x-3 gap-y-3 border-t border-espresso/10 pt-4">
          <div>
            <p className="font-serif text-2xl font-semibold text-espresso">{formatINR(item.price)}</p>
            <p className="text-[0.68rem] tracking-wider text-brown/60 uppercase">Illustrative price</p>
          </div>
          <Link
            href={`/menu/${item.slug}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-espresso/30 px-4 text-[0.74rem] font-medium tracking-[0.1em] text-espresso uppercase transition-colors hover:bg-espresso hover:text-cream"
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
