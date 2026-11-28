import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Route, ShieldCheck, Users } from "lucide-react";
import { site } from "@/data/site";
import { IMG, photo } from "@/lib/images";
import SafeImage from "./SafeImage";
import SectionHeading from "./SectionHeading";

const benefits = [
  { icon: Route, title: "Exclusive trips", text: "Routes built around real backpacker favourites, not tourist checklists." },
  { icon: Users, title: "Professional trip captains", text: "Friendly local experts who keep every trip fun, safe and stress-free." },
  { icon: ShieldCheck, title: "Clear, honest pricing", text: "What is included is listed on every trip page before you book." },
];

export default function AboutSplit() {
  return (
    <section className="overflow-hidden bg-white py-16 sm:py-24" aria-labelledby="about-title">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div className="mx-auto grid w-full max-w-lg grid-cols-2 gap-3">
          <div className="relative row-span-2 min-h-[320px] overflow-hidden rounded-[999px] shadow-card sm:min-h-[460px]">
            <SafeImage src={"/images/site/hiker.jpg"} alt="Hiker standing on a mountain ridge" sizes="260px" />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-full shadow-card">
            <SafeImage src={"/images/site/lake.jpg"} alt="Calm mountain lake" sizes="220px" />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-full shadow-card">
            <SafeImage src={"/images/site/group.jpg"} alt="Friends enjoying a trip together" sizes="220px" />
          </div>
        </div>

        <div>
          <div id="about-title">
            <SectionHeading script="Let's go together" title="Plan Your Trip With Us" align="left" />
          </div>
          <div className="mt-5 flex items-center gap-3">
            <Image src="/logo.png" alt="" width={44} height={44} className="h-11 w-11 rounded-full" />
            <p className="text-sm font-semibold text-navy-800/70">
              {site.stats.travellers} travellers · rated {site.stats.rating} / 5
            </p>
          </div>
          <p className="mt-5 max-w-xl leading-relaxed text-navy-800/80">
            The Backpacker makes group travel simple. Join a small crew, follow a
            route planned by people who know the roads, and focus on the views.
            Whether it is a weekend escape or a week in the mountains, we handle
            stays, transport and permits.
          </p>
          <ul className="mt-8 space-y-5">
            {benefits.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest-600 text-white">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="text-sm text-navy-800/70">{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <Link href="/about" className="btn-navy mt-8">
            Learn more <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
