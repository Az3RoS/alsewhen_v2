import type { Episode } from "./types";
import { greatFire } from "./episodes/great-fire-of-london-1666";

export const episodes: Episode[] = [greatFire].filter((e) => e.status === "published");

export function getEpisode(slug: string): Episode | undefined {
  return episodes.find((e) => e.slug === slug);
}

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://alsewhen.example").replace(/\/$/, "");
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export { library, SEASON } from "./library";
