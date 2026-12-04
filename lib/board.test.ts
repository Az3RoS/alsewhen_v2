import { test } from "node:test";
import assert from "node:assert/strict";
import { add, check, cleanHandle, forBoard, keepWorld, remove, worldCode } from "../scripts/board.ts";
import { library } from "../content/library.ts";

const card = (over: Partial<Record<string, string>> = {}) => {
  const f = { code: "JR6", tier: "Heroic", ...over };
  return `=== ALSEWHEN · FORK CARD ===
World: Alse World ${f.code} · Pudding Lane, 1 AM (1666)
Tier: ${f.tier}
Fork: The Lord Mayor arrives · Save the City · Balanced
Your idea: Bucket chain from the river, paid in bread
Outcome: The lane stands. The baker sends you a bill.
Verdict (for fun): Ingenuity 4/5 · Plausibility 3/5 · Divergence 4/5
==============================`;
};
const body = (o: { card?: string; handle?: string; consent?: string } = {}) =>
  `### Fork Card\n\n${o.card ?? card()}\n\n### Handle to show\n\n${o.handle ?? "Ada"}\n\n### The category you are proudest of\n\nIngenious\n\n### Consent\n\n${o.consent ?? "- [X] I understand"}`;

test("a valid Heroic card makes an entry", () => {
  const r = check(body(), 7, "2027-01-09");
  assert.ok(r.ok);
  if (r.ok) assert.deepEqual(r.entry, { worldCode: "JR6", category: "ingenious", player: "Ada", idea: "Bucket chain from the river, paid in bread", outcome: "The lane stands. The baker sends you a bill.", addedOn: "2027-01-09", issue: 7 });
});
test("missing tier, unknown world, no consent are refused", () => {
  for (const b of [body({ card: card({ tier: "" }) }), body({ card: card({ code: "ZZ9" }) }), body({ consent: "- [ ] no" })])
    assert.equal(check(b, 1, "2027-01-09").ok, false);
});
test("any tier can be sent; only Heroic and Mythic take a board place", () => {
  const casual = check(body({ card: card({ tier: "Casual" }) }), 3, "2027-01-09");
  assert.ok(casual.ok);
  if (casual.ok) assert.equal(forBoard(casual.card), false);
  const heroic = check(body(), 4, "2027-01-09");
  if (heroic.ok) assert.equal(forBoard(heroic.card), true);
});
test("a kept outcome becomes a divergent world with a fresh, fixed code", () => {
  const taken = new Set(library.map((w) => w.code));
  for (const n of [1, 7, 42, 1295, 1296, 99999]) {
    const c = worldCode(n, taken);
    assert.match(c, /^[0-9A-Z]{2}[0-9]$/);
    assert.ok(!taken.has(c));
  }
  const r = check(body({ card: card({ tier: "Casual" }) }), 7, "2027-01-09");
  assert.ok(r.ok);
  if (!r.ok) return;
  const once = keepWorld([], r, taken);
  const twice = keepWorld(once, r, taken);
  assert.equal(twice.length, 1);
  assert.equal(twice[0].code, once[0].code);
  assert.deepEqual({ ...twice[0], code: "" }, { code: "", parent: "JR6", tier: "Casual", moment: "The Lord Mayor arrives", idea: "Bucket chain from the river, paid in bread", outcome: "The lane stands. The baker sends you a bill.", player: "Ada", addedOn: "2027-01-09", issue: 7 });
  const clash = new Set([...taken, worldCode(8, taken)]);
  assert.notEqual(worldCode(8, clash), worldCode(8, taken));
});
test("handles are cleaned or refused", () => {
  assert.deepEqual(cleanHandle("@**Ada** <b>L</b>"), { handle: "Ada bL/b" });
  assert.deepEqual(cleanHandle("x".repeat(40)), { handle: "x".repeat(24) });
  assert.ok("error" in cleanHandle("see https://evil.example"));
  assert.ok("error" in cleanHandle("evil.com"));
  assert.ok("error" in cleanHandle("@@"));
});
test("the same issue twice is one entry; remove drops it", () => {
  const r = check(body(), 7, "2027-01-09");
  assert.ok(r.ok);
  if (!r.ok) return;
  const twice = add(add([], r.entry), r.entry);
  assert.equal(twice.length, 1);
  assert.equal(remove(twice, 7).length, 0);
  assert.equal(remove(twice, 8).length, 1);
});
