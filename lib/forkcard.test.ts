import { test } from "node:test";
import assert from "node:assert/strict";
import { parseForkCard, shareText } from "./forkcard.ts";

const CARD = `=== ALSEWHEN · FORK CARD ===
World: Alse World JR6 · Pudding Lane, 1 AM (1666)
Fork: The Lord Mayor arrives · Save the City · Balanced
Your idea: Bucket chain from the river, paid in bread
Outcome: The lane stands. The baker sends you a bill.
Verdict (for fun): Ingenuity 4/5 · Plausibility 3/5 · Divergence 4/5
Turns: 9
==============================`;

test("reads a full Fork Card", () => {
  const c = parseForkCard(CARD)!;
  assert.equal(c.idea, "Bucket chain from the river, paid in bread");
  assert.equal(c.fork, "The Lord Mayor arrives · Save the City · Balanced");
  assert.deepEqual([c.ingenuity, c.plausibility, c.divergence, c.turns], [4, 3, 4, 9]);
  assert.equal(c.code, "JR6");
});

test("accepts a reworded card with markdown bold", () => {
  const c = parseForkCard("**Your idea:** Flood the cellars\n**Outcome:** Wet but standing\nIngenuity: 2 / 5");
  assert.ok(c);
  assert.equal(c!.ingenuity, 2);
});

test("rejects text that is not a card", () => {
  assert.equal(parseForkCard("hello there"), null);
  assert.equal(parseForkCard("Your idea: only this"), null);
});

test("share text draws the verdict as diamonds", () => {
  const t = shareText(parseForkCard(CARD)!, "Alse World JR6", "https://x.example/");
  assert.match(t, /Ingenuity {3}◆◆◆◆◇/);
  assert.match(t, /^alsewhen · Alse World JR6/);
});

import { weekStreak } from "./almanac.ts";
test("week streak counts consecutive weeks, this week or last", () => {
  const now = new Date("2026-12-02T12:00:00Z"); // a Wednesday
  const run = (iso: string) => ({ id: iso, worldCode: "JR6", startedAt: iso, moment: "", ambition: "", move: "" });
  assert.equal(weekStreak([], now), 0);
  assert.equal(weekStreak([run("2026-12-01T10:00:00Z"), run("2026-11-24T10:00:00Z")], now), 2);
  assert.equal(weekStreak([run("2026-11-25T10:00:00Z")], now), 1); // last week still counts
  assert.equal(weekStreak([run("2026-11-10T10:00:00Z")], now), 0);
});

test("reads scores an AI left in the template's brackets", () => {
  const c = parseForkCard("Your idea: Pay the boatmen\nVerdict (for fun): Ingenuity [4/5] · Plausibility [3]/5 · Divergence [2/5]")!;
  assert.deepEqual([c.ingenuity, c.plausibility, c.divergence], [4, 3, 2]);
});
