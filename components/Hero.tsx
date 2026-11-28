"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Search, Star, Users, Headphones } from "lucide-react";
import { site } from "@/data/site";
import { states } from "@/data/states";
import { trips } from "@/data/trips";
import { IMG, photo } from "@/lib/images";
import SafeImage from "./SafeImage";

const headline = ["Pack", "Your", "Bags", "&", "Join", "the", "Adventure!"];

const suggestions = Array.from(
  new Set([
    ...states.map((s) => s.name),
    ...trips.map((t) => t.destination.split(",")[0].trim()),
  ])
);

export default function Hero() {
  const router = useRouter();
  const reduce = useReducedMotion();
  const [query, setQuery] = useState("");
  const [videoOk, setVideoOk] = useState(true);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/trips?q=${encodeURIComponent(q)}` : "/trips");
  };

  return (
    <section className="relative flex min-h-[640px] items-center overflow-hidden bg-navy-900 lg:min-h-[calc(100vh-108px)]">
      <SafeImage
        src={"/images/site/snowPeaks.jpg"}
        alt="Snow-capped Himalayan mountains at sunrise"
        priority
        sizes="100vw"
      />
      {videoOk && !reduce && (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
          onError={() => setVideoOk(false)}
        >
          <source src="/videos/hero.mp4" type="video/mp4" onError={() => setVideoOk(false)} />
        </video>
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 via-navy-900/60 to-navy-900/25" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-900/80 to-transparent" />

      <div className="container-x relative z-10 flex flex-col items-center py-20 text-center">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-script text-3xl text-gold-400 sm:text-4xl"
        >
          Get unforgettable memories with us
        </motion.p>

        <h1         className="mt-2 max-w-3xl text-[2.6rem] font-extrabold leading-[1.05] !text-white sm:text-6xl lg:text-7xl">
          <span className="sr-only">Pack Your Bags &amp; Join the Adventure!</span>
          <span aria-hidden className="flex flex-wrap justify-center gap-x-3 gap-y-1 sm:gap-x-4">
            {headline.map((w, i) => (
              <span key={i} className="overflow-hidden pb-1">
                <motion.span
                  className="inline-block"
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, delay: 0.15 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </span>
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-5 max-w-xl text-lg text-white/85"
        >
          Group trips, backpacking escapes and treks across India. Pick a
          destination and chat with us on WhatsApp to lock your seat.
        </motion.p>

        <motion.form
          onSubmit={onSubmit}
          role="search"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="mt-8 flex w-full max-w-2xl items-center rounded-full bg-white p-1.5 shadow-lift"
        >
          <label htmlFor="hero-search" className="sr-only">
            Search destinations
          </label>
          <input
            id="hero-search"
            list="destination-list"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search destination, e.g. Spiti"
            className="min-w-0 flex-1 rounded-full bg-transparent px-5 py-3 text-base text-navy-800 placeholder:text-navy-800/50 focus:outline-none"
          />
          <datalist id="destination-list">
            {suggestions.map((s) => (
              <option key={s} value={s} />
            ))}
          </datalist>
          <button
            type="submit"
            aria-label="Search trips"
            className="flex h-12 shrink-0 items-center gap-2 rounded-full bg-forest-600 px-5 font-semibold text-white transition hover:bg-forest-500"
          >
            <Search className="h-5 w-5" aria-hidden />
            <span className="hidden sm:inline">Search</span>
          </button>
        </motion.form>

        <motion.ul
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-4 text-white"
        >
          <li className="flex items-center gap-3">
            <Star className="h-7 w-7 fill-gold-400 text-gold-400" aria-hidden />
            <span>
              <strong className="block font-display text-xl">{site.stats.rating} / 5</strong>
              <span className="text-sm text-white/75">Traveller rating</span>
            </span>
          </li>
          <li className="flex items-center gap-3">
            <Users className="h-7 w-7 text-ocean-400" aria-hidden />
            <span>
              <strong className="block font-display text-xl">{site.stats.travellers}</strong>
              <span className="text-sm text-white/75">Happy backpackers</span>
            </span>
          </li>
          <li className="flex items-center gap-3">
            <Headphones className="h-7 w-7 text-gold-400" aria-hidden />
            <span>
              <strong className="block font-display text-xl">{site.stats.support}</strong>
              <span className="text-sm text-white/75">WhatsApp support</span>
            </span>
          </li>
        </motion.ul>
      </div>
    </section>
  );
}
