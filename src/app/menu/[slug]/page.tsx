import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Flame, Phone, Users } from "lucide-react";
import { CATEGORY_LABELS, MENU_ITEMS, getItem } from "@/data/menu";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";
import { formatINR } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { DemoNotice, DietLabel } from "@/components/ui/Common";
import { MenuCard } from "@/components/menu/MenuCard";
import { CopyLinkButton } from "@/components/menu/CopyLinkButton";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return MENU_ITEMS.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getItem(slug);
  if (!item) return { title: "Dish not found" };
  return pageMetadata({
    title: `${item.name} — Demo Menu`,
    description: `${item.short} Illustrative price ${formatINR(item.price)}. Part of the SAFFRON & STONE demo menu.`,
    path: `/menu/${item.slug}`,
    image: item.image,
  });
}

const SPICE = ["Mild", "Gently spiced", "Medium", "Bold"];

export default async function MenuItemPage({ params }: Props) {
  const { slug } = await params;
  const item = getItem(slug);
  if (!item) notFound();

  const pairings = item.pairsWith.map((s) => getItem(s)).filter((i): i is NonNullable<typeof i> => !!i);
  const related = MENU_ITEMS.filter((i) => i.category === item.category && i.slug !== item.slug).slice(0, 3);

  return (
    <>
      <section className="bg-cream pt-8 pb-16 sm:pt-12 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-brown/80">
            <Link href="/menu" className="inline-flex min-h-9 items-center gap-1.5 hover:text-saffron-deep">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Menu
            </Link>
            <span aria-hidden="true">/</span>
            <span>{CATEGORY_LABELS[item.category]}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-soft lg:aspect-[5/4]">
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              {item.popular && (
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-espresso/90 px-3.5 py-1.5 text-[0.7rem] font-medium tracking-[0.16em] text-saffron uppercase">
                  <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                  Popular
                </span>
              )}
            </div>

            <div className="flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-3">
                <DietLabel diet={item.diet} />
                <span className="eyebrow text-saffron-deep">{CATEGORY_LABELS[item.category]}</span>
              </div>
              <h1 className="mt-4 text-[2.5rem] leading-[1.05] font-medium sm:text-5xl lg:text-6xl">{item.name}</h1>
              <p className="mt-5 text-lg leading-relaxed text-brown/90">{item.long}</p>

              <dl className="mt-8 grid grid-cols-2 gap-4 border-y border-espresso/15 py-6">
                <div>
                  <dt className="eyebrow text-[0.65rem] text-brown/70">Illustrative price</dt>
                  <dd className="mt-1 font-serif text-4xl font-semibold">{formatINR(item.price)}</dd>
                </div>
                <div>
                  <dt className="eyebrow text-[0.65rem] text-brown/70">Portion</dt>
                  <dd className="mt-2 flex items-center gap-2 text-lg">
                    <Users className="h-4 w-4 text-saffron-deep" aria-hidden="true" />
                    {item.serves}
                  </dd>
                </div>
                <div className="col-span-2">
                  <dt className="eyebrow text-[0.65rem] text-brown/70">Spice level</dt>
                  <dd className="mt-2 flex items-center gap-3">
                    <span className="flex gap-1" aria-hidden="true">
                      {[0, 1, 2].map((n) => (
                        <Flame key={n} className={n < item.spice ? "h-5 w-5 fill-saffron text-saffron-deep" : "h-5 w-5 text-beige"} />
                      ))}
                    </span>
                    <span className="text-lg">{SPICE[item.spice]}</span>
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap">
                <Button href="/reservations" size="lg">
                  Reserve a Table
                </Button>
                <Button href={SITE.phoneHref} variant="dark" size="lg">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call to Enquire
                </Button>
                <CopyLinkButton name={item.name} />
              </div>

              <DemoNotice className="mt-8">
                Demo dish with an illustrative price. Allergen information: [placeholder — to be supplied by the
                restaurant]. This dish is not available at a real restaurant.
              </DemoNotice>
            </div>
          </div>
        </div>
      </section>

      {pairings.length > 0 && (
        <section className="bg-beige/60 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 className="text-3xl font-medium sm:text-4xl">Pairs Well With</h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {pairings.map((p) => (
                <li key={p.slug}>
                  <MenuCard item={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="bg-cream py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 className="text-3xl font-medium sm:text-4xl">More from {CATEGORY_LABELS[item.category]}</h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <MenuCard item={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
