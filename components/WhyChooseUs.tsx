import { BadgeIndianRupee, HeartHandshake, MapPinned, MessageCircle, ShieldCheck, Users } from "lucide-react";
import SectionHeading from "./SectionHeading";

const reasons = [
  { icon: Users, title: "Small friendly groups", text: "Trips stay social and personal, never crowded." },
  { icon: ShieldCheck, title: "Safety first", text: "Trained trip captains, first-aid kits and vetted stays." },
  { icon: BadgeIndianRupee, title: "Transparent pricing", text: "Inclusions and exclusions are listed upfront." },
  { icon: MapPinned, title: "Local expertise", text: "Routes shaped by people who travel them every season." },
  { icon: MessageCircle, title: "WhatsApp support", text: "Ask, book and get updates in one chat." },
  { icon: HeartHandshake, title: "Solo-traveller friendly", text: "Many of our travellers join alone and leave with a crew." },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-navy-800 py-16 sm:py-20" aria-labelledby="why-title">
      <div className="container-x">
        <div id="why-title">
          <SectionHeading script="Why travel with us" title="Why Choose The Backpacker" light />
        </div>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/10">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-500 text-navy-900">
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-4 text-xl font-semibold !text-white">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-white/70">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
