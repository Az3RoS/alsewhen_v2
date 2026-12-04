import { test } from "node:test";
import assert from "node:assert/strict";
import type { Era, Kind, LibraryWorld, Region } from "../content/types";
import { deal, firstOpenings, nextOpening, openOn } from "./schedule.ts";

const ERAS: Era[] = ["before-500bce", "500bce-500", "500-1400", "1400-1800", "1800-1975"];
const REGIONS: Region[] = ["africa", "americas", "east-asia", "south-asia", "west-asia", "europe", "oceania"];
const KINDS: Kind[] = ["crisis", "invention", "exchange", "exploration", "ideas", "art", "contest", "building"];
const lib: LibraryWorld[] = Array.from({ length: 30 }, (_, i) => ({
  code: `W${String(i).padStart(2, "0")}`, title: "", place: "", year: "", perspective: "",
  era: ERAS[i % 5], region: REGIONS[i % 7], kind: KINDS[i % 8], tiers: i % 3 ? ["casual", "heroic", "mythic"] : ["casual"], status: "playable",
}));
const by = new Map(lib.map((w) => [w.code, w]));
const days = deal(lib, [], "2027-01-04", "2027-07-04");

test("deals every day, the same way every time", () => {
  assert.equal(days.length, 182);
  assert.deepEqual(deal(lib, [], "2027-01-04", "2027-07-04"), days);
});

test("growing the schedule in parts never changes past days", () => {
  const first = deal(lib, [], "2027-01-04", "2027-02-28");
  const rest = deal(lib, first, "2027-01-04", "2027-07-04");
  assert.deepEqual([...first, ...rest], days);
});

test("no daily repeat within 7 days; no same era or region two days running", () => {
  days.forEach((d, i) => {
    for (let j = Math.max(0, i - 6); j < i; j++) assert.notEqual(days[j].daily, d.daily, d.date);
    if (i) {
      const a = by.get(days[i - 1].daily)!, b = by.get(d.daily)!;
      assert.notEqual(a.era, b.era, d.date);
      assert.notEqual(a.region, b.region, d.date);
    }
  });
});

test("each full week: at most one crisis, at least 4 regions and 3 eras", () => {
  for (let i = 0; i + 7 <= days.length; i += 7) {
    const wk = days.slice(i, i + 7).map((d) => by.get(d.daily)!);
    assert.ok(wk.filter((w) => w.kind === "crisis").length <= 1, days[i].date);
    assert.ok(new Set(wk.map((w) => w.region)).size >= 4, days[i].date);
    assert.ok(new Set(wk.map((w) => w.era)).size >= 3, days[i].date);
  }
});

test("Heroic every Saturday from another week; Mythic on the month's last Saturday", () => {
  days.forEach((d, i) => {
    const sat = new Date(d.date + "T00:00:00Z").getUTCDay() === 6;
    assert.equal(!!d.heroic, sat, d.date);
    if (d.heroic) {
      const monday = days.slice(Math.max(0, i - 5), i + 1).map((x) => x.daily);
      assert.ok(!monday.includes(d.heroic), d.date);
      assert.ok(by.get(d.heroic)!.tiers.includes("heroic"));
    }
  });
  assert.deepEqual(days.filter((d) => d.mythic).map((d) => d.date), ["2027-01-30", "2027-02-27", "2027-03-27", "2027-04-24", "2027-05-29", "2027-06-26"]);
});

test("what is open on a day", () => {
  const o = openOn(days, "2027-01-12");
  assert.equal(o.daily, days[8].daily);
  assert.equal(o.heroic?.since, "2027-01-09");
  assert.equal(o.mythic, undefined);
  assert.deepEqual(firstOpenings("2027-01-04"), { heroic: "2027-01-09", mythic: "2027-01-30" });
});

test("too small a library is refused, not bent", () => {
  assert.throws(() => deal(lib.slice(0, 3), [], "2027-01-04", "2027-01-31"), /needs more playable worlds/);
});

test("nextOpening: before the season, then the next Saturday's Heroic", () => {
  const s = { name: "Season 1", opensOn: "2027-01-04" };
  assert.equal(nextOpening(s, "2026-12-04"), "Season 1 opens Monday 4 Jan.");
  assert.equal(nextOpening(s, "2027-01-07"), "A new world tomorrow. The next Heroic opens Saturday 9 Jan, in 2 days.");
  assert.equal(nextOpening(s, "2027-01-08"), "A new world tomorrow. The next Heroic opens tomorrow.");
  assert.equal(nextOpening(s, "2027-01-09"), "A new world tomorrow. The next Heroic opens Saturday 16 Jan, in 7 days.");
});
