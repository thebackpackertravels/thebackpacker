import { Instagram } from "lucide-react";
import { site } from "@/data/site";
import { IMG, photo } from "@/lib/images";
import SafeImage from "./SafeImage";
import SectionHeading from "./SectionHeading";

const shots = [
  { id: "/images/site/group.jpg", alt: "Travellers cheering on a mountain trip" },
  { id: "/images/site/camp.jpg", alt: "Tents at a night camp" },
  { id: "/images/site/river.jpg", alt: "River valley in the Himalayas" },
  { id: "/images/site/desert.jpg", alt: "Desert dunes at sunset" },
  { id: "/images/site/snow.jpg", alt: "Snow-covered peaks" },
  { id: "/images/site/road.jpg", alt: "Mountain road trip" },
];

export default function InstagramGallery() {
  return (
    <section className="bg-white py-16 sm:py-20" aria-labelledby="insta-title">
      <div className="container-x">
        <div id="insta-title">
          <SectionHeading script="Follow the journey" title={`On Instagram ${site.instagramHandle}`} />
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {shots.map((s, i) => (
            <a
              key={i}
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${s.alt}. Open The Backpacker on Instagram`}
              className="group relative aspect-square overflow-hidden rounded-2xl"
            >
              <SafeImage src={s.id} alt={s.alt} sizes="(min-width: 1024px) 16vw, 33vw" className="transition duration-500 group-hover:scale-110" />
              <span className="absolute inset-0 flex items-center justify-center bg-navy-900/0 text-white opacity-0 transition group-hover:bg-navy-900/50 group-hover:opacity-100">
                <Instagram className="h-7 w-7" aria-hidden />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
