import { trips } from "@/data/trips";
import { states } from "@/data/states";
import type { StateSlug, Trip } from "@/data/types";

export const formatPrice = (n: number): string =>
  `₹${n.toLocaleString("en-IN")}`;

/** "₹6,499" or "Price on request" when the source itinerary has no price */
export const priceLabel = (t: Trip): string =>
  t.price === null ? "Price on request" : formatPrice(t.price);

export const getTrip = (slug: string): Trip | undefined =>
  trips.find((t) => t.slug === slug);

export const getState = (slug: string) => states.find((s) => s.slug === slug);

export const tripsByState = (state: StateSlug): Trip[] =>
  trips.filter((t) => t.state === state);

export const popularTrips = (): Trip[] => trips.filter((t) => t.popular);

const pricedTrips = trips.filter((t): t is Trip & { price: number } => t.price !== null);

export const minTripPrice: number =
  Math.floor(Math.min(...pricedTrips.map((t) => t.price)) / 500) * 500;

export const maxTripPrice: number =
  Math.ceil(Math.max(...pricedTrips.map((t) => t.price)) / 1000) * 1000;

export const stateName = (slug: StateSlug): string =>
  states.find((s) => s.slug === slug)?.name ?? "";

/** Trip's nights count when known (used for sorting). */
export const tripLength = (t: Trip): number => t.nights ?? (t.days ? t.days - 1 : 99);
