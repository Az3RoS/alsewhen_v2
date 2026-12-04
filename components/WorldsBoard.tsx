"use client";

import { useState } from "react";
import type { Episode, LeaderEntry, LibraryWorld } from "@/content/types";
import { addRun, fileCard, useRuns, weekStreak, type Run } from "@/lib/almanac";
import { parseForkCard, shareText, type ForkCard } from "@/lib/forkcard";
import { encodeFork } from "@/lib/forklink";
import { Diamond } from "@/components/PlayFrame";
import { REPO_URL } from "@/content";
import { Feedback } from "@/components/Feedback";

const CATEGORIES: { id: LeaderEntry["category"]; label: string; key: "ingenuity" | "plausibility" | "divergence" }[] = [
  { id: "ingenious", label: "Most ingenious", key: "ingenuity" },
  { id: "plausible", label: "Most plausible", key: "plausibility" },
  { id: "divergent", label: "Biggest divergence", key: "divergence" },
];

/** A card as the AI printed it, rebuilt from what was parsed, so the issue form can be pre-filled. */
const cardText = (c: ForkCard) => [
  "=== ALSEWHEN · FORK CARD ===", `World: ${c.world}`, `Tier: ${c.tier}`, `Fork: ${c.fork}`, `Your idea: ${c.idea}`, c.from ? `Idea from: ${c.from}` : "", `Outcome: ${c.outcome}`,
  `Verdict (for fun): Ingenuity ${c.ingenuity ?? "?"}/5 · Plausibility ${c.plausibility ?? "?"}/5 · Divergence ${c.divergence ?? "?"}/5`,
  c.turns ? `Turns: ${c.turns}` : "", "==============================",
].filter(Boolean).join("\n");
export const sendUrl = (c: ForkCard) => `${REPO_URL}/issues/new?template=fork-card.yml&title=${encodeURIComponent(`Fork Card: Alse World ${c.code}`)}&card=${encodeURIComponent(cardText(c))}`;

const dots = (n: number | null) => (n === null ? "" : "◆".repeat(n) + "◇".repeat(5 - n));

