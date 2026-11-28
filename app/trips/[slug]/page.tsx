import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BedDouble, Bus, CalendarDays, Check, Clock, Info, MapPin, MessageCircle,
  Utensils, Backpack, X, Tag,
} from "lucide-react";
import { trips } from "@/data/trips";
import { site } from "@/data/site";
import { formatPrice, getTrip, priceLabel, stateName } from "@/lib/trips";
import { tripEnquiryLink } from "@/lib/whatsapp";
import SafeImage from "@/components/SafeImage";
import EnquiryForm from "@/components/EnquiryForm";
import TripCard from "@/components/TripCard";
import ItineraryAccordion from "@/components/ItineraryAccordion";

export function generateStaticParams() {
  return trips.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const trip = getTrip(params.slug);
  if (!trip) return { title: "Trip not found" };
  const title = `${trip.title} – ${trip.durationLabel}${trip.price !== null ? ` from ${formatPrice(trip.price)}` : ""}`;
  const description = `${trip.summary} ${stateName(trip.state)} trip package by ${site.name}: day-wise itinerary, inclusions and enquiry.`;
  const url = `/trips/${trip.slug}`;
  return {
    title,
    description,
    keywords: [trip.title, trip.destination, `${stateName(trip.state)} tour packages`, "group trip from Delhi", "backpacking trip"],
    alternates: { canonical: url },
    openGraph: { type: "website", url, title, description, images: [{ url: trip.image, alt: trip.title }] },
    twitter: { card: "summary_large_image", title, description, images: [trip.image] },
  };
}

