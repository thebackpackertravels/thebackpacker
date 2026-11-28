import Image from "next/image";
import Link from "next/link";
import { Instagram, Mail, MessageCircle, Phone } from "lucide-react";
import { site } from "@/data/site";
import { states } from "@/data/states";
import { generalEnquiryLink } from "@/lib/whatsapp";

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="The Backpacker logo"
              width={56}
              height={56}
              className="h-14 w-14 rounded-full"
            />
            <span className="font-display text-2xl font-bold">The Backpacker</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
            {site.description}
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="The Backpacker on Instagram"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-gold-500 hover:text-navy-900"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href={generalEnquiryLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with The Backpacker on WhatsApp"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-[#1FA855]"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${site.email}`}
              aria-label="Email The Backpacker"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-ocean-600"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold !text-white">Explore</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            <li><Link className="hover:text-gold-400" href="/">Home</Link></li>
            <li><Link className="hover:text-gold-400" href="/about">About Us</Link></li>
            <li><Link className="hover:text-gold-400" href="/trips">All Trips</Link></li>
            <li><Link className="hover:text-gold-400" href="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold !text-white">Destinations</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            {states.map((s) => (
              <li key={s.slug}>
                <Link className="hover:text-gold-400" href={`/destinations/${s.slug}`}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold !text-white">Talk to us</h3>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            <li>
              <a className="flex items-center gap-2 hover:text-gold-400" href={`tel:${site.phone.replace(/\s/g, "")}`}>
                <Phone className="h-4 w-4" aria-hidden /> {site.phone}
              </a>
            </li>
            <li>
              <a className="flex items-center gap-2 hover:text-gold-400" href={`mailto:${site.email}`}>
                <Mail className="h-4 w-4" aria-hidden /> {site.email}
              </a>
            </li>
            <li>
              <a className="flex items-center gap-2 hover:text-gold-400" href={site.instagram} target="_blank" rel="noopener noreferrer">
                <Instagram className="h-4 w-4" aria-hidden /> {site.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-x py-5 text-center text-xs text-white/55">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
