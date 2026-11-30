import { SectionHeading } from "@/components/ui/Common";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { MenuCard } from "@/components/menu/MenuCard";
import { getSignatureItems } from "@/data/menu";

export function SignatureDishes() {
  const items = getSignatureItems().slice(0, 8);
  return (
    <section className="bg-beige/60 py-20 sm:py-28" aria-labelledby="signature-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Signature Dishes"
          title={<span id="signature-heading">Plates Worth Coming Back For</span>}
          text="A taste of the demo menu. Dishes and prices are illustrative and shown to demonstrate how a real menu could be presented."
        />
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((item, i) => (
            <Reveal as="li" key={item.slug} delay={(i % 4) * 90}>
              <MenuCard item={item} />
            </Reveal>
          ))}
        </ul>
        <div className="mt-12 flex justify-center">
          <Button href="/menu" size="lg" variant="dark">
            View Full Menu
          </Button>
        </div>
      </div>
    </section>
  );
}
