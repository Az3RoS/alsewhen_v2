import type { Episode, PlannedWorld } from "./types";
import { greatFire } from "./episodes/great-fire-of-london-1666";

export const episodes: Episode[] = [greatFire].filter((e) => e.status === "published");

export function getEpisode(slug: string): Episode | undefined {
  return episodes.find((e) => e.slug === slug);
}

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://worldseeds.example").replace(/\/$/, "");
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Planned worlds across regions and eras. Facts to be verified before each is written. */
export const planned: PlannedWorld[] = [
  { place: "Cairo", year: "1324", region: "Mamluk Egypt", title: "Mansa Musa's gold", perspective: "A money-changer as Mansa Musa's caravan arrives from Mali" },
  { place: "Wadi al-Jarf", year: "about 2560 BCE", region: "Old Kingdom Egypt", title: "Stone for the Great Pyramid", perspective: "A boat crew member under the inspector Merer, hauling limestone for the Great Pyramid" },
  { place: "Osaka", year: "1730", region: "Tokugawa Japan", title: "The Dojima rice exchange", perspective: "A rice broker at Dojima, the day trading in future rice becomes official" },
  { place: "Strasbourg", year: "1518", region: "Holy Roman Empire", title: "The dancing plague", perspective: "A town physician. A woman has been dancing for days and others are joining" },
  { place: "Andes", year: "about 1500", region: "Inca road network", title: "The Inca relay road", perspective: "A chasqui relay runner carrying a khipu between waystations" },
  { place: "Campion, WA", year: "1932", region: "Western Australia", title: "The Emu War", perspective: "A wheat farmer as soldiers arrive to deal with 20,000 emus" },
];
