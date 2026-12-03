"use client";

import { useEffect, useState } from "react";
import type { LibraryWorld } from "@/content/types";
import { onAlmanac, readRuns, weekStreak, type Run } from "@/lib/almanac";

/** The player's own ledger, read from this browser. One fixed-height panel, empty or full. */
export function Ledger({ lib, base }: { lib: LibraryWorld[]; base: string }) {
  const [runs, setRuns] = useState<Run[]>([]);
  useEffect(() => { const load = () => setRuns(readRuns()); load(); return onAlmanac(load); }, []);
  const played = new Set(runs.map((r) => r.worldCode));
  const filed = runs.filter((r) => r.card).length;
  const recent = runs.slice(-3).reverse();
  const href = (code: string) => { const w = lib.find((x) => x.code === code); return w?.slug ? `${base}/worlds/${w.slug}/#worlds` : undefined; };
  return (
    <div className="ledger ui ui-ledger">
      <div className="wb__head"><h3>Your ledger</h3><span className="pf__mono">Kept in this browser</span></div>
      <dl className="wb__stats">
        <div><dd>{played.size}<small>/{lib.length}</small></dd><dt>worlds played</dt></div>
        <div><dd>{filed}</dd><dt>forks filed</dt></div>
        <div><dd>{weekStreak(runs)}</dd><dt>weeks in a row</dt></div>
      </dl>
      <ol className="ledger__last" aria-label="Latest entries">
        {recent.length ? recent.map((r) => (
          <li key={r.id} className="ledger__e">
            <span className="pf__mono">Alse World {r.worldCode}{r.tier && r.tier !== "casual" ? ` · ${r.tier === "heroic" ? "Heroic" : "Mythic"}` : ""} · {new Date(r.startedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span>
            <span className="run__idea">{r.card?.idea ?? `${r.moment} · ${r.ambition}`}</span>
            {href(r.worldCode) && <a className="link" href={href(r.worldCode)}>{r.card ? "See the card" : "File its Fork Card"}</a>}
          </li>
        )) : (
          <li className="wb__empty">No entries yet. Your first fork is written here the moment you open a portal.</li>
        )}
      </ol>
    </div>
  );
}
