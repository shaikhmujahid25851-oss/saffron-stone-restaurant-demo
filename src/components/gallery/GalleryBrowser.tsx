"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY, GALLERY_CATEGORIES } from "@/data/gallery";
import { cn } from "@/lib/utils";

export function GalleryBrowser() {
  const [category, setCategory] = useState<(typeof GALLERY_CATEGORIES)[number]>("All");
  const [active, setActive] = useState<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const images = useMemo(
    () => (category === "All" ? GALLERY : GALLERY.filter((g) => g.category === category)),
    [category]
  );

  const close = useCallback(() => {
    setActive(null);
    triggerRef.current?.focus();
  }, []);
  const next = useCallback(() => setActive((i) => (i === null ? i : (i + 1) % images.length)), [images.length]);
  const prev = useCallback(() => setActive((i) => (i === null ? i : (i - 1 + images.length) % images.length)), [images.length]);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter gallery by category"
        className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
      >
        {GALLERY_CATEGORIES.map((c) => {
          const isActive = c === category;
          const count = c === "All" ? GALLERY.length : GALLERY.filter((g) => g.category === c).length;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={isActive}
              onClick={() => setCategory(c)}
              className={cn(
                "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-5 text-[0.78rem] font-medium tracking-[0.1em] whitespace-nowrap uppercase transition-all",
                isActive ? "border-espresso bg-espresso text-cream" : "border-espresso/25 text-espresso hover:border-espresso"
              )}
            >
              {c}
              <span className={cn("rounded-full px-1.5 text-[0.68rem]", isActive ? "bg-saffron text-espresso" : "bg-beige text-brown")}>{count}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {images.length} images in {category}
      </p>

      <ul className="mt-10 grid auto-rows-[10rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:grid-cols-3 sm:gap-4 lg:auto-rows-[15rem] lg:grid-cols-4">
        {images.map((img, i) => (
          <li key={img.src} className={cn("group relative overflow-hidden rounded-xl bg-beige", img.tall && "row-span-2")}>
            <button
              type="button"
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setActive(i);
              }}
              aria-label={`Open image: ${img.caption}`}
              className="absolute inset-0 block h-full w-full text-left"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                loading={i < 4 ? "eager" : "lazy"}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true" />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="text-xs font-medium tracking-wider text-cream uppercase">{img.caption}</span>
                <Expand className="h-4 w-4 shrink-0 text-saffron" aria-hidden="true" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {active !== null && images[active] && (
        <Lightbox
          key={category}
          images={images}
          index={active}
          onClose={close}
          onNext={next}
          onPrev={prev}
        />
      )}
    </div>
  );
}

function Lightbox({
  images,
  index,
  onClose,
  onNext,
  onPrev,
}: {
  images: typeof GALLERY;
  index: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}) {
  const img = images[index];
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onNext();
      else if (e.key === "ArrowLeft") onPrev();
      else if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>("button");
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, onNext, onPrev]);

  const neighbours = [images[(index + 1) % images.length], images[(index - 1 + images.length) % images.length]];

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Image viewer: ${img.caption}`}
      className="fixed inset-0 z-[90] flex flex-col bg-espresso/97 text-cream backdrop-blur-sm animate-fade-in"
      onTouchStart={(e) => {
        const t = e.touches[0];
        touchStart.current = { x: t.clientX, y: t.clientY };
      }}
      onTouchEnd={(e) => {
        if (!touchStart.current) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - touchStart.current.x;
        const dy = t.clientY - touchStart.current.y;
        touchStart.current = null;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) {
          if (dx < 0) onNext();
          else onPrev();
        }
      }}
    >
      <div className="flex items-center justify-between px-4 py-3 sm:px-6">
        <p className="text-sm tracking-[0.16em] text-beige/80 uppercase" aria-live="polite">
          {index + 1} / {images.length} <span className="mx-2 text-saffron">·</span> {img.category}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 hover:bg-cream hover:text-espresso"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative min-h-0 flex-1" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <Image
          key={img.src}
          src={img.src}
          alt={img.alt}
          fill
          priority
          sizes="100vw"
          className="animate-fade-in object-contain px-2 sm:px-20"
        />
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous image"
          className="absolute top-1/2 left-2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-espresso/70 backdrop-blur hover:bg-saffron hover:text-espresso sm:left-5"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          type="button"
          onClick={onNext}
          aria-label="Next image"
          className="absolute top-1/2 right-2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-espresso/70 backdrop-blur hover:bg-saffron hover:text-espresso sm:right-5"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      <div className="px-4 py-4 text-center sm:py-5">
        <p className="font-serif text-2xl">{img.caption}</p>
        <p className="mt-1 text-xs text-beige/60">Illustrative photography · swipe or use arrow keys to navigate</p>
      </div>

      {/* Preload neighbours */}
      <div className="hidden" aria-hidden="true">
        {neighbours.map((n) => (
          <Image key={n.src} src={n.src} alt="" width={16} height={16} />
        ))}
      </div>
    </div>
  );
}
