"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import { categories } from "@/data/categories";
import { states } from "@/data/states";
import { trips } from "@/data/trips";
import { formatPrice, maxTripPrice, minTripPrice, tripLength } from "@/lib/trips";
import TripCard from "./TripCard";

type Sort = "popular" | "price-asc" | "price-desc" | "duration";

export default function TripExplorer() {
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [state, setState] = useState(params.get("state") ?? "all");
  const [category, setCategory] = useState(params.get("category") ?? "all");
  const [maxPrice, setMaxPrice] = useState(maxTripPrice);
  const [sort, setSort] = useState<Sort>("popular");

  const paramKey = params.toString();
  useEffect(() => {
    setQ(params.get("q") ?? "");
    setState(params.get("state") ?? "all");
    setCategory(params.get("category") ?? "all");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paramKey]);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = trips.filter((t) => {
      if (state !== "all" && t.state !== state) return false;
      if (category !== "all" && !t.categories.some((c) => c === category)) return false;
      if (t.price !== null && t.price > maxPrice) return false;
      if (!needle) return true;
      return [t.title, t.destination, t.summary, ...t.highlights]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });
    return [...list].sort((a, b) => {
      // trips without a published price always go last when sorting by price
      const pa = a.price ?? Number.POSITIVE_INFINITY;
      const pb = b.price ?? Number.POSITIVE_INFINITY;
      if (sort === "price-asc") return pa === pb ? 0 : pa - pb;
      if (sort === "price-desc") {
        if (a.price === null || b.price === null) return pa === pb ? 0 : pa - pb;
        return b.price - a.price;
      }
      if (sort === "duration") return tripLength(a) - tripLength(b);
      return Number(b.popular) - Number(a.popular) || pa - pb;
    });
  }, [q, state, category, maxPrice, sort]);

  const reset = () => {
    setQ("");
    setState("all");
    setCategory("all");
    setMaxPrice(maxTripPrice);
    setSort("popular");
  };

  const chip = (active: boolean) =>
    `min-h-[44px] rounded-full px-4 text-sm font-semibold transition ${
      active ? "bg-navy-800 text-white" : "bg-white text-navy-800 shadow-sm hover:bg-ocean-100"
    }`;

  return (
    <div>
      <div className="rounded-3xl bg-mist p-5 sm:p-6">
        <div className="relative">
          <label htmlFor="trip-search" className="sr-only">Search destinations or trips</label>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy-800/50" aria-hidden />
          <input id="trip-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search destination, trip or highlight" className="field !pl-12" />
        </div>

        <div className="mt-5">
          <p className="mb-2 text-sm font-semibold">State</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={chip(state === "all")} onClick={() => setState("all")} aria-pressed={state === "all"}>All</button>
            {states.map((s) => (
              <button key={s.slug} type="button" className={chip(state === s.slug)} onClick={() => setState(s.slug)} aria-pressed={state === s.slug}>
                {s.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <p className="mb-2 text-sm font-semibold">Category</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={chip(category === "all")} onClick={() => setCategory("all")} aria-pressed={category === "all"}>All</button>
            {categories.map((c) => (
              <button key={c.slug} type="button" className={chip(category === c.slug)} onClick={() => setCategory(c.slug)} aria-pressed={category === c.slug}>
                {c.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="max-price" className="mb-2 flex justify-between text-sm font-semibold">
              <span>Maximum price</span>
              <span className="text-forest-600">{formatPrice(maxPrice)}</span>
            </label>
            <input id="max-price" type="range" min={minTripPrice} max={maxTripPrice} step={500} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="h-11 w-full accent-forest-600" />
          </div>
          <div>
            <label htmlFor="sort" className="mb-2 flex items-center gap-2 text-sm font-semibold">
              <SlidersHorizontal className="h-4 w-4" aria-hidden /> Sort by
            </label>
            <select id="sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="field">
              <option value="popular">Featured first</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="duration">Shortest first</option>
            </select>
          </div>
        </div>
      </div>

      <p className="mt-8 text-sm text-navy-800/70" aria-live="polite">
        Showing {results.length} {results.length === 1 ? "trip" : "trips"}
        {maxPrice < maxTripPrice ? " · trips with price on request are always shown" : ""}
      </p>

      {results.length > 0 ? (
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((t) => (
            <TripCard key={t.slug} trip={t} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-3xl border border-dashed border-navy-800/25 p-10 text-center">
          <h3 className="text-xl font-bold">No trips match these filters</h3>
          <p className="mt-2 text-navy-800/70">Try a different search or clear the filters.</p>
          <button type="button" onClick={reset} className="btn-navy mt-5">Clear filters</button>
        </div>
      )}
    </div>
  );
}
