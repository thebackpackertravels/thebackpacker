import type { Trip } from "./types";
import { himachalTrips } from "./trips/himachal";
import { uttarakhandTrips } from "./trips/uttarakhand";
import { rajasthanTrips } from "./trips/rajasthan";
import { kashmirTrips } from "./trips/kashmir";

/**
 * All trip packages live in /data/trips/<state>.ts (one file per destination).
 * To add a trip, copy any block in the matching file, edit it and save - the
 * pages, cards, filters, search, sitemap and SEO tags update automatically.
 *
 * Source of truth: "The Backpacker – Complete Trip Itinerary Collection" (22 itineraries).
 */
export const trips: Trip[] = [
  ...himachalTrips,
  ...uttarakhandTrips,
  ...rajasthanTrips,
  ...kashmirTrips,
];
