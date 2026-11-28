import { Quote, Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import SectionHeading from "./SectionHeading";

export default function Testimonials() {
  return (
    <section className="bg-mist py-16 sm:py-20" aria-labelledby="reviews-title">
      <div className="container-x">
        <div id="reviews-title">
          <SectionHeading script="Happy backpackers" title="What Travellers Say" />
        </div>
        <div className="no-scrollbar -mx-4 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex w-[280px] shrink-0 snap-center flex-col rounded-3xl bg-white p-6 shadow-card sm:w-auto">
              <Quote className="h-8 w-8 text-gold-500" aria-hidden />
              <div className="mt-3 flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < t.rating ? "fill-gold-500 text-gold-500" : "text-navy-800/20"}`} aria-hidden />
                ))}
              </div>
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-navy-800/85">{t.quote}</blockquote>
              <figcaption className="mt-5 border-t border-navy-800/10 pt-4">
                <p className="font-semibold">{t.name}</p>
                <p className="text-xs text-navy-800/60">{t.from} · {t.trip}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
