import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { states } from "@/data/states";
import { getState, tripsByState } from "@/lib/trips";
import SafeImage from "@/components/SafeImage";
import TripCard from "@/components/TripCard";
import EnquirySection from "@/components/EnquirySection";

export function generateStaticParams() {
  return states.map((s) => ({ state: s.slug }));
}

export function generateMetadata({ params }: { params: { state: string } }): Metadata {
  const state = getState(params.state);
  if (!state) return { title: "Destination not found" };
  return {
    title: state.sectionTitle,
    description: `${state.description} Browse ${state.name} trip packages from The Backpacker.`,
    openGraph: { images: [state.image] },
  };
}

export default function DestinationPage({ params }: { params: { state: string } }) {
  const state = getState(params.state);
  if (!state) notFound();
  const list = tripsByState(state.slug);

  return (
    <>
      <section className="relative flex min-h-[340px] items-end overflow-hidden bg-navy-900">
        <SafeImage src={state.image} alt={state.name} priority />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/50 to-navy-900/10" />
        <div className="container-x relative z-10 pb-10 pt-24">
          <p className="font-script text-3xl text-gold-400">{state.tagline}</p>
          <h1 className="text-4xl font-extrabold !text-white sm:text-6xl">{state.sectionTitle}</h1>
          <p className="mt-3 max-w-2xl text-white/85">{state.description}</p>
        </div>
      </section>

      <section className="py-14">
        <div className="container-x">
          <div className="mb-8 flex flex-wrap gap-2" aria-label="Other destinations">
            {states.map((s) => (
              <Link
                key={s.slug}
                href={`/destinations/${s.slug}`}
                aria-current={s.slug === state.slug ? "page" : undefined}
                className={`min-h-[44px] rounded-full px-4 py-2.5 text-sm font-semibold ${
                  s.slug === state.slug ? "bg-navy-800 text-white" : "bg-mist hover:bg-ocean-100"
                }`}
              >
                {s.name}
              </Link>
            ))}
          </div>
          <p className="mb-6 text-sm text-navy-800/70">
            {list.length} {list.length === 1 ? "package" : "packages"} available
          </p>
          {list.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((t) => (
                <TripCard key={t.slug} trip={t} />
              ))}
            </div>
          ) : (
            <p>No packages yet. Message us on WhatsApp and we will plan one for you.</p>
          )}
        </div>
      </section>
      <EnquirySection id="enquiry" />
    </>
  );
}
