"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Episode, Piece, Tier, Tone } from "@/content/types";
import { TIER_LABEL, TONES, applyTier, buildSeed, defaultConfig, tiersOf, type ForkConfig } from "@/lib/seed";
import { Marks } from "@/components/Marks";
import { addRun } from "@/lib/almanac";
import { decodeFork } from "@/lib/forklink";

import { PortalButton } from "@/components/Portal";

const GLYPH: Record<Piece | "pawn", string> = { queen: "♛", rook: "♜", bishop: "♝", knight: "♞", pawn: "♟" };
const PIECE_NAME: Record<Piece | "pawn", string> = { queen: "Queen", rook: "Rook", bishop: "Bishop", knight: "Knight", pawn: "Your own move" };

// ChatGPT and Claude accept a prompt in the address; Gemini and Copilot get the copied seed pasted.
const PROVIDERS = [
  { name: "ChatGPT", href: (q: string) => `https://chatgpt.com/?q=${encodeURIComponent(q)}`, prefill: true },
  { name: "Claude", href: (q: string) => `https://claude.ai/new?q=${encodeURIComponent(q)}`, prefill: true },
  { name: "Gemini", href: () => "https://gemini.google.com/app", prefill: false },
  { name: "Copilot", href: () => "https://copilot.microsoft.com/", prefill: false },
];

export const Diamond = ({ size = 10 }: { size?: number }) => (
  <svg className="dmd" width={size} height={size} viewBox="0 0 10 10" aria-hidden="true"><path d="M5 0.6 9.4 5 5 9.4 0.6 5z" fill="currentColor" /></svg>
);

type Pick = number | "own" | null;

