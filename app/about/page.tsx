import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";
import AboutSplit from "@/components/AboutSplit";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet The Backpacker: a travel crew planning friendly group trips, treks and backpacking journeys across India.",
};

const stats = [
  { v: site.stats.travellers, l: "Happy travellers" },
  { v: site.stats.trips, l: "Trips completed" },
  { v: `${site.stats.rating} / 5`, l: "Average rating" },
  { v: site.stats.support, l: "WhatsApp support" },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy-800 py-16 text-center sm:py-24">
        <div className="container-x">
          <p className="font-script text-3xl text-gold-400">Our story</p>
          <h1 className="mx-auto max-w-3xl text-4xl font-extrabold !text-white sm:text-6xl">
            Travel is better with the right people
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-white/80">
            The Backpacker started with a simple idea: make mountain and desert
            trips easy to join, fair to pay for and fun to remember.
          </p>
          <dl className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.l} className="rounded-3xl bg-white/5 p-6">
                <dd className="font-display text-3xl font-bold text-gold-400">{s.v}</dd>
                <dt className="mt-1 text-sm text-white/70">{s.l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <AboutSplit />
      <WhyChooseUs />
      <Testimonials />
      <section className="py-16 text-center">
        <div className="container-x">
          <h2 className="text-3xl font-bold">Ready to pick your trip?</h2>
          <Link href="/trips" className="btn-gold mt-6">Browse all trips</Link>
        </div>
      </section>
    </>
  );
}
