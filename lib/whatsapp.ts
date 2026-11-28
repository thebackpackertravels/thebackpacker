import { site } from "@/data/site";
import type { Trip } from "@/data/types";
import { formatPrice } from "@/lib/trips";

export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function tripEnquiryLink(trip: Trip): string {
  const price = trip.price === null ? "" : `, from ${formatPrice(trip.price)}`;
  return whatsappLink(
    `Hi The Backpacker! I'm interested in "${trip.title}" (${trip.durationLabel}${price}). Please share upcoming dates, price and availability.`
  );
}

export const generalEnquiryLink = whatsappLink(
  "Hi The Backpacker! I'd like to know more about your upcoming trips."
);
