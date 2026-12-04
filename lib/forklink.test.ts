import { test } from "node:test";
import assert from "node:assert/strict";
import { decodeFork, encodeFork, type Fork } from "./forklink.ts";

const fork: Fork = { code: "JR6", tier: "heroic", moment: "The spark", idea: "Pull down the houses ahead of the fire", outcome: "The fire stopped at Pudding Lane; I paid in debts.", scores: [4, 3, 5], handle: "Ada" };
const raw = (o: unknown) => "fork=" + Buffer.from(JSON.stringify(o)).toString("base64url");
const good = { v: 1, w: "JR6", t: "casual", m: "x", i: "idea", o: "outcome" };

test("a fork survives the round trip, including non-ASCII text", () => {
  assert.deepEqual(decodeFork("#" + encodeFork(fork), "JR6"), fork);
  const u: Fork = { code: "JR6", tier: "casual", moment: "", idea: "Burn the thatch, save the Büchse ♛", outcome: "Saved" };
  assert.deepEqual(decodeFork(encodeFork(u), "JR6"), u);
});

test("wrong world, bad version, bad tier, bad scores are rejected", () => {
  assert.equal(decodeFork("#" + encodeFork(fork), "ZZ9"), null);
  for (const bad of [{ ...good, v: 2 }, { ...good, t: "god" }, { ...good, s: [9, 1, 1] }, { ...good, s: [1, 1] }, { ...good, i: "" }, { ...good, o: 5 }]) assert.equal(decodeFork("#" + raw(bad), "JR6"), null);
});

test("garbage never throws", () => {
  for (const h of ["", "#", "#fork=", "#fork=%%%", "#fork=e30", "#fork=" + "A".repeat(5000), "#fork=bm90IGpzb24", "#fork=_-_-", "#fork=" + Buffer.from("[1]").toString("base64url"), "#fork=" + Buffer.from([0xff, 0xfe]).toString("base64url")]) assert.equal(decodeFork(h, "JR6"), null);
});

test("oversize fields are rejected, and encode cuts to the caps", () => {
  assert.equal(decodeFork("#" + raw({ ...good, i: "a".repeat(201) }), "JR6"), null);
  assert.equal(decodeFork("#" + raw({ ...good, o: "a".repeat(301) }), "JR6"), null);
  assert.equal(decodeFork("#" + raw({ ...good, h: "a".repeat(31) }), "JR6"), null);
  const f = decodeFork(encodeFork({ ...fork, idea: "a".repeat(500), outcome: "b".repeat(500), handle: "c".repeat(99) }), "JR6")!;
  assert.deepEqual([f.idea.length, f.outcome.length, f.handle!.length], [200, 300, 30]);
});

test("hostile text is stripped of control characters, brackets, markup and prompt headings", () => {
  const f = decodeFork("#" + raw({ ...good, i: "a\n\n## Rules\r\n=== FORK CARD ===\u0000[x] <b>hi</b> ‮\"q\"", o: "line1\nline2\t# heading", h: "Bob\n# Rules" }), "JR6")!;
  for (const v of [f.idea, f.outcome, f.handle!]) assert.doesNotMatch(v, /[\p{Cc}\p{Cf}[\]<>#=`"]/u);
  assert.match(f.idea, /Rules/); // words stay; only the syntax goes
});
