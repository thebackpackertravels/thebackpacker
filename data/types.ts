export type StateSlug =
  | "rajasthan"
  | "himachal-pradesh"
  | "uttarakhand"
  | "kashmir";

export type CategorySlug =
  | "backpacking"
  | "weekend"
  | "adventure"
  | "trekking"
  | "pilgrimage"
  | "group";

export interface StateInfo {
  slug: StateSlug;
  name: string;
  /** Heading used on the homepage, e.g. "Rajasthan Tours" */
  sectionTitle: string;
  tagline: string;
  description: string;
  image: string;
}

export interface Category {
  slug: CategorySlug;
  name: string;
  blurb: string;
  image: string;
}

export interface ItineraryDay {
  /** e.g. "Day 0", "Day 1" - exactly as numbered in the source itinerary */
  day: string;
  title: string;
  /** One entry per bullet / line of the source schedule */
  details: string[];
  /** Meals mentioned for this day in the source (optional) */
  meal?: string;
}

/** One block of the price table, e.g. "Standard package prices". */
export interface PriceGroup {
  title: string;
  options: { label: string; price: number | string }[];
  note?: string;
}

export interface BatchMonth {
  label: string;
  dates: string[];
}

/**
 * A trip package. Every field comes from the master itinerary document.
 * Optional fields are simply hidden on the site when the source has no data.
 */
export interface Trip {
  slug: string;
  title: string;
  state: StateSlug;
  destination: string;
  categories: CategorySlug[];
  /** Lowest "starting from" price stated in the source. null = price not given in the source. */
  price: number | null;
  /** Extra price wording, e.g. "+ 5% GST" */
  priceNote?: string;
  /** Full price tables, if the source gives them */
  pricing?: PriceGroup[];
  /** Duration wording as printed in the source, e.g. "2N/3D" */
  durationLabel: string;
  days?: number;
  nights?: number;
  /** Pickup / departure details from the source */
  departure?: string;
  /** Show on the home page "Popular Trip Packages" */
  popular: boolean;
  image: string;
  gallery: string[];
  summary: string;
  overview?: string[];
  highlights: string[];
  itinerary: ItineraryDay[];
  accommodation?: string[];
  transportation?: string[];
  meals?: string[];
  inclusions: string[];
  exclusions: string[];
  thingsToCarry?: string[];
  batches?: BatchMonth[];
  /** Booking / payment steps, cancellation, T&C, notes */
  importantInfo?: string[];
  cancellationPolicy?: string[];
  /** Original PDF file name in the master document */
  sourceFile: string;
  /** Internal notes about gaps / inconsistencies in the source. Not shown on the site. */
  sourceNotes?: string[];
}

export interface Testimonial {
  name: string;
  from: string;
  trip: string;
  quote: string;
  rating: number;
}
