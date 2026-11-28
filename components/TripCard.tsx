import Link from "next/link";
import { ArrowRight, Clock, MapPin, MessageCircle } from "lucide-react";
import type { Trip } from "@/data/types";
import { formatPrice, stateName } from "@/lib/trips";
import { tripEnquiryLink } from "@/lib/whatsapp";
import SafeImage from "./SafeImage";

export default function TripCard({ trip }: { trip: Trip }) {
  const href = `/trips/${trip.slug}`;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <Link href={href} className="relative block aspect-[4/3] overflow-hidden" aria-label={`View ${trip.title}`}>
        <SafeImage
          src={trip.image}
          alt={`${trip.title} – ${trip.destination}`}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/40 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-navy-800">
          {stateName(trip.state)}
        </span>
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-navy-900/80 px-2.5 py-1 text-xs font-semibold text-white">
          <Clock className="h-3.5 w-3.5 text-gold-400" aria-hidden />
          {trip.durationLabel}
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-xl font-bold leading-snug">
          <Link href={href} className="hover:text-ocean-600">{trip.title}</Link>
        </h3>
        <p className="flex items-start gap-2 text-sm text-navy-800/70">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" aria-hidden />
          {trip.destination}
        </p>
        <p className="line-clamp-3 text-sm text-navy-800/75">{trip.summary}</p>

        <div className="mt-auto pt-3">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-xs text-navy-800/60">{trip.price === null ? "Price" : "Starting from"}</p>
              {trip.price === null ? (
                <p className="font-display text-lg font-bold text-navy-800">On request</p>
              ) : (
                <p className="font-display text-2xl font-bold text-navy-800">{formatPrice(trip.price)}</p>
              )}
            </div>
            <a
              href={tripEnquiryLink(trip)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Enquire about ${trip.title} on WhatsApp`}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1FA855] text-white transition hover:bg-[#188a45]"
            >
              <MessageCircle className="h-5 w-5" aria-hidden />
            </a>
          </div>
          <Link href={href} className="btn-navy mt-4 w-full !min-h-[48px]">
            Learn More <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}
