"use client";

import { useState } from "react";
import { ChevronDown, Utensils } from "lucide-react";
import type { ItineraryDay } from "@/data/types";

/** Expandable day-wise itinerary. The first day is open by default. */
export default function ItineraryAccordion({ days }: { days: ItineraryDay[] }) {
  const [open, setOpen] = useState<Set<number>>(new Set([0]));
  const allOpen = open.size === days.length;

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div>
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setOpen(allOpen ? new Set() : new Set(days.map((_, i) => i)))}
          className="min-h-[44px] rounded-full px-4 text-sm font-semibold text-ocean-600 hover:bg-ocean-100"
        >
          {allOpen ? "Collapse all days" : "Expand all days"}
        </button>
      </div>
      <ol className="relative mt-2 space-y-3 before:absolute before:bottom-4 before:left-[19px] before:top-4 before:w-px before:bg-navy-800/15 sm:before:left-[23px]">
        {days.map((d, i) => {
          const isOpen = open.has(i);
          const panelId = `itinerary-day-${i}`;
          return (
            <li key={`${d.day}-${i}`} className="relative pl-12 sm:pl-14">
              <span
                aria-hidden
                className={`absolute left-0 top-3 flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold transition sm:h-12 sm:w-12 sm:text-sm ${
                  isOpen ? "bg-forest-600 text-white" : "bg-forest-100 text-forest-600"
                }`}
              >
                {d.day.replace(/^Day\s*/i, "D")}
              </span>
              <div className={`rounded-2xl border bg-white transition ${isOpen ? "border-forest-500/40 shadow-card" : "border-navy-800/15"}`}>
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 p-4 text-left"
                >
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-wide text-forest-600">{d.day}</span>
                    <span className="block font-semibold leading-snug">{d.title}</span>
                  </span>
                  <ChevronDown className={`h-5 w-5 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} aria-hidden />
                </button>
                <div id={panelId} role="region" hidden={!isOpen} className="px-4 pb-4">
                  <ul className="space-y-2 text-navy-800/80">
                    {d.details.map((line, k) => (
                      <li key={k} className="flex gap-3">
                        <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                  {d.meal && (
                    <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-mist px-3 py-1.5 text-xs font-semibold text-navy-800">
                      <Utensils className="h-3.5 w-3.5 text-forest-600" aria-hidden /> Meals: {d.meal}
                    </p>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
