"use client";

import { useEffect, useRef, useState } from "react";
import type { Episode, Tone } from "@/content/types";
import { TONES, buildSeed, defaultConfig, type ForkConfig } from "@/lib/seed";

const PROVIDERS = [
  { name: "ChatGPT", href: "https://chatgpt.com/" },
  { name: "Claude", href: "https://claude.ai/new" },
  { name: "Gemini", href: "https://gemini.google.com/app" },
  { name: "Copilot", href: "https://copilot.microsoft.com/" },
];

export function PlayFrame({ ep, pageUrl, seedUrl }: { ep: Episode; pageUrl: string; seedUrl: string }) {
  const [cfg, setCfg] = useState<ForkConfig>(() => defaultConfig(ep));
  const [hint, setHint] = useState<number | null>(null);
  const [launch, setLaunch] = useState<null | { copied: boolean }>(null);
  const seedRef = useRef<HTMLTextAreaElement>(null);
  const key = `ws:${ep.id}`;

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setCfg((c) => ({ ...c, ...(JSON.parse(raw) as Partial<ForkConfig>) }));
    } catch { /* storage unavailable */ }
  }, [key]);
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(cfg)); } catch { /* ignore */ }
  }, [cfg, key]);
  useEffect(() => { if (launch && !launch.copied) seedRef.current?.select(); }, [launch]);

  const set = (p: Partial<ForkConfig>) => { setCfg((c) => ({ ...c, ...p })); setLaunch(null); };
  const moment = ep.moments.find((m) => m.id === cfg.momentId) ?? ep.moments[0];
  const at = ep.moments.indexOf(moment);
  const ambition = ep.ambitions.find((a) => a.id === cfg.ambitionId) ?? ep.ambitions[0];
  const hints = [...(moment.hints ?? []), ...ep.hints];

  const pickAmbition = (id: string) => {
    const a = ep.ambitions.find((x) => x.id === id)!;
    set({ ambitionId: id, ...(a.requiresTone ? { tone: a.requiresTone } : {}) });
  };
  const pickTone = (t: Tone) =>
    set({
      tone: t,
      ambitionId: ambition.requiresTone && ambition.requiresTone !== t ? (ep.ambitions.find((a) => a.default) ?? ep.ambitions[0]).id : cfg.ambitionId,
    });

  const start = async () => {
    const seed = buildSeed(ep, cfg, pageUrl);
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(seed); copied = true; }
    } catch { copied = false; }
    setLaunch({ copied });
  };

  return (
    <figure className="pf ui ui-play">
      <div className="pf__list">
        <div className="pf__head"><span className="pf__headl"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 17c0-6 4-9 12-9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /><circle cx="6" cy="17" r="2.2" fill="currentColor" /></svg>The record</span><span>Sunday 2 September 1666</span></div>
        <ol className="pf__rows">
          {ep.moments.map((m, i) => {
            const cls = ["pf__row", m.id === moment.id && "is-sel", i > at && "is-after", !m.forkable && "is-end"].filter(Boolean).join(" ");
            return (
              <li key={m.id} className={cls}>
                <span className="pf__node" aria-hidden="true" />
                <button type="button" className="pf__btn" disabled={!m.forkable} aria-pressed={m.forkable ? m.id === moment.id : undefined} onClick={() => set({ momentId: m.id })}>
                  <span className="pf__when">{m.day}{m.time ? `, ${m.time}` : ""}</span>
                  <span className="pf__title">{m.title}</span>
                  {m.id === moment.id && <span className="pf__sub">{m.detail}</span>}
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="pf__open">
        <div className="pf__moment">
          <span className="pf__lab">You step in at</span>
          <h3>{moment.title}</h3>
        </div>

        <div className="pf__field">
          <span className="pf__lab" id="amb-l">Your ambition</span>
          <div className="pf__chips" role="radiogroup" aria-labelledby="amb-l">
            {ep.ambitions.map((a) => (
              <button key={a.id} type="button" role="radio" aria-checked={a.id === ambition.id} className="pf__chip" onClick={() => pickAmbition(a.id)}>
                {a.label}{a.requiresTone && <small>{a.requiresTone} only</small>}
              </button>
            ))}
          </div>
        </div>

        <div className="pf__field">
          <label className="pf__lab" htmlFor="move">Your first move</label>
          <ul className="pf__kit" aria-label="You carry">
            {ep.kit.map((k) => <li key={k}>{k}</li>)}
            {cfg.anachronism && <li>{ep.anachronism.label}</li>}
          </ul>
          <textarea id="move" className="pf__area" maxLength={500} value={cfg.move} onChange={(e) => set({ move: e.target.value })} placeholder="Say exactly what you do. Leave it blank to start in your AI." />
          {hint === null ? (
            <div><button type="button" className="pf__link" onClick={() => setHint(0)}>Ask for a question</button></div>
          ) : (
            <div className="pf__hint" aria-live="polite">
              <p>{hints[hint % hints.length]}</p>
              <button type="button" className="pf__link" onClick={() => setHint(hint + 1)}>Ask another</button>
            </div>
          )}
        </div>

        <div className="pf__field">
          <span className="pf__lab" id="rules-l">Rules</span>
          <div className="pf__chips" role="group" aria-labelledby="rules-l">
            {TONES.filter((t) => ep.allowedTones.includes(t.id)).map((t) => (
              <button key={t.id} type="button" className="pf__chip" aria-pressed={cfg.tone === t.id} onClick={() => pickTone(t.id)}>{t.label}</button>
            ))}
            <button type="button" className="pf__chip" aria-pressed={cfg.anachronism} onClick={() => set({ anachronism: !cfg.anachronism })}>{ep.anachronism.label}</button>
            <button type="button" className="pf__chip" aria-pressed={cfg.permadeath} onClick={() => set({ permadeath: !cfg.permadeath })}>Permadeath</button>
          </div>
        </div>

        <div className="pf__go">
          <button type="button" className="btn btn--primary" onClick={start}>Start this world</button>
          <span className="pf__status" role="status">{launch ? (launch.copied ? "Seed copied. Paste it into your AI." : "Copy the seed below.") : "Copies your seed, then opens your AI."}</span>
        </div>

        {launch && (
          <div className="pf__launch">
            <div className="pf__chips">
              {PROVIDERS.map((p) => <a key={p.name} className="link" href={p.href} target="_blank" rel="noopener noreferrer">{p.name}</a>)}
            </div>
            <p className="pf__status">An AI that reads links can use {seedUrl} instead. It asks you to choose.</p>
            {!launch.copied && <textarea ref={seedRef} className="pf__seed" readOnly aria-label="Your seed" value={buildSeed(ep, cfg, pageUrl)} onFocus={(e) => e.currentTarget.select()} />}
          </div>
        )}
      </div>
    </figure>
  );
}
