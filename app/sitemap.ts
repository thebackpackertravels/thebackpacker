import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { states } from "@/data/states";
import { trips } from "@/data/trips";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/trips", "/contact"].map((p) => ({ url: `${site.url}${p}` }));
  const dest = states.map((s) => ({ url: `${site.url}/destinations/${s.slug}` }));
  const t = trips.map((x) => ({ url: `${site.url}/trips/${x.slug}` }));
  return [...pages, ...dest, ...t];
}
