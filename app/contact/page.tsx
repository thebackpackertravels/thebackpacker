import type { Metadata } from "next";
import EnquirySection from "@/components/EnquirySection";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call, WhatsApp or email The Backpacker to plan your next group trip, trek or backpacking journey.",
};

export default function ContactPage() {
  return (
    <div className="pt-6">
      <EnquirySection id="contact-form" />
    </div>
  );
}
