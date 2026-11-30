import type { ReactNode } from "react";
import { DemoNotice } from "./Common";

export function LegalPage({
  title,
  updated,
  intro,
  children,
}: {
  title: string;
  updated: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <>
      <section className="bg-espresso text-cream">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="eyebrow mb-4 flex items-center gap-3 text-saffron">
            <span className="h-px w-8 bg-saffron" aria-hidden="true" />
            Legal
          </p>
          <h1 className="text-[2.6rem] leading-[1.05] font-medium sm:text-6xl">{title}</h1>
          <p className="mt-5 text-lg text-beige/85">{intro}</p>
          <p className="mt-4 text-sm text-beige/60">Last updated: {updated}</p>
        </div>
      </section>
      <section className="bg-cream py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <DemoNotice className="mb-10">
            <strong>Demo document:</strong> this is sample text written for a NEXORA portfolio demo. It is not legal advice and must be reviewed and replaced by the real business before any live use.
          </DemoNotice>
          <div className="space-y-10 [&_h2]:mb-3 [&_h2]:text-3xl [&_h2]:font-medium [&_li]:leading-relaxed [&_p]:leading-relaxed [&_p]:text-brown/90 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6 [&_ul]:text-brown/90 [&_a]:text-saffron-deep [&_a]:underline">
            {children}
          </div>
        </div>
      </section>
    </>
  );
}
