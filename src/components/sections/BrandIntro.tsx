import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { DemoNotice } from "@/components/ui/Common";

const PILLARS = [
  { title: "Balance", text: "Rich beside bright, smoke beside cool." },
  { title: "Craft", text: "Dishes prepared to order and plated with care." },
  { title: "Welcome", text: "Warm, unhurried hospitality at every table." },
];

export function BrandIntro() {
  return (
    <section id="intro" className="relative overflow-hidden bg-cream py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-2xl shadow-soft">
            <Image
              src="/images/interior/candlelit.jpg"
              alt="Candlelit table setting at an elegant restaurant"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -right-2 -bottom-8 w-[46%] overflow-hidden rounded-2xl border-[6px] border-cream shadow-soft sm:-right-8">
            <div className="relative aspect-square">
              <Image
                src="/images/food/brass-butter-chicken.jpg"
                alt="Butter chicken served in a brass bowl"
                fill
                sizes="(min-width: 1024px) 20vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>

        <div className="pt-6 lg:pt-0">
          <Reveal>
            <p className="eyebrow mb-4 flex items-center gap-3 text-saffron-deep">
              <span className="h-px w-8 bg-current" aria-hidden="true" />
              Our Philosophy
            </p>
            <h2 className="text-[2.3rem] leading-[1.05] font-medium sm:text-5xl lg:text-6xl">More Than Just a Meal.</h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-6 text-lg leading-relaxed text-brown/90">
              SAFFRON &amp; STONE imagines a dining room where the warmth of Indian home cooking meets the poise of
              contemporary presentation. <em className="font-serif text-xl">Saffron</em> stands for aroma, colour and
              celebration; <em className="font-serif text-xl">stone</em> for the slow, patient fire of the tandoor and
              the quiet permanence of a table you return to.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-brown/90">
              The concept is simple: honest, generously spiced dishes, beautifully plated, served in an atmosphere that
              invites you to stay a little longer. Whether it is a quiet dinner for two or a long family table, every
              visit is meant to feel like an occasion.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {PILLARS.map((p) => (
                <li key={p.title} className="border-t-2 border-saffron pt-3">
                  <h3 className="font-serif text-2xl font-semibold">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-brown/80">{p.text}</p>
                </li>
              ))}
            </ul>
            <DemoNotice className="mt-8">
              <strong>Demo content:</strong> the brand story above is fictional and written for a portfolio demo.
            </DemoNotice>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/about" variant="dark">
                Read Our Story
              </Button>
              <Button href="/chefs" variant="outline">
                Meet the Chefs
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
