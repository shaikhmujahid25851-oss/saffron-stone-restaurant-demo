"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { NAV, SITE, type NavItem } from "@/lib/site";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function itemActive(pathname: string, item: NavItem) {
  return isActive(pathname, item.href) || !!item.children?.some((c) => isActive(pathname, c.href));
}

function DesktopDropdown({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLLIElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const active = itemActive(pathname, item);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
    };
  }, [open]);

  return (
    <li
      ref={wrapRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          btnRef.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!wrapRef.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <div className="flex items-center">
        <Link
          href={item.href}
          aria-current={isActive(pathname, item.href) ? "page" : undefined}
          className={cn(
            "relative rounded-sm py-2 pl-3 text-[0.8rem] font-medium tracking-[0.12em] uppercase transition-colors hover:text-saffron-deep",
            active ? "text-saffron-deep" : "text-espresso"
          )}
        >
          {item.label}
        </Link>
        <button
          ref={btnRef}
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={`${item.label} submenu`}
          onClick={() => setOpen((o) => !o)}
          className="flex h-9 w-7 items-center justify-center text-espresso hover:text-saffron-deep"
        >
          <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} aria-hidden="true" />
        </button>
      </div>
      <div
        id={menuId}
        className={cn(
          "absolute left-0 top-full z-50 w-72 pt-3 transition-all duration-200",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        )}
      >
        <ul className="rounded-2xl border border-espresso/10 bg-cream p-2 shadow-soft">
          {item.children!.map((c) => (
            <li key={c.href}>
              <Link
                href={c.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(pathname, c.href) ? "page" : undefined}
                className={cn(
                  "block rounded-xl px-4 py-3 transition-colors hover:bg-beige/70",
                  isActive(pathname, c.href) && "bg-beige/60"
                )}
              >
                <span className="block text-[0.82rem] font-medium tracking-[0.1em] text-espresso uppercase">{c.label}</span>
                {c.description && <span className="mt-0.5 block text-sm text-brown/70">{c.description}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        openRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1280) setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen]);

  return (
    <>
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-cream/95 backdrop-blur-md transition-shadow duration-300",
        scrolled ? "border-espresso/10 shadow-[0_8px_30px_-18px_rgba(36,24,18,0.5)]" : "border-transparent"
      )}
    >
      <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-3 px-4 sm:h-20 sm:px-8">
        <Logo className="[&_span.font-serif]:text-[1.02rem] min-[380px]:[&_span.font-serif]:text-[1.2rem] sm:[&_span.font-serif]:text-[1.55rem] [&_svg]:h-9 [&_svg]:w-9 sm:[&_svg]:h-10 sm:[&_svg]:w-10" />

        <nav aria-label="Main navigation" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) =>
              item.children ? (
                <DesktopDropdown key={item.label} item={item} pathname={pathname} />
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className={cn(
                      "relative block rounded-sm px-3 py-2 text-[0.8rem] font-medium tracking-[0.12em] uppercase transition-colors hover:text-saffron-deep",
                      isActive(pathname, item.href) ? "text-saffron-deep" : "text-espresso"
                    )}
                  >
                    {item.label}
                    {isActive(pathname, item.href) && (
                      <span className="absolute inset-x-3 -bottom-0.5 h-px bg-saffron" aria-hidden="true" />
                    )}
                  </Link>
                </li>
              )
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button href="/reservations" size="sm" className="hidden xl:inline-flex">
            Reserve a Table
          </Button>
          <a
            href={SITE.phoneHref}
            aria-label={`Call SAFFRON & STONE on ${SITE.phoneDisplay}`}
            className="hidden h-11 w-11 items-center justify-center rounded-full border border-espresso/25 text-espresso transition-colors hover:bg-espresso hover:text-saffron min-[400px]:flex xl:hidden"
          >
            <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
          </a>
          <button
            ref={openRef}
            type="button"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen(true)}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-espresso text-cream transition-colors hover:bg-brown xl:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className={cn(
          "fixed inset-0 z-[70] overflow-y-auto bg-espresso text-cream transition-all duration-300 xl:hidden",
          mobileOpen ? "visible opacity-100" : "invisible opacity-0"
        )}
      >
        <div className="mx-auto flex min-h-full max-w-xl flex-col px-5 pt-3 pb-8">
          <div className="flex h-14 items-center justify-between">
            <Logo variant="light" onClick={close} className="[&_span.font-serif]:text-[1.05rem] [&_svg]:h-9 [&_svg]:w-9" />
            <button
              ref={closeRef}
              type="button"
              aria-label="Close menu"
              onClick={close}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 text-cream hover:bg-cream hover:text-espresso"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="mt-6 flex-1">
            <ul className="divide-y divide-cream/10">
              {NAV.map((item) => (
                <li key={item.label} className="py-1">
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className={cn(
                      "flex min-h-12 items-center font-serif text-3xl",
                      isActive(pathname, item.href) ? "text-saffron" : "text-cream"
                    )}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="mb-2 ml-1 space-y-0.5 border-l border-saffron/40 pl-4">
                      {item.children
                        .filter((c) => c.href !== item.href)
                        .map((c) => (
                          <li key={c.href}>
                            <Link
                              href={c.href}
                              onClick={close}
                              aria-current={isActive(pathname, c.href) ? "page" : undefined}
                              className={cn(
                                "flex min-h-11 items-center text-[0.95rem] tracking-wide",
                                isActive(pathname, c.href) ? "text-saffron" : "text-beige/85"
                              )}
                            >
                              {c.label}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-8 space-y-3">
            <Button href="/reservations" onClick={close} size="lg" className="w-full">
              Reserve a Table
            </Button>
            <a
              href={SITE.phoneHref}
              aria-label={`Call SAFFRON & STONE on ${SITE.phoneDisplay}`}
              className="flex min-h-14 w-full items-center justify-center gap-3 rounded-full border border-saffron/60 px-5 text-lg font-medium text-saffron hover:bg-saffron hover:text-espresso"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
