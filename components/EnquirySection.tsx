import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/data/site";
import EnquiryForm from "./EnquiryForm";
import SectionHeading from "./SectionHeading";

export default function EnquirySection({ id = "enquiry" }: { id?: string }) {
  return (
    <section id={id} className="bg-mist py-16 sm:py-20" aria-labelledby={`${id}-title`}>
      <div className="container-x grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div id={`${id}-title`}>
            <SectionHeading script="Say hello" title="Plan Your Next Trip" align="left" />
          </div>
          <p className="mt-4 text-navy-800/75">
            Tell us where you want to go. We reply on WhatsApp with dates,
            availability and the best price for your group.
          </p>
          <ul className="mt-8 space-y-4 text-sm">
            <li><a className="flex items-center gap-3 hover:text-ocean-600" href={`tel:${site.phone.replace(/\s/g, "")}`}><Phone className="h-5 w-5 text-forest-600" aria-hidden /> {site.phone}</a></li>
            <li><a className="flex items-center gap-3 hover:text-ocean-600" href={`mailto:${site.email}`}><Mail className="h-5 w-5 text-forest-600" aria-hidden /> {site.email}</a></li>
            <li><a className="flex items-center gap-3 hover:text-ocean-600" href={site.instagram} target="_blank" rel="noopener noreferrer"><Instagram className="h-5 w-5 text-forest-600" aria-hidden /> {site.instagramHandle}</a></li>
            <li className="flex items-center gap-3"><MapPin className="h-5 w-5 text-forest-600" aria-hidden /> Trips depart from Delhi, Jaipur and other cities</li>
          </ul>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-card sm:p-8 lg:col-span-3">
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
