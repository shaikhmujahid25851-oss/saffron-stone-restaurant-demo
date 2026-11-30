import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={cn("h-10 w-10 shrink-0", className)}
    >
      {/* Stone arch */}
      <path
        d="M9 43V21C9 11.6 15.7 5 24 5s15 6.6 15 16v22"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M5 43h38" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      {/* Saffron threads */}
      <path d="M24 38c-4-5-6-10-5-17" stroke="#D69A35" strokeWidth="2" strokeLinecap="round" />
      <path d="M24 38c0-7 0-12 0-20" stroke="#D69A35" strokeWidth="2" strokeLinecap="round" />
      <path d="M24 38c4-5 6-10 5-17" stroke="#D69A35" strokeWidth="2" strokeLinecap="round" />
      <circle cx="24" cy="15" r="1.8" fill="#D69A35" />
    </svg>
  );
}

export function Logo({
  variant = "dark",
  className,
  onClick,
}: {
  variant?: "dark" | "light";
  className?: string;
  onClick?: () => void;
}) {
  const light = variant === "light";
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="SAFFRON & STONE — home"
      className={cn("group inline-flex items-center gap-3", light ? "text-cream" : "text-espresso", className)}
    >
      <LogoMark className="transition-transform duration-500 group-hover:-translate-y-0.5" />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.35rem] font-semibold tracking-[0.12em] sm:text-[1.55rem]">
          SAFFRON <span className="text-saffron">&amp;</span> STONE
        </span>
        <span
          className={cn(
            "mt-1 text-[0.58rem] uppercase tracking-[0.34em]",
            light ? "text-beige/80" : "text-brown/70"
          )}
        >
          Modern Indian Dining
        </span>
      </span>
    </Link>
  );
}
