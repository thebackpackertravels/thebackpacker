import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/data/site";
import { generalEnquiryLink } from "@/lib/whatsapp";

export default function FloatingContact() {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-3">
      <a
        href={`tel:${site.phone.replace(/\s/g, "")}`}
        aria-label="Call The Backpacker"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-ocean-600 text-white shadow-lift transition hover:scale-105"
      >
        <Phone className="h-6 w-6" />
      </a>
      <a
        href={generalEnquiryLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1FA855] text-white shadow-lift transition hover:scale-105"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}
