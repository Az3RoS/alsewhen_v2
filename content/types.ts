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

/** Printed sources get period settings; anything older gets a plain object frame (ADR-001 §11). */
export type SourceKind = "newspaper" | "diary" | "letter" | "chronicle" | "papyrus" | "tablet" | "inscription" | "scroll";

export interface Dispatch {
  kind: SourceKind;
  source: string; // "The London Gazette, No. 85"
  date: string; // "3–10 September 1666"
  excerpt: string;
  url: string;
  /** False until the excerpt has been checked word for word against the source. */
  verified: boolean;
  /** Who speaks in the excerpt, when it is not the writer ("The Lord Mayor, as Pepys recorded him"). */
  speaker?: string;
  /** Sources before print: what it is written on, where it is held, and whose translation is quoted. */
  object?: { material: string; heldAt: string; translator: string };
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
  /** One line under "Sources from …": who wrote these and when. */
  sourcesNote: string;
  /** Finishes "Any AI can tell you …": what everyone can look up. */
  known: string;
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
  /** Heroic: one stated goal, two pieces on the board, fixed facts the AI keeps true, people who push back. */
  heroic?: { goal: string; pieces: [Piece, Piece]; fixedFacts: string[]; opposition: string[] };
  /** Mythic: one turning point, your own move only, one try; the AI follows the fork forward to `until`. */
  mythic?: { momentId: string; goal: string; until: string; fixedFacts: string[] };
  /** What the status line tracks instead of "how far the danger has spread" (a world without a disaster). */
  pressure?: string;
  /** Real gaps in the record: the AI treats them as open and says so, rather than inventing a fact. */
  gaps?: string[];
  /** Facts in this file that still need checking against a primary or reputable source. */
  toVerify: string[];
}

/** Difficulty a world can be played at: daily Casual, weekly Heroic (bonus), monthly Mythic. */
export type Tier = "casual" | "heroic" | "mythic";
/** Era buckets, named by years so no one region's periods label the world's. Nothing after 1975 (the 50-year rule). */
export type Era = "before-500bce" | "500bce-500" | "500-1400" | "1400-1800" | "1800-1975";
export type Region = "africa" | "americas" | "east-asia" | "south-asia" | "west-asia" | "europe" | "oceania";
export type Kind = "crisis" | "invention" | "exchange" | "exploration" | "ideas" | "art" | "contest" | "building";

/** One entry in the world library. The schedule draws only on worlds that are playable. */
export interface LibraryWorld {
  code: string;
  title: string;
  place: string;
  year: string;
  /** Who the player is: a role, never a named real person. */
  perspective: string;
  era: Era;
  region: Region;
  kind: Kind;
  /** Tiers this world has been written and playtested for. Casual always comes first. */
  tiers: Tier[];
  status: "playable" | "in-the-works";
  /** Page slug, once the world has a page. */
  slug?: string;
}

/** A Fork Card a person has checked and placed on the board. Only real, submitted cards go here. */
export interface LeaderEntry {
  worldCode: string;
  category: "ingenious" | "plausible" | "divergent";
  player: string; // the handle the player gave, with their consent
  idea: string;
  outcome: string;
  addedOn: string; // YYYY-MM-DD
  issue?: number; // the GitHub issue the card came in on, so a removal request can be traced
}

/** A player's outcome, sent in and chosen by a person, that others can play on from. Fixed once published. */
export interface DivergentWorld {
  code: string; // "Alse World <code>": three characters, at least one digit; never reused
  parent: string; // the world it forks from
  tier: string;
  moment: string; // the Fork line's moment
  idea: string;
  outcome: string;
  from?: string; // whose idea: you, your AI, together
  player: string; // the handle the player gave, with their consent
  addedOn: string; // YYYY-MM-DD
  issue: number;
}
