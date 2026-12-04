import type { Episode } from "./types";
import { greatFire } from "./episodes/great-fire-of-london-1666";
import { ajanta } from "./episodes/painters-of-ajanta-477";
import { measureOfTheEarth } from "./episodes/measure-of-the-earth-240bce";

// Drafts get a page under `npm run dev` only; a production build leaves them out until checked.
const showDrafts = process.env.NODE_ENV === "development";
export const episodes: Episode[] = [greatFire, ajanta, measureOfTheEarth].filter((e) => e.status === "published" || showDrafts);

export function getEpisode(slug: string): Episode | undefined {
  return episodes.find((e) => e.slug === slug);
}

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://alsewhen.example").replace(/\/$/, "");
/** The repository that takes board submissions (issue form `fork-card`). One place to change. */
export const REPO_URL = "https://github.com/Az3RoS/alsewhen_v2";
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export { library, SEASON } from "./library";