function Section({ id, title, icon: Icon, children }: { id: string; title: string; icon?: typeof Info; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-44">
      <h2 className="flex items-center gap-3 text-2xl font-bold sm:text-3xl">
        {Icon && <Icon className="h-6 w-6 text-forest-600" aria-hidden />} {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

const TickList = ({ items, bad = false }: { items: string[]; bad?: boolean }) => (
  <ul className="space-y-2 text-sm">
    {items.map((x) => (
      <li key={x} className="flex gap-2">
        {bad ? <X className="mt-0.5 h-4 w-4 shrink-0 text-red-500" aria-hidden /> : <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" aria-hidden />}
        <span>{x}</span>
      </li>
    ))}
  </ul>
);

const DotList = ({ items }: { items: string[] }) => (
  <ul className="space-y-2 text-navy-800/80">
    {items.map((x) => (
      <li key={x} className="flex gap-3">
        <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
        <span>{x}</span>
      </li>
    ))}
  </ul>
);

export default function TripPage({ params }: { params: { slug: string } }) {
  const trip = getTrip(params.slug);
  if (!trip) notFound();

  const related = trips.filter((t) => t.state === trip.state && t.slug !== trip.slug).slice(0, 3);
  const facts = [
    { icon: Clock, label: "Duration", value: trip.durationLabel },
    { icon: Tag, label: trip.price === null ? "Package price" : "Starting from", value: priceLabel(trip) },
    ...(trip.departure ? [{ icon: CalendarDays, label: "Departure / pickup", value: trip.departure }] : []),
    { icon: MapPin, label: "Region", value: stateName(trip.state) },
  ];
  const hasStay = trip.accommodation?.length || trip.transportation?.length || trip.meals?.length;
  const hasInfo = trip.importantInfo?.length || trip.cancellationPolicy?.length || trip.batches?.length;

  const nav = [
    { id: "overview", label: "Overview", show: true },
    { id: "pricing", label: "Pricing", show: !!trip.pricing?.length },
    { id: "highlights", label: "Highlights", show: trip.highlights.length > 0 },
    { id: "itinerary", label: "Itinerary", show: trip.itinerary.length > 0 },
    { id: "stay", label: "Stay & travel", show: !!hasStay },
    { id: "inclusions", label: "Inclusions", show: trip.inclusions.length + trip.exclusions.length > 0 },
    { id: "carry", label: "Things to carry", show: !!trip.thingsToCarry?.length },
    { id: "info", label: "Important info", show: !!hasInfo },
  ].filter((n) => n.show);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: trip.title,
    description: trip.summary,
    image: `${site.url}${trip.image}`,
    url: `${site.url}/trips/${trip.slug}`,
    touristType: "Group travellers",
    provider: { "@type": "TravelAgency", name: site.name, url: site.url, telephone: site.phone },
    itinerary: trip.itinerary.map((d, i) => ({ "@type": "ListItem", position: i + 1, name: `${d.day}: ${d.title}` })),
    ...(trip.price !== null
      ? { offers: { "@type": "Offer", price: trip.price, priceCurrency: "INR", availability: "https://schema.org/InStock", url: `${site.url}/trips/${trip.slug}` } }
      : {}),
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Trips", item: `${site.url}/trips` },
      { "@type": "ListItem", position: 2, name: stateName(trip.state), item: `${site.url}/destinations/${trip.state}` },
      { "@type": "ListItem", position: 3, name: trip.title, item: `${site.url}/trips/${trip.slug}` },
    ],
  };

  const EnquiryButtons = ({ className = "" }: { className?: string }) => (
    <div className={className}>
      <a href={tripEnquiryLink(trip)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full">
        <MessageCircle className="h-5 w-5" aria-hidden /> Enquire on WhatsApp
      </a>
      <a href="#trip-enquiry" className="btn-outline mt-3 w-full">Send an enquiry</a>
    </div>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <section className="relative flex min-h-[420px] items-end overflow-hidden bg-navy-900 sm:min-h-[500px]">
        <SafeImage src={trip.image} alt={`${trip.title} – ${trip.destination}`} priority />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/55 to-navy-900/10" />
        <div className="container-x relative z-10 pb-10 pt-28">
          <nav aria-label="Breadcrumb" className="text-sm text-white/75">
            <Link href="/trips" className="hover:text-gold-400">Trips</Link>
            <span aria-hidden> / </span>
            <Link href={`/destinations/${trip.state}`} className="hover:text-gold-400">{stateName(trip.state)}</Link>
          </nav>
          <h1 className="mt-2 max-w-3xl text-3xl font-extrabold !text-white sm:text-5xl">{trip.title}</h1>
          <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-white/90">
            <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" aria-hidden /> {trip.destination}</span>
            <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" aria-hidden /> {trip.durationLabel}</span>
            <span className="rounded-full bg-gold-400 px-3 py-1 text-sm font-bold text-navy-900">
              {trip.price === null ? "Price on request" : `From ${formatPrice(trip.price)}`}
            </span>
          </p>
        </div>
      </section>

      <div className="sticky top-[72px] z-30 border-b md:top-[108px] border-navy-800/10 bg-white/90 backdrop-blur">
        <div className="container-x">
          <nav aria-label="Trip sections" className="flex gap-1 overflow-x-auto py-1 [scrollbar-width:none]">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="flex min-h-[44px] shrink-0 items-center rounded-full px-4 text-sm font-semibold text-navy-800/80 hover:bg-ocean-100">
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="container-x grid gap-10 py-12 lg:grid-cols-3">
        <div className="min-w-0 space-y-14 lg:col-span-2">
          <Section id="overview" title="Trip overview">
            <p className="text-lg leading-relaxed text-navy-800/85">{trip.summary}</p>
            {trip.overview?.map((p) => (
              <p key={p} className="mt-3 leading-relaxed text-navy-800/75">{p}</p>
            ))}
            <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="rounded-2xl bg-mist p-4">
                  <Icon className="h-5 w-5 text-forest-600" aria-hidden />
                  <dt className="mt-2 text-xs text-navy-800/60">{label}</dt>
                  <dd className="text-sm font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
            <EnquiryButtons className="mt-6 lg:hidden" />
          </Section>

          {trip.gallery.length > 0 && (
            <div className="grid grid-cols-3 gap-3">
              {trip.gallery.map((g, i) => (
                <div key={g} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <SafeImage src={g} alt={`${trip.title} photo ${i + 1}`} sizes="(min-width: 1024px) 22vw, 33vw" />
                </div>
              ))}
            </div>
          )}

          {trip.pricing && trip.pricing.length > 0 && (
            <Section id="pricing" title="Package pricing" icon={Tag}>
              <div className="grid gap-4 sm:grid-cols-2">
                {trip.pricing.map((g) => (
                  <div key={g.title} className="rounded-3xl border border-navy-800/10 bg-white p-5 shadow-card">
                    <h3 className="font-bold">{g.title}</h3>
                    <dl className="mt-3 divide-y divide-navy-800/10 text-sm">
                      {g.options.map((o) => (
                        <div key={o.label} className="flex items-center justify-between gap-4 py-2">
                          <dt className="text-navy-800/75">{o.label}</dt>
                          <dd className="font-display text-lg font-bold">{typeof o.price === "number" ? formatPrice(o.price) : o.price}</dd>
                        </div>
                      ))}
                    </dl>
                    {g.note && <p className="mt-3 text-xs text-navy-800/60">{g.note}</p>}
                  </div>
                ))}
              </div>
              {trip.priceNote && <p className="mt-3 text-sm text-navy-800/70">Note: {trip.priceNote}.</p>}
            </Section>
          )}

          {trip.highlights.length > 0 && (
            <Section id="highlights" title="Trip highlights">
              <ul className="grid gap-3 sm:grid-cols-2">
                {trip.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 rounded-2xl bg-mist p-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-forest-600" aria-hidden /> <span>{h}</span>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {trip.itinerary.length > 0 && (
            <Section id="itinerary" title="Day-by-day itinerary">
              <ItineraryAccordion days={trip.itinerary} />
            </Section>
          )}

          {hasStay && (
            <Section id="stay" title="Accommodation, transport & meals">
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { title: "Accommodation", icon: BedDouble, items: trip.accommodation },
                  { title: "Transportation", icon: Bus, items: trip.transportation },
                  { title: "Meals", icon: Utensils, items: trip.meals },
                ]
                  .filter((b) => b.items?.length)
                  .map(({ title, icon: Icon, items }) => (
                    <div key={title} className="rounded-3xl bg-mist p-5 sm:col-span-1">
                      <Icon className="h-6 w-6 text-forest-600" aria-hidden />
                      <h3 className="mt-2 font-bold">{title}</h3>
                      <ul className="mt-2 space-y-2 text-sm text-navy-800/80">
                        {items!.map((x) => <li key={x}>{x}</li>)}
                      </ul>
                    </div>
                  ))}
              </div>
            </Section>
          )}

          {trip.inclusions.length + trip.exclusions.length > 0 && (
            <Section id="inclusions" title="Inclusions & exclusions">
              <div className="grid gap-6 sm:grid-cols-2">
                {trip.inclusions.length > 0 && (
                  <div className="rounded-3xl bg-forest-100 p-6">
                    <h3 className="text-xl font-bold">Included</h3>
                    <div className="mt-3"><TickList items={trip.inclusions} /></div>
                  </div>
                )}
                {trip.exclusions.length > 0 && (
                  <div className="rounded-3xl bg-mist p-6">
                    <h3 className="text-xl font-bold">Not included</h3>
                    <div className="mt-3"><TickList items={trip.exclusions} bad /></div>
                  </div>
                )}
              </div>
            </Section>
          )}

          {trip.thingsToCarry && trip.thingsToCarry.length > 0 && (
            <Section id="carry" title="Things to carry" icon={Backpack}>
              <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                {trip.thingsToCarry.map((x) => (
                  <li key={x} className="flex gap-3 text-navy-800/80">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" aria-hidden /> <span>{x}</span>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {hasInfo && (
            <Section id="info" title="Important information" icon={Info}>
              <div className="space-y-6">
                {trip.batches && trip.batches.length > 0 && (
                  <div>
                    <h3 className="mb-3 font-bold">Batch dates</h3>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {trip.batches.map((b) => (
                        <details key={b.label} className="group rounded-2xl border border-navy-800/15 bg-white p-4">
                          <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between font-semibold">
                            {b.label} <span className="text-xs font-normal text-navy-800/60">{b.dates.length} departures</span>
                          </summary>
                          <ul className="mt-2 space-y-1 text-sm text-navy-800/80">
                            {b.dates.map((d) => <li key={d}>{d}</li>)}
                          </ul>
                        </details>
                      ))}
                    </div>
                  </div>
                )}
                {trip.importantInfo && trip.importantInfo.length > 0 && <DotList items={trip.importantInfo} />}
                {trip.cancellationPolicy && trip.cancellationPolicy.length > 0 && (
                  <div className="rounded-3xl border border-gold-500/40 bg-gold-400/10 p-5">
                    <h3 className="font-bold">Cancellation policy</h3>
                    <div className="mt-2"><DotList items={trip.cancellationPolicy} /></div>
                  </div>
                )}
              </div>
            </Section>
          )}
        </div>

        <aside className="hidden lg:col-span-1 lg:block">
          <div className="sticky top-44 space-y-6">
            <div className="rounded-3xl bg-white p-6 shadow-lift">
              <p className="text-sm text-navy-800/60">{trip.price === null ? "Package price" : "Starting from"}</p>
              <p className="font-display text-4xl font-extrabold">{priceLabel(trip)}</p>
              <p className="text-xs text-navy-800/60">
                {trip.price === null ? "Message us for the latest price and dates" : `per person${trip.priceNote ? ` · ${trip.priceNote}` : ""}`}
              </p>
              <p className="mt-3 flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4 text-forest-600" aria-hidden /> {trip.durationLabel}</p>
              <EnquiryButtons className="mt-5" />
            </div>
          </div>
        </aside>
      </div>

      <section id="trip-enquiry" className="scroll-mt-20 bg-mist py-14">
        <div className="container-x max-w-3xl">
          <h2 className="text-2xl font-bold sm:text-3xl">Book / enquire about this trip</h2>
          <p className="mb-6 mt-2 text-navy-800/70">Fill in your details and we will continue the chat on WhatsApp.</p>
          <div className="rounded-3xl bg-white p-6 shadow-card sm:p-8">
            <EnquiryForm defaultTrip={trip.title} />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-14">
          <div className="container-x">
            <h2 className="text-2xl font-bold sm:text-3xl">More in {stateName(trip.state)}</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((t) => <TripCard key={t.slug} trip={t} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
