import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { popularTrips } from "@/lib/trips";
import SectionHeading from "./SectionHeading";
import TripCard from "./TripCard";

export default function PopularTrips() {
  const list = popularTrips().slice(0, 6);
  return (
    <section id="popular" className="bg-white py-16 sm:py-20" aria-labelledby="popular-title">
      <div className="container-x">
        <div id="popular-title">
          <SectionHeading script="Most loved" title="Popular Trip Packages" />
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((t) => (
            <TripCard key={t.slug} trip={t} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/trips" className="btn-navy">
            Browse all trips <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