export function WorldsBoard({ ep, others, board, pageUrl }: { ep: Episode; others: LibraryWorld[]; board: LeaderEntry[]; pageUrl: string }) {
  const loaded = useRuns();
  const pending = !loaded;
  const runs = loaded ?? [];
  const bar = <span className="sk" aria-hidden="true" />;
  const [pasting, setPasting] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState<string | null>(null);
  // The run whose card was just filed: its slot asks two quick questions, then shows the card stamped.
  const [asking, setAsking] = useState<string | null>(null);
  const [stamped, setStamped] = useState<string | null>(null);

  const worldName = `Alse World ${ep.code}`;
  const played = new Set(runs.map((r) => r.worldCode));
  const filed = runs.filter((r) => r.card);
  const streak = weekStreak(runs);
  const recent = [...runs].reverse().slice(0, 1);
  const mine = filed.filter((r) => r.worldCode === ep.code);
  const best = (key: "ingenuity" | "plausibility" | "divergence") =>
    mine.reduce<Run | null>((b, r) => ((r.card![key] ?? -1) > ((b?.card?.[key]) ?? -1) ? r : b), null);

  const top = best("ingenuity") ?? best("divergence");

  // "new": a card for a game started outside this page; it becomes a run of its own.
  const save = (id: string) => {
    const card = parseForkCard(draft);
    if (!card) { setError("Paste the whole Fork Card your AI printed, first line to last."); return; }
    if (id === "new") {
      const [moment = "", ambition = ""] = card.fork.split("·").map((x) => x.trim());
      const run = addRun({ worldCode: card.code || ep.code, moment, ambition, move: "" });
      fileCard(run.id, card);
      setAsking(run.id);
    } else { fileCard(id, card); setAsking(id); }
    setPasting(null); setDraft(""); setError("");
  };
  const fromClipboard = async () => {
    try { setDraft(await navigator.clipboard.readText()); setError(""); } catch { setError("This browser kept the clipboard closed. Paste into the box instead."); }
  };
  const pasteBox = (id: string) => (
    <div className="run__paste">
      <label className="pf__lab" htmlFor={`card-${id}`}>Fork Card</label>
      <textarea id={`card-${id}`} className="pf__area" value={draft} onChange={(e) => setDraft(e.target.value)} aria-describedby={error ? `err-${id}` : undefined} aria-invalid={!!error} />
      {error && <p className="run__err" id={`err-${id}`}>{error}</p>}
      <div className="run__acts">
        <button type="button" className="pf__link" onClick={fromClipboard}>Paste from clipboard</button>
        <button type="button" className="pf__link" onClick={() => save(id)}>Save the card</button>
      </div>
    </div>
  );
  const share = async (r: Run) => {
    try { await navigator.clipboard.writeText(shareText(r.card!, worldName, pageUrl)); setCopied(r.id); } catch { setCopied(null); }
  };

  const shareFork = async (r: Run) => {
    const c = r.card!;
    const h = window.prompt("Name to show on the link (optional, up to 30 characters)", "");
    if (h === null) return;
    const scores = c.ingenuity !== null && c.plausibility !== null && c.divergence !== null ? ([c.ingenuity, c.plausibility, c.divergence] as [number, number, number]) : undefined;
    const fork = encodeFork({ code: ep.code, tier: r.tier ?? "casual", moment: r.moment, idea: c.idea, outcome: c.outcome, scores, handle: h });
    try { await navigator.clipboard.writeText(`${pageUrl}#${fork}`); setCopied("fork:" + r.id); } catch { setCopied(null); }
  };

  return (
    <div className="wb">
      <div className="wb__col ui ui-almanac" aria-busy={pending}>
        {pending && <span className="sr-only" role="status">Loading your worlds</span>}
        <div className="wb__head"><h3>My worlds</h3><span className="pf__mono">{runs.length > 1 ? `${runs.length} games kept here` : "Kept in this browser"}</span></div>
        <dl className="wb__stats">
          <div><dd>{pending ? bar : played.size}</dd><dt>worlds played</dt></div>
          <div><dd>{pending ? bar : filed.length}</dd><dt>forks filed</dt></div>
          <div><dd>{pending ? bar : streak}</dd><dt>{streak === 1 ? "week" : "weeks"} in a row</dt></div>
        </dl>
        <ol className="stamps" aria-label="Alse Worlds">
          <li className={`stamp ${played.has(ep.code) ? "is-played" : "is-open"}`}>
            <span className="stamp__code">{ep.code} · {ep.context.year}</span>
            <span className="stamp__place">{ep.context.place}</span>
            <span className="stamp__state">{pending ? bar : played.has(ep.code) ? <><Diamond size={9} /> Played</> : "Open now"}</span>
          </li>
          {others.map((w) => (
            <li key={w.code} className={`stamp ${played.has(w.code) ? "is-played" : w.status === "playable" ? "is-open" : "is-locked"}`}>
              <span className="stamp__code">{w.code} · {w.year.replace("about ", "c. ")}</span>
              <span className="stamp__place">{w.place}</span>
              <span className="stamp__state">{pending ? bar : played.has(w.code) ? <><Diamond size={9} /> Played</> : w.status === "playable" ? "Open" : "In the works"}</span>
            </li>
          ))}
        </ol>
        <div className="run-slot">
          {pending ? (
            <div className="run" aria-hidden="true">
              <span className="sk sk--row" /><span className="sk sk--row" /><span className="sk sk--row" />
              <noscript><style>{".sk{display:none}"}</style><span className="sk-nojs">Your worlds live in this browser and need JavaScript.</span></noscript>
            </div>
          ) : recent.length === 0 ? (pasting === "new" ? pasteBox("new") : (
            <div className="run">
              <p className="wb__empty">Your latest game lands here when you start a world, ready for its Fork Card.</p>
              <button type="button" className="pf__link" onClick={() => { setPasting("new"); setError(""); }}>Add a Fork Card</button>
            </div>
          )) : recent.map((r) => asking === r.id ? (
            <div key={r.id} className="run"><Feedback run={r} onDone={() => { setAsking(null); setStamped(r.id); }} /></div>
          ) : (
            <div key={r.id} className={`run${stamped === r.id ? " is-stamped" : ""}`}>
              <div className="run__top"><span className="pf__mono">Alse World {r.worldCode} · {new Date(r.startedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span><span className="run__fork">{r.moment} · {r.ambition}</span></div>
              {r.card ? (
                <div className="run__card">
                  <p className="run__idea">{r.card.idea}</p>
                  <p className="run__dots" aria-label={`Ingenuity ${r.card.ingenuity ?? "?"} of 5, divergence ${r.card.divergence ?? "?"} of 5`}><span>Ingenuity {dots(r.card.ingenuity)}</span><span>Divergence {dots(r.card.divergence)}</span></p>
                  <div className="run__acts">
                    <button type="button" className="pf__link" onClick={() => share(r)}>{copied === r.id ? "Copied" : "Copy result"}</button>
                    <button type="button" className="pf__link" onClick={() => shareFork(r)} title="Copies a link that lets someone play on from your world">{copied === "fork:" + r.id ? "Copied" : "Fork link"}</button>
                    <a className="pf__link pf__link--send" href={sendUrl(r.card)} target="_blank" rel="noopener noreferrer" title="Opens GitHub, where your card becomes public. A person reads it for the board and the library.">Send it</a>
                  </div>
                </div>
              ) : pasting === r.id ? pasteBox(r.id) : (
                <button type="button" className="pf__link" onClick={() => { setPasting(r.id); setError(""); }}>Add my Fork Card</button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="wb__col ui ui-board">
        <div className="wb__head"><h3>Leaderboard</h3><span className="pf__mono">{worldName}</span></div>
        {pending ? (
          <div className="board__row board__row--you" aria-hidden="true"><span className="board__rank">You</span><span className="board__idea"><span className="sk" style={{ width: "60%" }} /></span></div>
        ) : top?.card ? (
          <div className="board__row board__row--you"><span className="board__rank">You</span><span className="board__idea">{top.card.idea}</span><span className="board__score">{dots(top.card.ingenuity)}</span></div>
        ) : (
          <div className="board__row board__row--you is-empty"><span className="board__rank">You</span><span className="board__idea">Your best fork shows here once you file a card.</span></div>
        )}
        <ol className="board">
          {CATEGORIES.map((c) => {
            const entries = board.filter((e) => e.worldCode === ep.code && e.category === c.id);
            return (
              <li key={c.id} className="board__cat">
                <span className="board__label">{c.label}</span>
                <div className="board__entries">
                {entries.length ? entries.slice(0, 3).map((e, i) => (
                  <div key={e.player + i} className="board__row"><span className="board__rank">{i + 1}</span><span className="board__who">{e.player}</span><span className="board__idea">{e.idea}</span></div>
                )) : (
                  <div className="board__row board__row--open"><span className="board__rank"><Diamond size={9} /></span><span className="board__idea">Open</span></div>
                )}
                </div>
              </li>
            );
          })}
        </ol>
        <p className="wb__note">Only Heroic and Mythic cards that players sent in are shown, with the handle they chose; the best outcomes of any tier become divergent worlds in the library. A person reads each one first, and each place goes to the first checked card that beats it; the AI's own scores never decide. <a className="link" href={`${REPO_URL}/issues/new?template=fork-card.yml`} target="_blank" rel="noopener noreferrer">Send a card</a> (opens GitHub, where it becomes public). To have yours removed, comment on its issue or open a new one.</p>
      </div>
    </div>
  );
}
