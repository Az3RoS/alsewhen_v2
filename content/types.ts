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
  /** Opening moves a player can pick instead of writing one. Actions, never outcomes. */
  moves?: Move[];
}

export type Piece = "queen" | "rook" | "bishop" | "knight";
export interface Move {
  piece: Piece; // queen: goes to power, rook: straight at the problem, bishop: an angle through people, knight: the unexpected jump
  text: string;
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

export interface Episode {
  id: string;
  number: number;
  /** Shown as "Alse World <code>". Three characters, fixed once a world is published. */
  code: string;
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
    perspective: string;
    perspectiveNote: string;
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
  /** Facts in this file that still need checking against a primary or reputable source. */
  toVerify: string[];
}

export interface PlannedWorld {
  code: string;
  /** The author's planned opening date (YYYY-MM-DD). */
  opensOn: string;
  place: string;
  year: string;
  region: string;
  perspective: string;
  title: string;
}

/** A Fork Card a person has checked and placed on the board. Only real, submitted cards go here. */
export interface LeaderEntry {
  worldCode: string;
  category: "ingenious" | "plausible" | "divergent";
  player: string; // the handle the player gave, with their consent
  idea: string;
  outcome: string;
  addedOn: string; // YYYY-MM-DD
}
