import { IMG, photo } from "@/lib/images";
import type { StateInfo } from "./types";

export const states: StateInfo[] = [
  {
    slug: "rajasthan",
    name: "Rajasthan",
    sectionTitle: "Rajasthan Tours",
    tagline: "Dunes, forts and desert camps",
    description:
      "Jaisalmer's golden fort and desert camps, Udaipur's lakes and Mount Abu. Rajasthan trips mix culture with easy, social travel.",
    image: "/images/site/desert.jpg",
  },
  {
    slug: "himachal-pradesh",
    name: "Himachal Pradesh",
    sectionTitle: "Himachal Pradesh Tours",
    tagline: "Snow passes, cafés and cold deserts",
    description:
      "From Manali, Kasol and the Kinnaur valleys to winter Spiti, Barot and Tirthan, Himachal is the heart of backpacking in India.",
    image: "/images/site/snowPeaks.jpg",
  },
  {
    slug: "uttarakhand",
    name: "Uttarakhand",
    sectionTitle: "Uttarakhand Tours",
    tagline: "Char Dham, Kedarnath and hill-station getaways",
    description:
      "Char Dham yatras, Kedarnath and Tungnath, Auli, Chopta, Harshil and short hill-station escapes from Delhi.",
    image: "/images/site/peak.jpg",
  },
  {
    slug: "kashmir",
    name: "Kashmir",
    sectionTitle: "Kashmir Tours",
    tagline: "Shikara mornings and snow meadows",
    description:
      "Pahalgam, Gulmarg, Sonamarg and a houseboat night on Dal Lake. Kashmir rewards slow travel.",
    image: "/images/site/lake.jpg",
  },
];
