import type { Tier } from "../content/types";

/** A fork shared as a link: the part of a Fork Card another player starts from. */
export interface Fork {
  code: string;
  tier: Tier;
  moment: string;
  idea: string;
  outcome: string;
  /** Ingenuity, plausibility, divergence (0-5), when the card had them. */
  scores?: [number, number, number];
  handle?: string;
}

export const CAP = { idea: 200, outcome: 300, handle: 30, moment: 80 } as const;
const MAX_FRAGMENT = 2000;
const TIERS: Tier[] = ["casual", "heroic", "mythic"];

// The fragment never reaches a server, but its text reaches a referee prompt: keep plain words only.
const clean = (s: string) =>
  s.replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, " ").replace(/[[\]<>{}`"#=*_\\|~]/g, " ").replace(/\s+/g, " ").trim();

const toB64 = (s: string) => {
  let bin = "";
  for (const b of new TextEncoder().encode(s)) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};
const fromB64 = (s: string) => {
  const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
  return new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
};

/** "fork=…" for the end of a URL after "#". Long text is cut to the caps. */
export function encodeFork(f: Fork): string {
  const cut = (s: string, n: number) => clean(s).slice(0, n).trim();
  const p = {
    v: 1, w: f.code, t: f.tier, m: cut(f.moment, CAP.moment), i: cut(f.idea, CAP.idea), o: cut(f.outcome, CAP.outcome),
    ...(f.scores ? { s: f.scores } : {}), ...(f.handle?.trim() ? { h: cut(f.handle, CAP.handle) } : {}),
  };
  return `fork=${toB64(JSON.stringify(p))}`;
}

/** Reads `location.hash` (with or without "#"). Untrusted input: returns null, never throws. */
export function decodeFork(hash: string, code: string): Fork | null {
  try {
    const m = hash.match(/^#?(?:.*&)?fork=([A-Za-z0-9_-]+)/);
    if (!m || m[1].length > MAX_FRAGMENT) return null;
    const p = JSON.parse(fromB64(m[1])) as Record<string, unknown>;
    if (!p || typeof p !== "object" || p.v !== 1 || p.w !== code || !TIERS.includes(p.t as Tier)) return null;
    const text = (k: string, cap: number, need: boolean) => {
      const v = p[k];
      if (v === undefined && !need) return "";
      if (typeof v !== "string" || v.length > cap) throw new Error("bad");
      const c = clean(v);
      if (need && !c) throw new Error("bad");
      return c;
    };
    const fork: Fork = {
      code, tier: p.t as Tier, moment: text("m", CAP.moment, false), idea: text("i", CAP.idea, true), outcome: text("o", CAP.outcome, true),
    };
    if (p.s !== undefined) {
      const s = p.s;
      if (!Array.isArray(s) || s.length !== 3 || !s.every((n) => Number.isInteger(n) && n >= 0 && n <= 5)) return null;
      fork.scores = s as [number, number, number];
    }
    const handle = text("h", CAP.handle, false);
    if (handle) fork.handle = handle;
    return fork;
  } catch {
    return null;
  }
}
