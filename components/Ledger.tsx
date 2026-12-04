"use client";

import type { LibraryWorld } from "@/content/types";
import { useRuns, weekStreak } from "@/lib/almanac";
import { AI_FEEL } from "@/components/Feedback";

/** The player's own ledger, read from this browser. One fixed-height panel, empty or full; a skeleton until the browser is read. */
export function Ledger({ lib, base }: { lib: LibraryWorld[]; base: string }) {
  const loaded = useRuns();
  const pending = !loaded;
  const runs = loaded ?? [];
  const bar = <span className="sk" aria-hidden="true" />;
  const played = new Set(runs.map((r) => r.worldCode));
  const filed = runs.filter((r) => r.card).length;
  const recent = runs.slice(-3).reverse();
  // How the player says their games with the AI usually go, from their own answers after filing a card.
  const feels = runs.map((r) => r.feel?.ai).filter((x): x is number => x !== undefined);
  const mode = feels.length ? [...feels].sort((a, b) => feels.filter((x) => x === b).length - feels.filter((x) => x === a).length)[0] : undefined;
  const style = mode === undefined ? "Kept in this browser" : `${feels.length > 1 ? `Mostly ${AI_FEEL[mode].toLowerCase()}` : AI_FEEL[mode]} with your AI`;
  const href = (code: string) => { const w = lib.find((x) => x.code === code); return w?.slug ? `${base}/worlds/${w.slug}/#worlds` : undefined; };
  return (
    <div className="ledger ui ui-ledger" aria-busy={pending}>
      {pending && <span className="sr-only" role="status">Loading your ledger</span>}
      <div className="wb__head"><h3>Your ledger</h3><span className="pf__mono ledger__style">{pending ? "Kept in this browser" : style}</span></div>
      <dl className="wb__stats">
        <div><dd>{pending ? bar : <>{played.size}<small>/{lib.length}</small></>}</dd><dt>worlds played</dt></div>
        <div><dd>{pending ? bar : filed}</dd><dt>forks filed</dt></div>
        <div><dd>{pending ? bar : weekStreak(runs)}</dd><dt>weeks in a row</dt></div>
      </dl>
      <ol className="ledger__last" aria-label="Latest entries">
        {pending ? [0, 1, 2].map((i) => (
          <li key={i} className="ledger__e" aria-hidden="true">
            <span className="sk sk--row" /><span className="sk sk--row" />
            {i === 0 && <noscript><style>{".sk{display:none}"}</style><span className="sk-nojs">Your ledger lives in this browser and needs JavaScript.</span></noscript>}
          </li>
        )) : recent.length ? recent.map((r) => (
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
