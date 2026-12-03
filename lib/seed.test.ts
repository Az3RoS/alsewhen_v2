import { test } from "node:test";
import assert from "node:assert/strict";
import { greatFire as ep } from "../content/episodes/great-fire-of-london-1666.ts";
import { buildSeed, defaultConfig, tiersOf } from "./seed.ts";
import { parseForkCard } from "./forkcard.ts";

const url = "https://example.test/worlds/x/";
const base = { ...defaultConfig(ep), anachronism: true, permadeath: false, tone: "chaotic" as const };

test("Casual keeps the player's choices and asks for the ambition", () => {
  const s = buildSeed(ep, base, url);
  assert.match(s, /Ambition: /);
  assert.match(s, /smartphone/);
  assert.doesNotMatch(s, /Permadeath/);
  assert.match(s, /^Tier: Casual$/m);
});

test("Heroic states the goal, keeps the fixed facts and forces permadeath without anachronism", () => {
  const s = buildSeed(ep, { ...base, tier: "heroic" }, url);
  assert.match(s, /Goal \(met or missed, nothing between\)/);
  for (const f of ep.heroic!.fixedFacts) assert.ok(s.includes(f));
  for (const o of ep.heroic!.opposition) assert.ok(s.includes(o));
  assert.match(s, /Permadeath/);
  assert.doesNotMatch(s, /smartphone|Ambition: /);
  assert.match(s, /^Tier: Heroic$/m);
});

test("Mythic locks the moment, Realism and one try, and follows the fork forward", () => {
  const s = buildSeed(ep, { ...base, tier: "mythic", momentId: "spark" }, url);
  const mayor = ep.moments.find((m) => m.id === ep.mythic!.momentId)!;
  assert.ok(s.includes(`Moment: ${mayor.day}`) && s.includes(mayor.scene!));
  assert.match(s, /Tone: Realism/);
  assert.match(s, /One try/);
  assert.ok(s.includes(`forward to ${ep.mythic!.until}`));
  assert.match(s, /^Tier: Mythic$/m);
});

test("the referee rule survives every tier", () => {
  for (const tier of tiersOf(ep)) assert.match(buildSeed(ep, { ...base, tier }, url), /NEVER suggest solutions/);
});

test("a card's tier line is read back", () => {
  const card = parseForkCard("World: Alse World JR6 · Pudding Lane (1666)\nTier: Heroic\nYour idea: Pay the boatmen in bread\nOutcome: The river front stands.");
  assert.equal(card?.tier, "Heroic");
});

test("every seed rules out scapegoating and tells Mythic to separate the record from the fork", () => {
  assert.match(buildSeed(ep, base, url), /Blaming or turning a crowd against a group of people never helps/);
  assert.match(buildSeed(ep, { ...base, tier: "mythic" }, url), /really happened anyway, say so/);
});
