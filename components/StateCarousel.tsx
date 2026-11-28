"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { states } from "@/data/states";
import { tripsByState } from "@/lib/trips";
import SafeImage from "./SafeImage";
import SectionHeading from "./SectionHeading";
import TripCard from "./TripCard";

export default function StateCarousel() {
  const [active, setActive] = useState(1);
  const [x, setX] = useState(0);
  const [ready, setReady] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const touchStart = useRef<number | null>(null);
  const wheelDistance = useRef(0);

  const go = useCallback(
    (dir: 1 | -1) =>
      setActive((a) => Math.min(states.length - 1, Math.max(0, a + dir))),
    []
  );

  const recenter = useCallback(() => {
    const w = wrap.current;
    const c = cards.current[active];
    if (!w || !c) return;
    setX(w.clientWidth / 2 - (c.offsetLeft + c.offsetWidth / 2));
    setReady(true);
  }, [active]);

  useEffect(() => {
    recenter();
    window.addEventListener("resize", recenter);
    return () => window.removeEventListener("resize", recenter);
  }, [recenter]);

  const current = states[active];
  const currentTrips = tripsByState(current.slug);

  return (
    <section className="bg-mist py-16 sm:py-20" aria-labelledby="states-title">
      <div className="container-x">
        <div id="states-title">
          <SectionHeading script="Top destinations" title="Explore Tours by State" />
        </div>
      </div>

      <div
        ref={wrap}
        className="relative mt-10 overflow-hidden py-8"
        onWheel={(e) => {
          const delta = Math.abs(e.deltaX) > 0 ? e.deltaX : e.shiftKey ? e.deltaY : 0;
          if (delta === 0) return;

          e.preventDefault();
          wheelDistance.current += delta;
          if (Math.abs(wheelDistance.current) < 50) return;

          go(wheelDistance.current > 0 ? 1 : -1);
          wheelDistance.current = 0;
        }}
        onTouchStart={(e) => (touchStart.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchStart.current === null) return;
          const dx = e.changedTouches[0].clientX - touchStart.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touchStart.current = null;
        }}
      >
        <motion.div
          className="relative flex w-max items-center gap-4"
          initial={false}
          animate={{ x }}
          transition={{ type: "spring", stiffness: 140, damping: 22 }}
          style={{ opacity: ready ? 1 : 0 }}
        >
          {states.map((s, i) => {
            const isActive = i === active;
            const count = tripsByState(s.slug).length;
            return (
              <motion.div
                key={s.slug}
                ref={(el) => {
                  cards.current[i] = el;
                }}
                animate={{ scale: isActive ? 1.08 : 0.86 }}
                transition={{ type: "spring", stiffness: 160, damping: 20 }}
                className={`relative h-[400px] w-[240px] shrink-0 overflow-hidden rounded-3xl shadow-lift transition-[filter,opacity] duration-300 sm:h-[460px] sm:w-[290px] ${
                  isActive ? "" : "cursor-pointer opacity-70 blur-[3px]"
                }`}
                onClick={isActive ? undefined : () => setActive(i)}
                onKeyDown={(e) => {
                  if (!isActive && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    setActive(i);
                  }
                }}
                role={isActive ? undefined : "button"}
                tabIndex={isActive ? -1 : 0}
                aria-label={isActive ? undefined : `Show ${s.name}`}
              >
                <SafeImage src={s.image} alt={s.name} sizes="290px" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/85 via-navy-900/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <h3 className="text-2xl font-bold !text-white">{s.name}</h3>
                  <p className="text-sm text-white/80">
                    {count} {count === 1 ? "package" : "packages"}
                  </p>
                  {isActive && (
                    <Link
                      href={`/destinations/${s.slug}`}
                      className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/80 px-5 text-sm font-semibold transition hover:bg-white hover:text-navy-800"
                    >
                      View All <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <div className="mt-2 flex items-center justify-center gap-4">
        <button type="button" onClick={() => go(-1)} disabled={active === 0} aria-label="Previous state" className="flex h-12 w-12 items-center justify-center rounded-full border border-navy-800/20 bg-white transition hover:bg-navy-800 hover:text-white disabled:opacity-35">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex gap-2" aria-hidden>
          {states.map((s, i) => (
            <span key={s.slug} className={`h-2 rounded-full transition-all ${i === active ? "w-6 bg-gold-500" : "w-2 bg-navy-800/25"}`} />
          ))}
        </div>
        <button type="button" onClick={() => go(1)} disabled={active === states.length - 1} aria-label="Next state" className="flex h-12 w-12 items-center justify-center rounded-full border border-navy-800/20 bg-white transition hover:bg-navy-800 hover:text-white disabled:opacity-35">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="container-x mt-12" aria-live="polite">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 className="text-2xl font-bold sm:text-3xl">{current.sectionTitle}</h3>
            <p className="mt-1 text-navy-800/70">{current.tagline}</p>
          </div>
          <Link href={`/destinations/${current.slug}`} className="btn-outline">
            View all {currentTrips.length} <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {currentTrips.slice(0, 3).map((t) => (
            <TripCard key={t.slug} trip={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
