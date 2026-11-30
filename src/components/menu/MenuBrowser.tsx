"use client";

import { useMemo, useState } from "react";
import { Search, X, SearchX } from "lucide-react";
import { FILTERS, MENU_ITEMS, type FilterKey, type MenuItem } from "@/data/menu";
import { MenuCard } from "./MenuCard";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type SortKey = "featured" | "price-asc" | "price-desc" | "name" | "popular";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "popular", label: "Popular first" },
  { key: "price-asc", label: "Price: low to high" },
  { key: "price-desc", label: "Price: high to low" },
  { key: "name", label: "Name: A to Z" },
];

function matchesFilter(item: MenuItem, filter: FilterKey) {
  switch (filter) {
    case "all":
      return true;
    case "vegetarian":
      return item.diet === "veg";
    case "non-vegetarian":
      return item.diet === "non-veg";
    default:
      return item.category === filter;
  }
}

export function MenuBrowser() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("featured");

  const counts = useMemo(() => {
    const map = {} as Record<FilterKey, number>;
    FILTERS.forEach((f) => {
      map[f.key] = MENU_ITEMS.filter((i) => matchesFilter(i, f.key)).length;
    });
    return map;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = MENU_ITEMS.filter((item) => {
      if (!matchesFilter(item, filter)) return false;
      if (!q) return true;
      const hay = `${item.name} ${item.short} ${item.long} ${item.category} ${item.diet === "veg" ? "vegetarian veg" : "non-vegetarian non veg meat"}`.toLowerCase();
      return q.split(/\s+/).every((word) => hay.includes(word));
    });
    const sorted = [...list];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "name":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "popular":
        sorted.sort((a, b) => Number(!!b.popular) - Number(!!a.popular));
        break;
    }
    return sorted;
  }, [filter, query, sort]);

  const reset = () => {
    setFilter("all");
    setQuery("");
    setSort("featured");
  };

  return (
    <div>
      <div className="rounded-2xl border border-espresso/10 bg-white p-4 shadow-card sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end">
          <div className="flex-1">
            <label htmlFor="menu-search" className="mb-2 block text-xs font-medium tracking-[0.16em] text-brown uppercase">
              Search the menu
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-brown/60" aria-hidden="true" />
              <input
                id="menu-search"
                type="search"
                inputMode="search"
                autoComplete="off"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Try “paneer”, “biryani” or “mango”"
                className="h-12 w-full rounded-full border border-espresso/20 bg-cream/60 pr-12 pl-11 text-base text-espresso placeholder:text-brown/50 focus:border-saffron focus:bg-white focus:outline-none focus:ring-2 focus:ring-saffron/40 [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-1.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-brown hover:bg-beige"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
          <div className="md:w-60">
            <label htmlFor="menu-sort" className="mb-2 block text-xs font-medium tracking-[0.16em] text-brown uppercase">
              Sort by
            </label>
            <select
              id="menu-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="h-12 w-full rounded-full border border-espresso/20 bg-cream/60 px-5 text-base text-espresso focus:border-saffron focus:bg-white focus:outline-none focus:ring-2 focus:ring-saffron/40"
            >
              {SORTS.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="relative mt-5">
          <div role="group" aria-label="Filter menu by category" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            {FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f.key)}
                  className={cn(
                    "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-[0.78rem] font-medium tracking-[0.08em] whitespace-nowrap uppercase transition-all",
                    active
                      ? "border-espresso bg-espresso text-cream"
                      : "border-espresso/25 bg-transparent text-espresso hover:border-espresso"
                  )}
                >
                  {f.label}
                  <span className={cn("rounded-full px-1.5 text-[0.68rem]", active ? "bg-saffron text-espresso" : "bg-beige text-brown")}>
                    {counts[f.key]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="text-sm text-brown/80">
          Showing <strong className="text-espresso">{results.length}</strong> of {MENU_ITEMS.length} dishes
          {query.trim() && (
            <>
              {" "}
              for “<span className="break-all">{query.trim()}</span>”
            </>
          )}
        </p>
        <p className="flex items-center gap-4 text-xs text-brown/80">
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-[2px] border-2 border-[#2e7d32] p-[1.5px]"><span className="block h-full w-full rounded-full bg-[#2e7d32]" /></span> Veg
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-[2px] border-2 border-[#b3261e] p-[1.5px]"><span className="block h-full w-full rounded-full bg-[#b3261e]" /></span> Non-veg
          </span>
        </p>
      </div>

      {results.length > 0 ? (
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((item) => (
            <li key={item.slug}>
              <MenuCard item={item} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 flex flex-col items-center rounded-2xl border border-dashed border-espresso/25 bg-white/60 px-6 py-16 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-beige text-brown">
            <SearchX className="h-7 w-7" aria-hidden="true" />
          </span>
          <h2 className="mt-5 text-3xl font-medium">No dishes found</h2>
          <p className="mt-2 max-w-md text-brown/80">
            We couldn&apos;t find anything matching your search and filters. Try a different keyword or clear the filters.
          </p>
          <Button onClick={reset} className="mt-6" variant="dark">
            Reset search &amp; filters
          </Button>
        </div>
      )}
    </div>
  );
}
