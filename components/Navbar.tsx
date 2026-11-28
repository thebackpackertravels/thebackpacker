"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, Menu, Phone, X } from "lucide-react";
import { site } from "@/data/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/trips", label: "Trips" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 bg-white/95 shadow-sm backdrop-blur">
      <div className="hidden border-b border-navy-800/10 bg-navy-900 text-xs text-white md:block">
        <div className="container-x flex h-9 items-center justify-between">
          <div className="flex items-center gap-6">
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 hover:text-gold-400"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden /> {site.phone}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-2 hover:text-gold-400"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden /> {site.email}
            </a>
          </div>
          <p className="text-white/80">{site.tagline}</p>
        </div>
      </div>

      <div className="container-x flex h-[72px] items-center justify-between">
        <Link href="/" className="flex items-center gap-3" aria-label="The Backpacker home">
          <Image
            src="/logo.png"
            alt="The Backpacker logo"
            width={48}
            height={48}
            priority
            className="h-12 w-12 rounded-full"
          />
          <span className="font-display text-xl font-bold text-navy-800">
            The Backpacker
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`text-[15px] font-semibold transition hover:text-ocean-600 ${
                isActive(l.href) ? "text-ocean-600" : "text-navy-800"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/#popular" className="btn-gold !min-h-[44px]">
            Popular Trips
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-12 w-12 items-center justify-center rounded-full text-navy-800 hover:bg-mist lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-navy-800/10 bg-white lg:hidden"
          >
            <div className="container-x flex flex-col gap-1 py-4">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`rounded-xl px-4 py-3 text-base font-semibold ${
                    isActive(l.href)
                      ? "bg-ocean-100 text-navy-800"
                      : "text-navy-800 hover:bg-mist"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
              <Link href="/#popular" className="btn-gold mt-2">
                Popular Trips
              </Link>
              <a
                href={`tel:${site.phone.replace(/\s/g, "")}`}
                className="mt-1 flex items-center justify-center gap-2 py-3 text-sm font-semibold text-navy-800"
              >
                <Phone className="h-4 w-4" aria-hidden /> {site.phone}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
