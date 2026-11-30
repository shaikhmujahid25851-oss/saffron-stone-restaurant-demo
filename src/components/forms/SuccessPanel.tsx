"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { CheckCircle2, Phone } from "lucide-react";
import { SITE } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { DemoNotice } from "@/components/ui/Common";

export function SuccessPanel({
  title,
  intro,
  summary,
  notice,
  onReset,
  resetLabel,
  children,
}: {
  title: string;
  intro: string;
  summary?: { label: string; value: string }[];
  notice: string;
  onReset: () => void;
  resetLabel: string;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    ref.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      className="rounded-2xl border border-olive/40 bg-white p-6 text-center shadow-card outline-none sm:p-10"
    >
      <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-olive/15 text-olive-deep">
        <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
      </span>
      <h2 className="mt-5 text-3xl leading-tight font-medium sm:text-4xl">{title}</h2>
      <p className="mx-auto mt-3 max-w-lg text-brown/90">{intro}</p>

      {summary && (
        <dl className="mx-auto mt-7 grid max-w-md gap-px overflow-hidden rounded-xl border border-espresso/10 bg-espresso/10 text-left">
          {summary.map((s) => (
            <div key={s.label} className="grid grid-cols-[7.5rem_1fr] gap-3 bg-cream px-4 py-3 text-sm sm:grid-cols-[9rem_1fr]">
              <dt className="text-brown/70">{s.label}</dt>
              <dd className="font-medium break-words text-espresso">{s.value}</dd>
            </div>
          ))}
        </dl>
      )}

      <DemoNotice className="mx-auto mt-6 max-w-md text-left">{notice}</DemoNotice>
      {children}

      <p className="mt-6 text-sm text-brown/80">Questions? Call us on</p>
      <a
        href={SITE.phoneHref}
        aria-label={`Call SAFFRON & STONE on ${SITE.phoneDisplay}`}
        className="mt-1 inline-flex min-h-11 items-center gap-2 font-serif text-3xl font-semibold text-espresso hover:text-saffron-deep"
      >
        <Phone className="h-5 w-5 text-saffron-deep" aria-hidden="true" />
        {SITE.phoneDisplay}
      </a>

      <div className="mt-6 flex flex-col justify-center gap-3 min-[480px]:flex-row">
        <Button onClick={onReset} variant="dark">
          {resetLabel}
        </Button>
        <Button href="/menu" variant="outline">
          Browse the Menu
        </Button>
      </div>
    </div>
  );
}
