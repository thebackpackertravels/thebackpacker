"use client";

import Link from "next/link";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { categories } from "@/data/categories";
import SafeImage from "./SafeImage";
import SectionHeading from "./SectionHeading";

const tilts = ["-rotate-3", "rotate-2", "-rotate-1", "rotate-3", "-rotate-2"];

export default function Categories() {
  const track = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 360), behavior: "smooth" });
  };

  return (
    <section className="bg-white py-16 sm:py-20" aria-labelledby="categories-title">
      <div className="container-x">
        <div id="categories-title">
          <SectionHeading script="Wonderful places for you" title="Tour Categories" />
        </div>

        <div className="relative mt-6">
          <div
            ref={track}
            className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 py-10 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-2"
          >
            {categories.map((c, i) => (
              <Link
                key={c.slug}
                href={`/trips?category=${c.slug}`}
                className="group w-[240px] shrink-0 snap-center sm:w-[260px] lg:flex-1"
              >
                <div
                  className={`relative aspect-[4/5] overflow-hidden rounded-[28px] shadow-card transition duration-300 group-hover:rotate-0 group-hover:scale-[1.04] group-hover:shadow-lift ${tilts[i % tilts.length]}`}
                >
                  <SafeImage src={c.image} alt={c.name} sizes="260px" />
                </div>
                <div className="mt-5 text-center">
                  <h3 className="text-xl font-semibold">{c.name}</h3>
                  <p className="mt-1 text-sm text-navy-800/65">{c.blurb}</p>
                  <span className="mt-2 inline-block text-sm font-semibold text-forest-600 group-hover:underline">
                    See more
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-2 flex justify-center gap-3 lg:hidden">
            <button type="button" onClick={() => scroll(-1)} aria-label="Previous categories" className="flex h-12 w-12 items-center justify-center rounded-full border border-navy-800/20 hover:bg-mist">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => scroll(1)} aria-label="Next categories" className="flex h-12 w-12 items-center justify-center rounded-full border border-navy-800/20 hover:bg-mist">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