export function PlayFrame({ ep, pageUrl }: { ep: Episode; pageUrl: string }) {
  const [cfg, setCfg] = useState<ForkConfig>(() => defaultConfig(ep));
  const [pick, setPick] = useState<Pick>(null);
  const [launch, setLaunch] = useState<null | { copied: boolean }>(null);
  const seedRef = useRef<HTMLTextAreaElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const pieceRef = useRef<HTMLSpanElement>(null);
  const lastPos = useRef<{ x: number; y: number } | null>(null);
  const key = `alsewhen:${ep.code}:draft`;

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const saved = JSON.parse(raw) as Partial<ForkConfig> & { pick?: Pick };
        setCfg((c) => ({ ...c, ...saved }));
        if (saved.pick !== undefined) setPick(saved.pick);
      }
      // A link from the hub opens a tier: /worlds/<slug>/?tier=heroic
      const t = new URLSearchParams(location.search).get("tier") as Tier | null;
      if (t && tiersOf(ep).includes(t)) { setCfg((c) => ({ ...c, tier: t })); setPick(t === "mythic" ? "own" : null); }
      // A fork link: /worlds/<slug>/#fork=... starts this run from another player's outcome
      const from = decodeFork(location.hash, ep.code);
      if (from) setCfg((c) => ({ ...c, from }));
    } catch { /* storage unavailable */ }
  }, [key, ep]);
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify({ ...cfg, from: undefined, pick })); } catch { /* ignore */ }
  }, [cfg, pick, key]);
  useEffect(() => { if (launch && !launch.copied) seedRef.current?.select(); }, [launch]);

  const set = (p: Partial<ForkConfig>) => { setCfg((c) => ({ ...c, ...p })); setLaunch(null); };
  const tiers = tiersOf(ep);
  const eff = applyTier(ep, cfg); // what the tier locks
  const tier = eff.tier;
  const goal = tier === "heroic" ? ep.heroic!.goal : tier === "mythic" ? ep.mythic!.goal : null;
  const open = (p: Piece) => tier === "casual" || (tier === "heroic" && ep.heroic!.pieces.includes(p));
  const moment = ep.moments.find((m) => m.id === eff.momentId) ?? ep.moments[0];
  const at = ep.moments.indexOf(moment);
  const moves = moment.moves ?? [];
  const ambition = ep.ambitions.find((a) => a.id === cfg.ambitionId) ?? ep.ambitions[0];
  const own = pick === "own" || tier === "mythic";
  const chosen = !own && typeof pick === "number" && moves[pick] && open(moves[pick].piece) ? moves[pick] : null;
  const piece: Piece | "pawn" | null = chosen ? chosen.piece : own ? "pawn" : null;
  const pickTier = (t: Tier) => { set({ tier: t, move: "" }); setPick(t === "mythic" ? "own" : null); lastPos.current = null; };

  const pickMoment = (id: string) => { set({ momentId: id, move: "" }); setPick(null); lastPos.current = null; };
  const pickMove = (i: number) => { setPick(i); set({ move: moves[i].text }); };
  const pickOwn = () => { setPick("own"); set({ move: "" }); };
  const pickAmbition = (id: string) => {
    const a = ep.ambitions.find((x) => x.id === id)!;
    set({ ambitionId: id, ...(a.requiresTone ? { tone: a.requiresTone } : {}) });
  };
  const pickTone = (t: Tone) =>
    set({
      tone: t,
      ambitionId: ambition.requiresTone && ambition.requiresTone !== t ? (ep.ambitions.find((a) => a.default) ?? ep.ambitions[0]).id : cfg.ambitionId,
    });

  // The piece travels to the chosen square: a knight jumps in an L, the others slide straight.
  useLayoutEffect(() => {
    const board = boardRef.current, el = pieceRef.current;
    if (!board || !el || !chosen) return;
    const sq = board.querySelector<HTMLElement>(`[data-sq="${pick}"]`);
    if (!sq) return;
    const to = { x: sq.offsetLeft + sq.offsetWidth - 46, y: sq.offsetTop + 10 };
    const from = lastPos.current ?? { x: to.x, y: to.y - 48 };
    el.style.transform = `translate(${to.x}px, ${to.y}px)`;
    lastPos.current = to;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !el.animate) return;
    const t = (p: { x: number; y: number }, s = 1) => `translate(${p.x}px, ${p.y}px) scale(${s})`;
    const frames = chosen?.piece === "knight"
      ? [{ transform: t(from) }, { transform: t({ x: to.x, y: from.y }, 1.25), offset: 0.55 }, { transform: t(to) }]
      : [{ transform: t(from) }, { transform: t({ x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 }, 1.25), offset: 0.5 }, { transform: t(to) }];
    el.animate(frames, { duration: 520, easing: "cubic-bezier(.2,.8,.2,1)" });
  }, [pick, chosen?.piece]);

  const clearFork = () => { set({ from: undefined }); try { history.replaceState(null, "", location.pathname + location.search); } catch { /* ignore */ } };
  const seed = () => buildSeed(ep, eff, pageUrl);
  const start = async () => {
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(seed()); copied = true; }
    } catch { copied = false; }
    addRun({ worldCode: ep.code, tier, moment: moment.title, ambition: goal ? `${TIER_LABEL[tier]} goal` : ambition.label, move: cfg.move.trim() });
    setLaunch({ copied });
    return copied;
  };

  return (
    <figure className="pf ui ui-play">
      <div className="pf__list">
        <div className="pf__tiers" role="radiogroup" aria-label="Difficulty">
          {(["casual", "heroic", "mythic"] as Tier[]).map((t, i) => (
            <button key={t} type="button" role="radio" aria-checked={tier === t} disabled={!tiers.includes(t)} className="pf__tier" onClick={() => pickTier(t)}>
              <Marks n={i + 1} /><span>{TIER_LABEL[t]}</span>{!tiers.includes(t) && <small>Not written yet</small>}
            </button>
          ))}
        </div>
        <ol className="pf__rows">
          {ep.moments.map((m, i) => {
            const cls = ["pf__row", m.id === moment.id && "is-sel", i > at && "is-after", i < at && "is-before", !m.forkable && "is-end"].filter(Boolean).join(" ");
            return (
              <li key={m.id} className={cls}>
                <span className="pf__node" aria-hidden="true" />
                <button type="button" className="pf__btn" disabled={!m.forkable || (tier === "mythic" && m.id !== moment.id)} aria-pressed={m.forkable ? m.id === moment.id : undefined} onClick={() => pickMoment(m.id)}>
                  <span className="pf__when">{m.day}{m.time ? `, ${m.time}` : ""}</span>
                  <span className="pf__title">{m.title}</span>
                  <span className="pf__sub">{m.detail}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="pf__open">
        <div className="pf__field">
          {cfg.from ? (
            <div className="pf__from" id="amb-l" title={cfg.from.outcome}>
              <span>Playing on from {cfg.from.handle || "another player"}&apos;s world: {cfg.from.outcome}</span>
              <button type="button" className="pf__link" onClick={clearFork}>Back to the record</button>
            </div>
          ) : <span className="pf__lab" id="amb-l">{goal ? `Your ${TIER_LABEL[tier]} goal` : "Your ambition"}</span>}
          {goal ? <p className="pf__goal">{goal}</p> : (
          <div className="pf__chips" role="radiogroup" aria-label="Your ambition">
            {ep.ambitions.map((a) => (
              <button key={a.id} type="button" role="radio" aria-checked={a.id === ambition.id} className="pf__chip" onClick={() => pickAmbition(a.id)}>
                {a.label}
              </button>
            ))}
          </div>
          )}
        </div>

        <div className="pf__field">
          <span className="pf__lab" id="move-l">Your opening move at {moment.title.toLowerCase()}</span>
          {launch && !launch.copied ? (
            <textarea ref={seedRef} className="pf__seed" readOnly aria-label="Your seed, ready to copy" value={seed()} onFocus={(e) => e.currentTarget.select()} />
          ) : own ? (
            <div className="ownbox">
              <label className="pf__lab" htmlFor="move">Your own move</label>
              <ul className="pf__kit" aria-label="You carry">
                {ep.kit.map((k) => <li key={k}>{k}</li>)}
                {cfg.anachronism && <li>{ep.anachronism.label}</li>}
              </ul>
              <textarea id="move" className="pf__area" maxLength={500} value={cfg.move} onChange={(e) => set({ move: e.target.value })} />
            </div>
          ) : (
          <div className="board" ref={boardRef} role="radiogroup" aria-labelledby="move-l">
            {moves.map((mv, i) => (
              <button key={mv.text} type="button" role="radio" aria-checked={chosen === mv} disabled={!open(mv.piece)} data-sq={i} className="sq" onClick={() => pickMove(i)}>
                <span className="sq__piece" aria-hidden="true">{GLYPH[mv.piece]}</span>
                <span className="sq__name">{PIECE_NAME[mv.piece]}{open(mv.piece) ? "" : " · closed"}</span>
                <span className="sq__text">{mv.text}</span>
              </button>
            ))}
            <span ref={pieceRef} className={`token${chosen ? " is-on" : ""}`} aria-hidden="true">{piece ? GLYPH[piece] : ""}</span>
          </div>
          )}
          {tier === "mythic" ? (
            <span className="own is-fixed"><span className="sq__piece" aria-hidden="true">{GLYPH.pawn}</span> Mythic: your own move, one try</span>
          ) : pick === "own" ? (
            <button type="button" className="own" onClick={() => { setPick(null); set({ move: "" }); lastPos.current = null; }}>
              <span className="sq__piece" aria-hidden="true">{GLYPH.knight}</span> Choose from the board
            </button>
          ) : (
            <button type="button" className="own" onClick={pickOwn}>
              <span className="sq__piece" aria-hidden="true">{GLYPH.pawn}</span> Play your own move
            </button>
          )}
        </div>

        <div className="pf__field">
          <span className="pf__lab" id="rules-l">Rules</span>
          <div className="pf__chips" role="group" aria-labelledby="rules-l">
            {TONES.filter((t) => ep.allowedTones.includes(t.id)).map((t) => (
              <button key={t.id} type="button" className="pf__chip" aria-pressed={eff.tone === t.id} disabled={tier === "mythic"} onClick={() => pickTone(t.id)}>{t.label}</button>
            ))}
            <button type="button" className="pf__chip" aria-pressed={eff.anachronism} disabled={tier !== "casual"} onClick={() => set({ anachronism: !cfg.anachronism })}>{ep.anachronism.label}</button>
            <button type="button" className="pf__chip" aria-pressed={eff.permadeath} disabled={tier !== "casual"} onClick={() => set({ permadeath: !cfg.permadeath })}>Permadeath</button>
          </div>
        </div>

        {launch ? (
          <p className="line line--go">
            <span className="pf__lab">Open</span>
            {PROVIDERS.map((p) => <a key={p.name} className="link" href={p.href(seed())} target="_blank" rel="noopener noreferrer">{p.name}{p.prefill ? "" : " (paste)"}</a>)}
          </p>
        ) : (
        <p className="line" aria-live="polite">
          <span className="pf__lab">Your line</span>
          <span>1. {moment.title}</span>
          <span>2. {goal ? `${TIER_LABEL[tier]} goal` : ambition.label}</span>
          <span>3. {piece ? `${GLYPH[piece]} ` : ""}{cfg.move.trim() || "your move, played in the game"}</span>
        </p>
        )}

        <div className="pf__go">
          <PortalButton hold={tier !== "casual"} to={{ code: ep.code, year: ep.context.year, day: moment.day, time: moment.time, place: ep.context.place, region: ep.context.region, role: ep.context.perspective }} onCommit={start} />
          <span className="pf__status" role="status">{launch ? (launch.copied ? "Seed copied. Paste it into your AI." : "Copy the seed above into your AI.") : tier !== "casual" ? "Hold to commit, then let go." : "Copies your seed and opens your AI."}</span>
        </div>

      </div>
    </figure>
  );
}
