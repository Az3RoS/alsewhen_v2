"use client";

import { useState } from "react";
import type { LibraryWorld } from "@/content/types";
import { addRun, fileCard, useRuns, weekStreak, type Run } from "@/lib/almanac";
import { parseForkCard } from "@/lib/forkcard";
import { AI_FEEL, Feedback } from "@/components/Feedback";
import { sendUrl } from "@/components/WorldsBoard";

/** The player's own ledger, read from this browser. One fixed-height panel, empty or full; a skeleton until the browser is read.
 *  "Bring back a card" swaps the entries for a paste box in the same space, then the two quick questions, then the entries again. */
export function Ledger({ lib, base }: { lib: LibraryWorld[]; base: string }) {
  const loaded = useRuns();
  const pending = !loaded;
  const runs = loaded ?? [];
  const [mode, setMode] = useState<"list" | "paste" | "ask">("list");
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [asking, setAsking] = useState<Run | null>(null);
  const [stamped, setStamped] = useState<string | null>(null);
  const bar = <span className="sk" aria-hidden="true" />;
  const played = new Set(runs.map((r) => r.worldCode));
  const filed = runs.filter((r) => r.card).length;
  const recent = runs.slice(-3).reverse();
  const href = (code: string) => { const w = lib.find((x) => x.code === code); return w?.slug ? `${base}/worlds/${w.slug}/#worlds` : undefined; };
  // How the player says their games with the AI usually go, from their own answers after filing a card.
  const feels = runs.map((r) => r.feel?.ai).filter((x): x is number => x !== undefined);
  const mode_ = feels.length ? [...feels].sort((a, b) => feels.filter((x) => x === b).length - feels.filter((x) => x === a).length)[0] : undefined;
  const style = mode_ === undefined ? "Kept in this browser" : `${feels.length > 1 ? `Mostly ${AI_FEEL[mode_].toLowerCase()}` : AI_FEEL[mode_]} with your AI`;

  const save = () => {
    const card = parseForkCard(draft);
    if (!card) { setError("Paste the whole Fork Card your AI printed, first line to last."); return; }
    if (!card.code || !lib.some((w) => w.code === card.code)) { setError("This card does not name an Alse World from the library."); return; }
    // The latest run of this world without a card takes it; otherwise it becomes a run of its own.
    const open = [...runs].reverse().find((r) => r.worldCode === card.code && !r.card);
    const [moment = "", ambition = ""] = card.fork.split("·").map((x) => x.trim());
    const run = open ?? addRun({ worldCode: card.code, moment, ambition, move: "" });
    fileCard(run.id, card);
    setAsking({ ...run, card }); setMode("ask"); setDraft(""); setError("");
  };
  const fromClipboard = async () => {
    try { setDraft(await navigator.clipboard.readText()); setError(""); } catch { setError("This browser kept the clipboard closed. Paste into the box instead."); }
  };

  return (
    <div className="ledger ui ui-ledger" aria-busy={pending}>
      {pending && <span className="sr-only" role="status">Loading your ledger</span>}
      <div className="wb__head"><h3>Your ledger</h3><span className="pf__mono ledger__style">{pending ? "Kept in this browser" : style}</span></div>
      <dl className="wb__stats">
        <div><dd>{pending ? bar : <>{played.size}<small>/{lib.length}</small></>}</dd><dt>worlds played</dt></div>
        <div><dd>{pending ? bar : filed}</dd><dt>forks filed</dt></div>
        <div><dd>{pending ? bar : weekStreak(runs)}</dd><dt>weeks in a row</dt></div>
      </dl>
      {mode === "paste" ? (
        <div className="ledger__slot run__paste">
          <label className="pf__lab" htmlFor="ledger-card">Your Fork Card, as your AI printed it</label>
          <textarea id="ledger-card" className="pf__area" value={draft} onChange={(e) => setDraft(e.target.value)} aria-describedby={error ? "ledger-err" : undefined} aria-invalid={!!error} autoFocus />
          {error && <p className="run__err" id="ledger-err">{error}</p>}
          <div className="run__acts">
            <button type="button" className="pf__link" onClick={fromClipboard}>Paste from clipboard</button>
            <button type="button" className="pf__link" onClick={save}>Save the card</button>
            <button type="button" className="pf__link" onClick={() => { setMode("list"); setError(""); }}>Cancel</button>
          </div>
        </div>
      ) : mode === "ask" && asking ? (
        <div className="ledger__slot"><Feedback run={asking} onDone={() => { setStamped(asking.id); setAsking(null); setMode("list"); }} /></div>
      ) : (
      <ol className="ledger__last" aria-label="Latest entries">
        {pending ? [0, 1, 2].map((i) => (
          <li key={i} className="ledger__e" aria-hidden="true">
            <span className="sk sk--row" /><span className="sk sk--row" />
            {i === 0 && <noscript><style>{".sk{display:none}"}</style><span className="sk-nojs">Your ledger lives in this browser and needs JavaScript.</span></noscript>}
          </li>
        )) : recent.length ? recent.map((r) => (
          <li key={r.id} className={`ledger__e${stamped === r.id ? " is-stamped" : ""}`}>
            <span className="pf__mono">Alse World {r.worldCode}{r.tier && r.tier !== "casual" ? ` · ${r.tier === "heroic" ? "Heroic" : "Mythic"}` : ""} · {new Date(r.startedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span>
            <span className="run__idea">{r.card?.idea ?? `${r.moment} · ${r.ambition}`}</span>
            {r.card ? (
              <a className="link" href={sendUrl(r.card)} target="_blank" rel="noopener noreferrer" title="Opens GitHub, where your card becomes public. A person reads it for the board and the library.">Send it</a>
            ) : href(r.worldCode) && <a className="link" href={href(r.worldCode)}>File its card</a>}
          </li>
        )) : (
          <li className="wb__empty">No entries yet. Your first fork is written here the moment you open a portal.</li>
        )}
      </ol>
      )}
      <div className="ledger__bring">
        <span>Played a world? Bring its Fork Card back here.</span>
        <button type="button" className="btn btn--secondary" disabled={pending || mode !== "list"} onClick={() => { setMode("paste"); setError(""); }}>Bring back a card</button>
      </div>
    </div>
  );
}
