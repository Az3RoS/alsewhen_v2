import { test } from "node:test";
import assert from "node:assert/strict";
import { toYear, yearAt, yearDistance } from "./years.ts";

test("written years become numbers, BCE negative", () => {
  assert.equal(toYear("1666"), 1666);
  assert.equal(toYear("about 240 BCE"), -240);
  assert.equal(toYear("About 468 CE"), 468);
  assert.equal(toYear("about 468–480 CE"), 468);
});

test("the journey lands exactly on the world's year, across the CE/BCE line too", () => {
  assert.equal(yearAt(2026, 1666, yearDistance(2026, 1666)), 1666);
  assert.equal(yearAt(2026, 468, yearDistance(2026, 468)), 468);
  assert.equal(yearAt(2026, -240, yearDistance(2026, -240)), -240);
  assert.equal(yearAt(2026, -240, 2025), 1); // 1 CE …
  assert.equal(yearAt(2026, -240, 2026), -1); // … then 1 BCE: no year 0
  assert.equal(yearDistance(2026, -240), 2025 + 240);
  assert.equal(yearAt(2026, -240, 0), 2026);
});
