import type { Metadata } from "next";
import { Suspense } from "react";
import TripExplorer from "@/components/TripExplorer";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "All Trips",
  description:
    "Search and filter backpacking trips, weekend getaways, treks and group tours across Rajasthan, Himachal, Uttarakhand, Kashmir and more.",
};

export default function TripsPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="container-x">
        <SectionHeading script="Find your next escape" title="All Trips" />
        <div className="mt-10">
          <Suspense fallback={<p className="text-center text-navy-800/60">Loading trips…</p>}>
            <TripExplorer />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
