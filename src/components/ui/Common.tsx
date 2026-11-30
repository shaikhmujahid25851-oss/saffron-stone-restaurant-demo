import Image from "next/image";
import type { ReactNode } from "react";
import { Phone, Leaf, Drumstick, Info } from "lucide-react";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function PhoneLink({
  className,
  label,
  withIcon = true,
  ariaPrefix = "Call SAFFRON & STONE on",
}: {
  className?: string;
  label?: string;
  withIcon?: boolean;
  ariaPrefix?: string;
}) {
  return (
    <a
      href={SITE.phoneHref}
      aria-label={`${ariaPrefix} ${SITE.phoneDisplay}`}
      className={cn("inline-flex min-h-8 items-center gap-2 whitespace-nowrap font-medium hover:text-saffron", className)}
    >
      {withIcon && <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />}
      <span>{label ?? SITE.phoneDisplay}</span>
    </a>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
  tone = "light",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  align?: "center" | "left";
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <Reveal className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "text-left", className)}>
      {eyebrow && (
        <p className={cn("eyebrow mb-4 flex items-center gap-3", align === "center" && "justify-center", dark ? "text-saffron" : "text-saffron-deep")}>
          <span className="h-px w-8 bg-current" aria-hidden="true" />
          {eyebrow}
          {align === "center" && <span className="h-px w-8 bg-current" aria-hidden="true" />}
        </p>
      )}
      <h2 className={cn("text-[2.15rem] leading-[1.08] font-medium sm:text-5xl lg:text-[3.4rem]", dark ? "text-cream" : "text-espresso")}>
        {title}
      </h2>
      {text && (
        <p className={cn("mt-5 text-base leading-relaxed sm:text-lg", dark ? "text-beige/85" : "text-brown/85")}>{text}</p>
      )}
    </Reveal>
  );
}

export function DietMark({ diet, className }: { diet: "veg" | "non-veg"; className?: string }) {
  const veg = diet === "veg";
  return (
    <span
      role="img"
      aria-label={veg ? "Vegetarian" : "Non-vegetarian"}
      title={veg ? "Vegetarian" : "Non-vegetarian"}
      className={cn(
        "inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[3px] border-2 bg-white",
        veg ? "border-[#2e7d32]" : "border-[#b3261e]",
        className
      )}
    >
      <span className={cn("h-2 w-2 rounded-full", veg ? "bg-[#2e7d32]" : "bg-[#b3261e]")} />
    </span>
  );
}

export function DietLabel({ diet }: { diet: "veg" | "non-veg" }) {
  const veg = diet === "veg";
  const Icon = veg ? Leaf : Drumstick;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.68rem] font-medium tracking-wider uppercase",
        veg ? "bg-olive/15 text-olive-deep" : "bg-[#b3261e]/10 text-[#8e1d17]"
      )}
    >
      <Icon className="h-3 w-3" aria-hidden="true" />
      {veg ? "Vegetarian" : "Non-Vegetarian"}
    </span>
  );
}

export function DemoNotice({
  children,
  className,
  tone = "light",
}: {
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <p
      className={cn(
        "flex items-start gap-3 rounded-xl border px-4 py-3 text-sm leading-relaxed",
        tone === "dark"
          ? "border-saffron/40 bg-saffron/10 text-beige"
          : "border-saffron/50 bg-saffron/10 text-brown",
        className
      )}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-saffron-deep" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
  image,
  imageAlt,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  image: string;
  imageAlt: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-espresso text-cream">
      <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="-z-20 object-cover opacity-60" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-espresso/80 via-espresso/55 to-espresso" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-16 sm:px-8 sm:pt-28 sm:pb-24">
        <p className="eyebrow animate-fade-up mb-5 flex items-center gap-3 text-saffron">
          <span className="h-px w-8 bg-saffron" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="animate-fade-up max-w-4xl text-[2.6rem] leading-[1.04] font-medium [animation-delay:120ms] sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        {text && (
          <p className="animate-fade-up mt-6 max-w-2xl text-base leading-relaxed text-beige/90 [animation-delay:240ms] sm:text-lg">
            {text}
          </p>
        )}
        {children && <div className="animate-fade-up mt-8 [animation-delay:360ms]">{children}</div>}
      </div>
    </section>
  );
}
