/** A Fork Card as the AI prints it at the end of a game (format set in lib/seed.ts). */
export interface ForkCard {
  world: string;
  /** The three-character world code, when the card names it ("Alse World JR6"). */
  code: string;
  fork: string;
  /** Casual, Heroic or Mythic; cards from before tiers have none. */
  tier: string;
  idea: string;
  /** Whose idea it was: "you", "your AI" or "together", as the AI wrote it; empty on older cards. */
  from: string;
  outcome: string;
  ingenuity: number | null;
  plausibility: number | null;
  divergence: number | null;
  turns: number | null;
}

const field = (text: string, name: string) => {
  const m = text.match(new RegExp(`^[ \\t]*${name}[ \\t]*:[ \\t]*(.+)$`, "im")); // a blank field never reads the next line
  return m ? m[1].trim() : "";
};
const score = (text: string, name: string) => {
  const m = text.match(new RegExp(`${name}\\s*:?\\s*\\[?\\s*([0-5])\\s*\\]?\\s*/\\s*5`, "i")); // AIs sometimes keep the template's [x/5]
  return m ? Number(m[1]) : null;
};

/** Reads a pasted Fork Card. Returns null when it does not look like one. */
export function parseForkCard(raw: string): ForkCard | null {
  const text = raw.replace(/[*`]/g, ""); // AIs often bold the labels
  const card: ForkCard = {
    world: field(text, "World"),
    code: (text.match(/Alse World ([A-Z0-9]{3})\b/i)?.[1] ?? "").toUpperCase(),
    fork: field(text, "Fork"),
    tier: field(text, "Tier"),
    idea: field(text, "Your idea"),
    from: field(text, "Idea from").slice(0, 20),
    outcome: field(text, "Outcome"),
    ingenuity: score(text, "Ingenuity"),
    plausibility: score(text, "Plausibility"),
    divergence: score(text, "Divergence"),
    turns: Number(field(text, "Turns")) || null,
  };
  // An AI rewords things: accept the card when it has the idea and at least one other part.
  const parts = [card.fork, card.outcome, card.ingenuity, card.divergence].filter((x) => x !== "" && x !== null).length;
  return card.idea && parts >= 1 ? card : null;
}

/** Text a player can paste anywhere: the idea, and the verdict as diamonds. */
export function shareText(c: ForkCard, worldName: string, url: string): string {
  const bar = (n: number | null) => (n === null ? "" : "◆".repeat(n) + "◇".repeat(5 - n));
  return [
    `alsewhen · ${worldName}`,
    `My fork: ${c.idea}`,
    c.outcome && `What happened: ${c.outcome}`,
    c.ingenuity !== null && `Ingenuity   ${bar(c.ingenuity)}`,
    c.plausibility !== null && `Plausible   ${bar(c.plausibility)}`,
    c.divergence !== null && `Divergence  ${bar(c.divergence)}`,
    url,
  ].filter(Boolean).join("\n");
}
