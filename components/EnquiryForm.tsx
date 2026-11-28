"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { trips } from "@/data/trips";
import { whatsappLink } from "@/lib/whatsapp";

interface Props {
  defaultTrip?: string;
}

interface Values {
  name: string;
  phone: string;
  email: string;
  trip: string;
  travellers: string;
  date: string;
  message: string;
}

type Errors = Partial<Record<keyof Values, string>>;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Enter your full name.";
  const digits = v.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13)
    e.phone = "Enter a valid phone number with 10 digits.";
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()))
    e.email = "Enter a valid email address.";
  const n = Number(v.travellers);
  if (!Number.isInteger(n) || n < 1 || n > 50)
    e.travellers = "Enter a number between 1 and 50.";
  if (v.message.length > 500) e.message = "Keep your message under 500 characters.";
  return e;
}

export default function EnquiryForm({ defaultTrip = "" }: Props) {
  const [values, setValues] = useState<Values>({
    name: "",
    phone: "",
    email: "",
    trip: defaultTrip,
    travellers: "2",
    date: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [link, setLink] = useState<string | null>(null);

  const set = (k: keyof Values) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setValues((v) => ({ ...v, [k]: e.target.value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const lines = [
      "Hi The Backpacker! I'd like to enquire about a trip.",
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      values.email.trim() && `Email: ${values.email.trim()}`,
      `Trip: ${values.trip || "Not sure yet"}`,
      `Travellers: ${values.travellers}`,
      values.date && `Preferred date: ${values.date}`,
      values.message.trim() && `Message: ${values.message.trim()}`,
    ].filter(Boolean);
    const url = whatsappLink(lines.join("\n"));
    setLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const err = (k: keyof Values) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1 text-sm text-red-600" role="alert">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof Values) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  });

  if (link) {
    return (
      <div className="rounded-3xl bg-forest-100 p-8 text-center" role="status">
        <CheckCircle2 className="mx-auto h-12 w-12 text-forest-600" aria-hidden />
        <h3 className="mt-4 text-2xl font-bold">Your enquiry is ready</h3>
        <p className="mt-2 text-navy-800/75">
          WhatsApp should have opened with your details filled in. Press send
          there and we will reply shortly.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={link} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
            Open WhatsApp again
          </a>
          <button type="button" className="btn-outline" onClick={() => setLink(null)}>
            Edit enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-semibold">Full name</label>
        <input id="name" autoComplete="name" className="field" value={values.name} onChange={set("name")} {...aria("name")} />
        {err("name")}
      </div>
      <div>
        <label htmlFor="phone" className="mb-1 block text-sm font-semibold">Phone / WhatsApp</label>
        <input id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" className="field" value={values.phone} onChange={set("phone")} {...aria("phone")} />
        {err("phone")}
      </div>
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-semibold">Email (optional)</label>
        <input id="email" type="email" autoComplete="email" className="field" value={values.email} onChange={set("email")} {...aria("email")} />
        {err("email")}
      </div>
      <div>
        <label htmlFor="trip" className="mb-1 block text-sm font-semibold">Trip</label>
        <select id="trip" className="field" value={values.trip} onChange={set("trip")}>
          <option value="">Not sure yet</option>
          {trips.map((t) => (
            <option key={t.slug} value={t.title}>{t.title}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="travellers" className="mb-1 block text-sm font-semibold">Travellers</label>
        <input id="travellers" type="number" inputMode="numeric" min={1} max={50} className="field" value={values.travellers} onChange={set("travellers")} {...aria("travellers")} />
        {err("travellers")}
      </div>
      <div>
        <label htmlFor="date" className="mb-1 block text-sm font-semibold">Preferred date (optional)</label>
        <input id="date" type="date" className="field" value={values.date} onChange={set("date")} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="mb-1 block text-sm font-semibold">Message (optional)</label>
        <textarea id="message" rows={4} className="field resize-y" value={values.message} onChange={set("message")} {...aria("message")} />
        {err("message")}
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className="btn-whatsapp w-full sm:w-auto">
          <Send className="h-4 w-4" aria-hidden /> Send enquiry on WhatsApp
        </button>
      </div>
    </form>
  );
}
