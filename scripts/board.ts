// Board submissions. `node --experimental-strip-types scripts/board.ts check|add|world|remove`
// check/add read the issue from env ISSUE_BODY and ISSUE_NUMBER; remove reads ISSUE_NUMBER.
// check writes its message to COMMENT_FILE and `valid=true|false` to GITHUB_OUTPUT.
import { readFileSync, writeFileSync, appendFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { library } from "../content/library.ts";
import { parseForkCard } from "../lib/forkcard.ts";
import type { DivergentWorld, LeaderEntry } from "../content/types.ts";
import type { ForkCard } from "../lib/forkcard.ts";

const FILE = new URL("../content/leaderboard.json", import.meta.url);
const WORLDS = new URL("../content/divergent.json", import.meta.url);
const CATEGORIES = { ingenious: "ingenious", plausible: "plausible", divergent: "divergent" } as const;

/** Reads the text under each "### Label" heading of a GitHub issue-form body. */
export function formFields(body: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const part of body.replace(/\r/g, "").split(/^### /m).slice(1)) {
    const [label, ...rest] = part.split("\n");
    out[label.trim().toLowerCase()] = rest.join("\n").trim();
  }
  return out;
}

/** A handle for display: plain text only. Returns the clean handle, or an error. */
export function cleanHandle(raw: string): { handle: string } | { error: string } {
  if (/https?:|www\.|:\/\/|[a-z0-9]\.[a-z]{2,}/i.test(raw)) return { error: "The handle must not be a link or contain one." };
  const handle = raw.replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, "")
    .replace(/[@<>\[\]()*_`~#|\\&{}]/g, "").replace(/\s+/g, " ").trim().slice(0, 24).trim();
  return handle ? { handle } : { error: "The handle is empty once markup and @ are removed." };
}

const oneLine = (s: string, max: number) => s.replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, " ").replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, max);

export type Check = { ok: true; entry: LeaderEntry; card: ForkCard } | { ok: false; problems: string[] };

/** The board places Heroic and Mythic cards; any card can become a divergent world. */
export const forBoard = (card: ForkCard) => /^(heroic|mythic)$/i.test(card.tier);

/** Checks an issue body from the fork-card form. `today` is YYYY-MM-DD. */
export function check(body: string, issue: number, today: string): Check {
  const f = formFields(body);
  const problems: string[] = [];
  const card = parseForkCard(f["fork card"] ?? "");
  if (!card) problems.push("The Fork Card could not be read. Paste the whole card, first line to last.");
  else {
    if (!card.code) problems.push("The card does not name its world (\"Alse World XXX\").");
    else if (!library.some((w) => w.code === card.code)) problems.push(`Alse World ${card.code} is not a world in the library.`);
    if (!card.tier) problems.push("The card has no Tier line.");
    if (!card.fork) problems.push("The card has no Fork line.");
    if (!card.outcome) problems.push("The card has no Outcome line.");
    if (card.ingenuity === null || card.plausibility === null || card.divergence === null) problems.push("The card is missing part of its Verdict (Ingenuity, Plausibility and Divergence, each out of 5).");
  }
  const category = CATEGORIES[(f["the category you are proudest of"] ?? "").toLowerCase() as keyof typeof CATEGORIES];
  if (!category) problems.push("Pick one category: Ingenious, Plausible or Divergent.");
  if (!/\[x\]/i.test(f["consent"] ?? "")) problems.push("The consent box is not ticked.");
  const h = cleanHandle(f["handle to show"] ?? "");
  if ("error" in h) problems.push(h.error);
  if (problems.length || !card || !category || "error" in h) return { ok: false, problems };
  return { ok: true, card, entry: { worldCode: card.code, category, player: h.handle, idea: oneLine(card.idea, 200), outcome: oneLine(card.outcome, 300), addedOn: today, issue } };
}

/** A new world code from the issue number: two base-36 characters and a digit, never one already in use. */
export function worldCode(issue: number, taken: Set<string>): string {
  const head = issue.toString(36).toUpperCase().padStart(2, "0").slice(-2);
  for (let i = 0; i < 10; i++) {
    const c = head + ((issue + i) % 10);
    if (!taken.has(c)) return c;
  }
  throw new Error(`No free world code for issue #${issue}`);
}

/** Keeps the entry as a divergent world. The same issue twice keeps its first code. */
export function keepWorld(worlds: DivergentWorld[], r: Extract<Check, { ok: true }>, taken: Set<string>): DivergentWorld[] {
  const old = worlds.find((w) => w.issue === r.entry.issue);
  const code = old?.code ?? worldCode(r.entry.issue!, new Set([...taken, ...worlds.map((w) => w.code)]));
  const w: DivergentWorld = {
    code, parent: r.entry.worldCode, tier: oneLine(r.card.tier, 10), moment: oneLine(r.card.fork.split("·")[0] ?? "", 80),
    idea: r.entry.idea, outcome: r.entry.outcome, ...(r.card.from ? { from: oneLine(r.card.from, 20) } : {}),
    player: r.entry.player, addedOn: old?.addedOn ?? r.entry.addedOn, issue: r.entry.issue!,
  };
  return [...worlds.filter((x) => x.issue !== w.issue), w];
}

/** The same issue twice leaves one entry (the later text wins). */
export const add = (board: LeaderEntry[], e: LeaderEntry): LeaderEntry[] => [...board.filter((x) => x.issue !== e.issue), e];
export const remove = (board: LeaderEntry[], issue: number): LeaderEntry[] => board.filter((x) => x.issue !== issue);

function main() {
  const [cmd] = process.argv.slice(2);
  const issue = Number(process.env.ISSUE_NUMBER);
  if (!Number.isInteger(issue) || issue < 1) throw new Error("ISSUE_NUMBER is not set");
  const board: LeaderEntry[] = JSON.parse(readFileSync(FILE, "utf8"));
  const worlds: DivergentWorld[] = JSON.parse(readFileSync(WORLDS, "utf8"));
  const save = (b: LeaderEntry[]) => writeFileSync(FILE, JSON.stringify(b, null, 1) + "\n");
  const saveWorlds = (w: DivergentWorld[]) => writeFileSync(WORLDS, JSON.stringify(w, null, 1) + "\n");
  if (cmd === "remove") {
    save(remove(board, issue));
    saveWorlds(worlds.filter((w) => w.issue !== issue));
    console.log(`Removed anything from issue #${issue}.`);
    return;
  }
  if (cmd !== "check" && cmd !== "add" && cmd !== "world") throw new Error("Use: check | add | world | remove");
  const r = check(process.env.ISSUE_BODY ?? "", issue, new Date().toISOString().slice(0, 10));
  if (cmd === "world") {
    if (!r.ok) { console.error(r.problems.join("\n")); process.exit(1); }
    const next = keepWorld(worlds, r, new Set(library.map((w) => w.code)));
    saveWorlds(next);
    console.log(`Kept as Alse World ${next.find((w) => w.issue === issue)!.code}, from ${r.entry.worldCode} (issue #${issue}).`);
    return;
  }
  if (cmd === "add") {
    if (!r.ok) { console.error(r.problems.join("\n")); process.exit(1); }
    if (!forBoard(r.card)) { console.error(`Only Heroic and Mythic cards take a place on the board (this one is ${r.card.tier}). It can still become a divergent world.`); process.exit(1); }
    save(add(board, r.entry));
    console.log(`Added Alse World ${r.entry.worldCode} for ${r.entry.player} (issue #${issue}).`);
    return;
  }
  const msg = r.ok
    ? `The card reads correctly: Alse World ${r.entry.worldCode}, ${r.card.tier}, shown as **${r.entry.player}**. A person will read it${forBoard(r.card) ? " for the board (category " + r.entry.category + ") and" : ""} to see whether it becomes a divergent world that others can play on from.`
    : "This card cannot be read yet:\n\n" + r.problems.map((p) => `- ${p}`).join("\n") + "\n\nEdit the issue to fix it; it is checked again on every edit.";
  if (process.env.COMMENT_FILE) writeFileSync(process.env.COMMENT_FILE, msg + "\n");
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `valid=${r.ok}\n`);
  console.log(msg);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
