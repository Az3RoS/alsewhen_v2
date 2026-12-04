import { useEffect, useState } from "react";
import type { ForkCard } from "./forkcard";

/** One game a player started, kept in their own browser. Nothing leaves the device. */
export interface Run {
  id: string;
  worldCode: string;
  /** "casual" when missing: runs from before tiers. */
  tier?: import("../content/types").Tier;
  startedAt: string; // ISO
  moment: string;
  ambition: string;
  move: string;
  card?: ForkCard;
  /** The player's own answers after filing a card: indexes into AI_FEEL and FUN (components/Feedback.tsx). */
  feel?: { ai?: number; fun?: number };
}

const KEY = "alsewhen:almanac";
const EVENT = "alsewhen:almanac";

export function readRuns(): Run[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

function write(runs: Run[]) {
  try { localStorage.setItem(KEY, JSON.stringify(runs.slice(-200))); } catch { /* storage full or blocked */ }
  window.dispatchEvent(new Event(EVENT));
}

export function addRun(r: Omit<Run, "id" | "startedAt">): Run {
  const run: Run = { ...r, id: Math.random().toString(36).slice(2, 10), startedAt: new Date().toISOString() };
  write([...readRuns(), run]);
  return run;
}

export function fileCard(id: string, card: ForkCard) {
  write(readRuns().map((r) => (r.id === id ? { ...r, card } : r)));
}

export function rateRun(id: string, feel: Run["feel"]) {
  write(readRuns().map((r) => (r.id === id ? { ...r, feel: { ...r.feel, ...feel } } : r)));
}

export function onAlmanac(fn: () => void): () => void {
  const h = () => fn();
  window.addEventListener(EVENT, h);
  window.addEventListener("storage", h);
  return () => { window.removeEventListener(EVENT, h); window.removeEventListener("storage", h); };
}

/** The player's runs, or undefined until this browser is read (server and first render): show a skeleton, never "nothing played". */
export function useRuns(): Run[] | undefined {
  const [runs, setRuns] = useState<Run[]>();
  useEffect(() => { const load = () => setRuns(readRuns()); load(); return onAlmanac(load); }, []);
  return runs;
}

/** Consecutive ISO weeks, ending this week or last, with at least one game started. */
export function weekStreak(runs: Run[], now = new Date()): number {
  const week = (d: Date) => {
    const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
    t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7));
    return Math.floor(t.getTime() / 6048e5);
  };
  const weeks = new Set(runs.map((r) => week(new Date(r.startedAt))));
  let w = week(now);
  if (!weeks.has(w)) w -= 1;
  let n = 0;
  while (weeks.has(w)) { n++; w--; }
  return n;
}
