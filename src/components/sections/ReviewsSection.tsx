import { Star } from "lucide-react";
import { SectionHeading, DemoNotice } from "@/components/ui/Common";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { REVIEWS } from "@/data/content";

export function ReviewCard({ review }: { review: (typeof REVIEWS)[number] }) {
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-espresso/10 bg-white p-7 shadow-card">
      <div className="flex items-center justify-between gap-3">
        <div className="flex gap-0.5" role="img" aria-label={`${review.rating} out of 5 stars`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              aria-hidden="true"
              className={i < review.rating ? "h-4 w-4 fill-saffron text-saffron" : "h-4 w-4 text-beige"}
            />
          ))}
        </div>
        <span className="rounded-full bg-saffron/15 px-2.5 py-1 text-[0.62rem] font-medium tracking-[0.14em] text-saffron-deep uppercase">
          Demo testimonial
        </span>
      </div>
      <blockquote className="mt-5 flex-1 font-serif text-[1.3rem] leading-snug text-espresso">“{review.quote}”</blockquote>
      <figcaption className="mt-6 border-t border-espresso/10 pt-4 text-sm">
        <span className="font-medium text-espresso">{review.name}</span>
        <span className="text-brown/70"> · {review.context}</span>
      </figcaption>
    </figure>
  );
}

export function ReviewsSection({ limit = 3, showLink = true }: { limit?: number; showLink?: boolean }) {
  return (
    <section className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Customer Reviews"
          title="Kind Words, Sample Edition"
          text="These are fictional sample testimonials, written to show how reviews would look on a real restaurant website."
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.slice(0, limit).map((r, i) => (
            <Reveal as="li" key={r.name} delay={(i % 3) * 100}>
              <ReviewCard review={r} />
            </Reveal>
          ))}
        </ul>
        <DemoNotice className="mx-auto mt-10 max-w-2xl">
          <strong>Demo testimonials only.</strong> These are not genuine customer reviews and must be replaced with
          real, verified feedback before launch.
        </DemoNotice>
        {showLink && (
          <div className="mt-8 flex justify-center">
            <Button href="/reviews" variant="outline">
              See All Sample Reviews
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
