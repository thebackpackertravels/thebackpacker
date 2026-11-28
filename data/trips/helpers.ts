import type { ItineraryDay } from "../types";

/** Short helper: day("Day 1", "Title", "line 1", "line 2") */
export const day = (
  d: string,
  title: string,
  details: string[],
  meal?: string
): ItineraryDay => ({ day: d, title, details, ...(meal ? { meal } : {}) });

/** "Things to carry" list printed identically in the Manali 2N and Jaisalmer brochures */
export const standardCarryList = [
  "Backpack or rucksack",
  "Comfortable clothing",
  "Raincoat and umbrella (monsoons only)",
  "Warm woolen jackets/sweaters (depending upon the season)",
  "Comfortable trekking/sports shoes",
  "Water bottles (avoid single-use plastic)",
  "Quick snacks for journey like dry fruits, chocolates",
  "Personal care items and toiletries",
  "Personal medicines",
  "Phone, camera and photography equipment",
  "ATMs and adequate amount of cash for shopping, cafe visits",
  "Items like torch, power banks, sunglasses",
  "Personal identity document like Aadhaar, driving licence, passport",
];

/** "Things to carry" printed identically in the Do Dham and Kedarnath 3N/4D brochures */
export const yatraCarryList = [
  "Warm clothes, jackets, raincoats, fleece jackets & thermals",
  "Hand gloves, good quality footwear & extra pair of socks",
  "Water bottles, energy bars & energy drinks",
  "Caps/hats, sunglasses & towels",
  "Trekking shoes with good sole",
  "Personal toiletries & medications (if any)",
  "Backpack with waterproof lining",
  "Power bank & torch",
  "Basic medical care",
];

/** Disclaimer block printed in both Kedarnath brochures (KBT and Kedarnath-Tungnath 5N/6D) */
export const kedarDisclaimer = [
  "All guests must carry a valid government-issued ID card.",
  "Weapons, fireworks and toxic substances are not allowed on this tour; narcotics and banned substances are strictly prohibited.",
  "The organisers reserve the right to evict any camper without refund if camp rules are violated.",
  "Loss of or damage to camp material (tents, pillows, mattresses or other campsite property) is payable at full product MRP.",
  "Only campers staying with TheBackpacker are allowed at the campsite; guests from outside must be pre-notified.",
  "Slots at the campsite are confirmed only after receipt of full payment.",
  "In case of transport breakdown you will have to wait until it is repaired; no backup transport is provided and the company is not responsible for delays caused by breakdown or traffic.",
  "Registrations/tickets once booked cannot be exchanged, cancelled or refunded.",
  "The AC of the transport is turned off when the hill area starts.",
];
