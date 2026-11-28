import { IMG, photo } from "@/lib/images";
import type { Category } from "./types";

export const categories: Category[] = [
  {
    slug: "backpacking",
    name: "Backpacking Trips",
    blurb: "Budget-friendly, social, on the road",
    image: "/images/site/group.jpg",
  },
  {
    slug: "weekend",
    name: "Weekend Trips",
    blurb: "Leave Friday night, back by Monday",
    image: "/images/site/river.jpg",
  },
  {
    slug: "adventure",
    name: "Adventure Tours",
    blurb: "Rafting, camping and high passes",
    image: "/images/site/camp.jpg",
  },
  {
    slug: "trekking",
    name: "Trekking",
    blurb: "Guided Himalayan trails for every level",
    image: "/images/site/hiker.jpg",
  },
  {
    slug: "pilgrimage",
    name: "Char Dham & Yatras",
    blurb: "Kedarnath, Badrinath, Gangotri and Yamunotri",
    image: "/images/site/peak.jpg",
  },
  {
    slug: "group",
    name: "Group Trips",
    blurb: "Travel with a crew of like-minded people",
    image: "/images/site/road.jpg",
  },
];
