import type { LibraryWorld } from "../content/types";

/** One day of the season: the daily Casual world, plus the Heroic (Saturdays) and Mythic (last Saturday) that open that day. */
export interface Day { date: string; daily: string; heroic?: string; mythic?: string }

const DAY = 864e5;
const iso = (t: number) => new Date(t).toISOString().slice(0, 10);
const time = (d: string) => Date.parse(d + "T00:00:00Z");
const weekday = (d: string) => new Date(time(d)).getUTCDay(); // 0 Sunday … 6 Saturday
const monday = (d: string) => iso(time(d) - ((weekday(d) + 6) % 7) * DAY);
const lastSaturday = (d: string) => weekday(d) === 6 && new Date(time(d) + 7 * DAY).getUTCMonth() !== new Date(time(d)).getUTCMonth();
/** A fixed tie-break per date and world, so every build deals the same schedule. */
function jitter(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return (h >>> 0) / 2 ** 32;
}

/**
 * Deals days after the last one in `past`, up to and including `until`. Past days never change, so a schedule
 * only ever grows. Hard rules: no daily world twice within 7 days; never the same era or region two days running;
 * at most one crisis world a week (Monday to Sunday). Among the rest, the world rested longest wins, with a nudge
 * towards regions the week has not had yet. Throws if the library is too small to keep the rules.
 */
export function deal(lib: LibraryWorld[], past: Day[], from: string, until: string): Day[] {
  const pool = lib.filter((w) => w.status === "playable");
  const byCode = new Map(pool.map((w) => [w.code, w]));
  const days = [...past];
  const last = (key: "daily" | "heroic" | "mythic", code: string) => {
    for (let i = days.length - 1; i >= 0; i--) if (days[i][key] === code) return time(days[i].date);
    return -Infinity;
  };
  let t = days.length ? time(days[days.length - 1].date) + DAY : time(from);
  for (; t <= time(until); t += DAY) {
    const date = iso(t), wk = monday(date);
    const prev = days.length ? byCode.get(days[days.length - 1].daily) : undefined;
    const week = days.filter((d) => d.date >= wk).map((d) => byCode.get(d.daily)).filter((w): w is LibraryWorld => !!w);
    const ok = pool.filter((w) =>
      t - last("daily", w.code) >= 7 * DAY &&
      (!prev || (w.era !== prev.era && w.region !== prev.region)) &&
      !(w.kind === "crisis" && week.some((x) => x.kind === "crisis")));
    if (!ok.length) throw new Error(`No world fits ${date}: the library needs more playable worlds across eras and regions (${pool.length} now).`);
    const score = (w: LibraryWorld) => Math.min(t - last("daily", w.code), 400 * DAY) / DAY + (week.some((x) => x.region === w.region) ? 0 : 3) + jitter(date + w.code);
    const daily = ok.reduce((a, b) => (score(b) > score(a) ? b : a)).code;
    const day: Day = { date, daily };
    const rested = (key: "heroic" | "mythic") => (w: LibraryWorld) => (t - last(key, w.code)) / DAY + jitter(key + date + w.code);
    if (weekday(date) === 6) {
      // Heroic: a world from another week, never one of this week's dailies.
      const thisWeek = new Set([...week.map((w) => w.code), daily]);
      const h = pool.filter((w) => w.tiers.includes("heroic") && !thisWeek.has(w.code));
      if (h.length) day.heroic = h.reduce((a, b) => (rested("heroic")(b) > rested("heroic")(a) ? b : a)).code;
      if (lastSaturday(date)) {
        const m = pool.filter((w) => w.tiers.includes("mythic") && w.code !== day.heroic && w.code !== daily);
        if (m.length) day.mythic = m.reduce((a, b) => (rested("mythic")(b) > rested("mythic")(a) ? b : a)).code;
      }
    }
    days.push(day);
  }
  return days.slice(past.length);
}

/** What is open on a date: today's daily, the latest Heroic and the latest Mythic (each stays until the next). */
export function openOn(days: Day[], date: string) {
  const upTo = days.filter((d) => d.date <= date);
  const find = (k: "heroic" | "mythic") => [...upTo].reverse().find((d) => d[k]);
  const h = find("heroic"), m = find("mythic");
  return {
    daily: days.find((d) => d.date === date)?.daily,
    heroic: h && { code: h.heroic!, since: h.date },
    mythic: m && { code: m.mythic!, since: m.date },
  };
}

/** The first Saturday, and the first last-Saturday-of-a-month, on or after a date. */
export function firstOpenings(from: string) {
  let heroic = "", mythic = "";
  for (let t = time(from); !mythic; t += DAY) {
    const d = iso(t);
    if (weekday(d) === 6 && !heroic) heroic = d;
    if (lastSaturday(d)) mythic = d;
  }
  return { heroic, mythic };
}

const fmtDay = (d: string) => new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "short" });

/** One line on what opens next, by the season's rules (shown after a card is filed). */
export function nextOpening(season: { name: string; opensOn: string }, today = new Date().toISOString().slice(0, 10)): string {
  if (today < season.opensOn) return `${season.name} opens ${fmtDay(season.opensOn)}.`;
  const { heroic } = firstOpenings(iso(time(today) + DAY));
  const n = Math.round((time(heroic) - time(today)) / DAY);
  return `A new world tomorrow. The next Heroic opens ${n === 1 ? "tomorrow" : `${fmtDay(heroic)}, in ${n} days`}.`;
}
