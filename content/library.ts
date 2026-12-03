import type { Era, Kind, LibraryWorld, Region, Tier } from "./types";

/** Every Alse World, playable or in the works. The daily schedule draws on the playable ones.
 *  Facts for the worlds in the works are still to be checked before each is written. */
export const library: LibraryWorld[] = [
  { code: "JR6", slug: "great-fire-of-london-1666", status: "playable", tiers: ["casual"], title: "Pudding Lane, 1 AM", place: "London", year: "1666", perspective: "A lodging clerk", era: "1400-1800", region: "europe", kind: "crisis" },
  { code: "NG7", status: "in-the-works", tiers: ["casual"], title: "Mansa Musa's gold", place: "Cairo", year: "1324", perspective: "A money-changer as the caravan from Mali arrives", era: "500-1400", region: "africa", kind: "exchange" },
  { code: "N4U", status: "in-the-works", tiers: ["casual"], title: "Stone for the Great Pyramid", place: "Wadi al-Jarf", year: "about 2560 BCE", perspective: "A boat crew member hauling limestone", era: "before-500bce", region: "africa", kind: "building" },
  { code: "8FQ", status: "in-the-works", tiers: ["casual"], title: "The Dojima rice exchange", place: "Osaka", year: "1730", perspective: "A rice broker the day futures trading becomes official", era: "1400-1800", region: "east-asia", kind: "exchange" },
  { code: "BP4", status: "in-the-works", tiers: ["casual"], title: "The dancing plague", place: "Strasbourg", year: "1518", perspective: "A town physician", era: "1400-1800", region: "europe", kind: "crisis" },
  { code: "T7F", status: "in-the-works", tiers: ["casual"], title: "The Inca relay road", place: "Andes", year: "about 1500", perspective: "A relay runner carrying a knotted khipu", era: "1400-1800", region: "americas", kind: "exchange" },
  { code: "CU3", status: "in-the-works", tiers: ["casual"], title: "The Emu War", place: "Campion, WA", year: "1932", perspective: "A wheat farmer as soldiers arrive", era: "1800-1975", region: "oceania", kind: "contest" },
  { code: "AJ5", status: "in-the-works", tiers: ["casual"], title: "The unfinished hall", place: "Ajanta", year: "about 477 CE", perspective: "A painter's apprentice as the patrons leave", era: "500bce-500", region: "south-asia", kind: "art" },
  { code: "SY9", status: "in-the-works", tiers: ["casual"], title: "A shadow at noon", place: "Alexandria", year: "about 240 BCE", perspective: "A copyist working for the librarian Eratosthenes", era: "500bce-500", region: "africa", kind: "ideas" },
];

/** Season 1 opens on a Monday. Daily worlds change at 00:00 UTC. */
export const SEASON = { name: "Season 1", opensOn: "2027-01-04" };

export const ERA_LABEL: Record<Era, string> = {
  "before-500bce": "Before 500 BCE", "500bce-500": "500 BCE to 500 CE", "500-1400": "500 to 1400", "1400-1800": "1400 to 1800", "1800-1975": "1800 to 1975",
};
export const REGION_LABEL: Record<Region, string> = {
  africa: "Africa", americas: "The Americas", "east-asia": "East Asia", "south-asia": "South Asia", "west-asia": "West Asia", europe: "Europe", oceania: "Oceania",
};
export const KIND_LABEL: Record<Kind, string> = {
  crisis: "Crisis", invention: "Invention", exchange: "Exchange", exploration: "Exploration", ideas: "Ideas", art: "Art", contest: "Contest", building: "Building",
};
export const TIER: Record<Tier, { label: string; when: string; minutes: string; marks: number }> = {
  casual: { label: "Casual", when: "Every day", minutes: "About 15 minutes", marks: 1 },
  heroic: { label: "Heroic", when: "Every Saturday, for a week", minutes: "About 35 minutes", marks: 2 },
  mythic: { label: "Mythic", when: "Last Saturday of the month", minutes: "No time limit", marks: 3 },
};
