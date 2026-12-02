export type Tone = "realism" | "balanced" | "chaotic";

/** A point on the real timeline. Forkable points are where a player can step in. */
export interface Moment {
  id: string;
  day: string; // "Sun 2 Sep"
  time: string; // "01:00"
  title: string;
  detail: string;
  forkable: boolean;
  /** Where the GM opens the scene if the player forks here. */
  scene?: string;
  /** Questions that prompt thinking at this moment. Never solutions. */
  hints?: string[];
}

export interface Dispatch {
  kind: "newspaper" | "diary";
  source: string; // "The London Gazette, No. 85"
  date: string; // "3–10 September 1666"
  excerpt: string;
  url: string;
  /** False until the excerpt has been checked word for word against the source. */
  verified: boolean;
}

export interface Ambition {
  id: string;
  label: string;
  goal: string; // sent to the GM
  requiresTone?: Tone;
  default?: boolean;
}

export interface HallEntry {
  category: "most-ingenious" | "most-plausible" | "glorious-disaster" | "biggest-divergence" | "best-anachronism";
  text: string;
  meta: string;
  source: "creator" | "community" | "placeholder";
}

export interface Episode {
  id: string;
  number: number;
  slug: string;
  status: "draft" | "published";
  title: string;
  hook: string;
  playMinutes: number;
  difficulty: 1 | 2 | 3 | 4 | 5;
  /** Shown before anything else on the page. */
  context: {
    year: string;
    eraNote: string;
    place: string;
    region: string;
    coords: string;
    perspective: string;
    perspectiveNote: string;
    specs: { label: string; value: string }[];
  };
  moments: Moment[];
  outcome: { value: string; label: string }[];
  outcomeNote: string;
  curiousDetail: string;
  dispatches: Dispatch[];
  player: { role: string; kitForGM: string };
  kit: string[];
  ambitions: Ambition[];
  allowedTones: Tone[];
  anachronism: { label: string; text: string };
  hints: string[];
  hall: HallEntry[];
  /** Facts in this file that still need checking against a primary or reputable source. */
  toVerify: string[];
}

export interface PlannedWorld {
  place: string;
  year: string;
  region: string;
  perspective: string;
  title: string;
}
