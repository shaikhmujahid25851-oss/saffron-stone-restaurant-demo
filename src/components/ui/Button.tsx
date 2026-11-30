import Link from "next/link";
import type { ButtonHTMLAttributes, MouseEventHandler, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "dark" | "outline" | "outline-light" | "ghost";
type Size = "md" | "lg" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[0.08em] uppercase transition-all duration-300 focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-60 min-h-11 text-center";

const variants: Record<Variant, string> = {
  primary:
    "bg-saffron text-espresso shadow-[0_8px_24px_-8px_rgba(214,154,53,0.8)] hover:bg-[#e3ab4b] hover:-translate-y-0.5",
  dark: "bg-espresso text-cream hover:bg-brown hover:-translate-y-0.5",
  outline: "border border-espresso/40 text-espresso hover:border-espresso hover:bg-espresso hover:text-cream",
  "outline-light": "border border-cream/50 text-cream hover:border-cream hover:bg-cream hover:text-espresso",
  ghost: "text-espresso underline-offset-8 hover:underline",
};

const sizes: Record<Size, string> = {
  sm: "px-5 py-2 text-[0.72rem]",
  md: "px-6 py-3 text-[0.78rem]",
  lg: "px-7 py-3.5 text-[0.82rem] sm:px-9 sm:py-4",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

export function Button({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  onClick,
  ...rest
}: CommonProps & { href?: string } & ButtonHTMLAttributes<HTMLButtonElement>) {
  const classes = cn(base, variants[variant], sizes[size], className);
  if (href) {
    const isExternalOrTel = /^(tel:|mailto:|https?:)/.test(href);
    if (isExternalOrTel) {
      return (
        <a href={href} className={classes}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} onClick={onClick as unknown as MouseEventHandler<HTMLAnchorElement>}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={classes} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
