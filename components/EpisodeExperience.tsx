"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import type { Episode, HallEntry, Tone } from "@/content/types";
import { TONES, buildSeed, defaultConfig, type ForkConfig } from "@/lib/seed";
import { track } from "@/lib/track";

const EASE = [0.22, 1, 0.36, 1] as const;

const CATEGORY_LABEL: Record<HallEntry["category"], string> = {
  "most-ingenious": "Most ingenious fork",
  "most-plausible": "Most plausible rescue",
  "glorious-disaster": "Glorious disaster",
  "biggest-divergence": "Biggest divergence",
  "best-anachronism": "Best use of the modern object",
};

const PROVIDERS = [
  { name: "ChatGPT", href: "https://chatgpt.com/" },
  { name: "Claude", href: "https://claude.ai/new" },
  { name: "Gemini", href: "https://gemini.google.com/app" },
  { name: "Copilot", href: "https://copilot.microsoft.com/" },
];

interface Props {
  ep: Episode;
  pageUrl: string;
  seedPath: string;
}

export function EpisodeExperience({ ep, pageUrl, seedPath }: Props) {
  const [cfg, setCfg] = useState<ForkConfig>(() => defaultConfig(ep));
  const [sheet, setSheet] = useState<null | { copied: boolean }>(null);
  const storageKey = `ws:${ep.id}:fork`;
  const loaded = useRef(false);

  // Restore this viewer's last setup (convenience only; the page works without it).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const saved = JSON.parse(raw) as Partial<ForkConfig>;
        setCfg((c) => ({ ...c, ...saved }));
      }
    } catch { /* storage unavailable */ }
    loaded.current = true;
  }, [storageKey]);

  useEffect(() => {
    if (!loaded.current) return;
    try { localStorage.setItem(storageKey, JSON.stringify(cfg)); } catch { /* ignore */ }
  }, [cfg, storageKey]);

  const moment = ep.moments.find((m) => m.id === cfg.momentId) ?? ep.moments[0];
  const momentIndex = ep.moments.indexOf(moment);
  const ambition = ep.ambitions.find((a) => a.id === cfg.ambitionId) ?? ep.ambitions[0];
  const tone = TONES.find((t) => t.id === cfg.tone)!;

  const update = (patch: Partial<ForkConfig>) => setCfg((c) => ({ ...c, ...patch }));

  const chooseAmbition = (id: string) => {
    const a = ep.ambitions.find((x) => x.id === id)!;
    update({ ambitionId: id, ...(a.requiresTone ? { tone: a.requiresTone } : {}) });
    track("ambition_select", id);
  };

  const chooseTone = (t: Tone) => {
    // Leaving the required tone drops an ambition that depends on it.
    const fallback = ambition.requiresTone && ambition.requiresTone !== t
      ? (ep.ambitions.find((a) => a.default) ?? ep.ambitions[0]).id
      : cfg.ambitionId;
    update({ tone: t, ambitionId: fallback });
    track("tone_change", t);
  };

  const seed = useMemo(() => buildSeed(ep, cfg, pageUrl), [ep, cfg, pageUrl]);

  const fork = useCallback(async (source: "quick" | "dock") => {
    track(source === "quick" ? "quick_fork" : "copy_seed");
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(seed);
        copied = true;
      }
    } catch { copied = false; }
    if (!copied) track("copy_failed");
    setSheet({ copied });
  }, [seed]);

  const stamp = moment.forkable ? `${moment.day} 1666 · ${moment.time}` : `${ep.moments[0].day} 1666 · ${ep.moments[0].time}`;

  return (
    <MotionConfig reducedMotion="user">
      {/* 1. Context first: era, place, perspective */}
      <section className="wrap context" aria-label="Where and when">
        <div className="context-meta">
          <span className="label">World {String(ep.number).padStart(3, "0")}</span>
          <span className="label">~{ep.playMinutes} min</span>
          <span className="label">Difficulty {"●".repeat(ep.difficulty)}{"○".repeat(5 - ep.difficulty)}</span>
        </div>
        <div className="context-grid">
          <div className="context-cell">
            <span className="label">Era</span>
            <span className="context-value">{ep.context.year}</span>
            <span className="context-sub">{ep.context.eraNote}</span>
          </div>
          <div className="context-cell">
            <span className="label">Place</span>
            <span className="context-value">{ep.context.place}</span>
            <span className="context-sub">{ep.context.region}</span>
            <span className="mono context-coords">{ep.context.coords}</span>
          </div>
          <div className="context-cell">
            <span className="label">You are</span>
            <span className="context-value">{ep.context.perspective}</span>
            <span className="context-sub">{ep.context.perspectiveNote}</span>
          </div>
          <div className="context-foot">
            <span className="clock">
              <span className="clock-dot" aria-hidden="true" />
              <span className="label">Local time</span>
              <span className="mono clock-value" aria-live="polite">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={stamp}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    {stamp}
                  </motion.span>
                </AnimatePresence>
              </span>
            </span>
            <span className="specs">
              {ep.context.specs.map((s) => (
                <span key={s.label} className="mono spec">
                  <span className="label">{s.label}</span> <b>{s.value}</b>
                </span>
              ))}
            </span>
          </div>
        </div>
      </section>

      {/* 2. Title + one-tap start */}
      <section className="wrap titleblock">
        <h1>{ep.title}</h1>
        <p className="hook">{ep.hook}</p>
        <div className="cta-row">
          <button className="btn" type="button" onClick={() => fork("quick")}>
            Fork it now
            <span aria-hidden="true">→</span>
          </button>
          <a className="btn btn-ghost" href="#fork">Shape your fork</a>
        </div>
      </section>

      {/* 3. The record as a timeline you can fork */}
      <section className="section" id="record" aria-labelledby="record-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="record-h">The record</h2>
            <span className="section-note">What happened. Tap a moment to fork there.</span>
          </div>
          <ol className="tl">
            {ep.moments.map((m, i) => {
              const selected = m.id === cfg.momentId;
              const after = i > momentIndex;
              const cls = ["tl-item", selected && "is-selected", after && "is-after", !m.forkable && "is-end"].filter(Boolean).join(" ");
              return (
                <li key={m.id} className={cls}>
                  <span className="tl-node" aria-hidden="true" />
                  {selected && (
                    <svg className="tl-curve" viewBox="0 0 32 34" aria-hidden="true">
                      <motion.path
                        d="M2 0 C2 18, 29 14, 29 34"
                        fill="none"
                        stroke="var(--fork)"
                        strokeWidth="2"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.45, ease: EASE }}
                      />
                    </svg>
                  )}
                  {(selected || after) && (
                    <motion.span
                      className="tl-forkline"
                      aria-hidden="true"
                      style={selected ? { top: 56 } : undefined}
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ duration: 0.35, delay: selected ? 0.4 : 0.4 + (i - momentIndex) * 0.12, ease: EASE }}
                    />
                  )}
                  <button
                    type="button"
                    className="tl-btn"
                    disabled={!m.forkable}
                    aria-pressed={m.forkable ? selected : undefined}
                    onClick={() => { update({ momentId: m.id }); track("moment_select", m.id); }}
                  >
                    <span className="mono tl-when">{m.day}{m.time ? ` · ${m.time}` : ""}</span>
                    <span className="tl-title">{m.title}</span>
                    <span className="tl-detail">{m.detail}</span>
                    {m.forkable && (
                      <span className="mono tl-cta">{selected ? "● Your fork starts here" : "Fork here"}</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
          <div className="outcome" aria-label="What history left behind">
            {ep.outcome.map((o) => (
              <div key={o.label}>
                <span className="outcome-value">{o.value}</span>
                <span className="label">{o.label}</span>
              </div>
            ))}
          </div>
          <div className="outcome-note">
            <span>{ep.outcomeNote}</span>
            <span>{ep.curiousDetail}</span>
          </div>
        </div>
      </section>

      {/* 4. Primary sources */}
      <section className="section" aria-labelledby="archive-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="archive-h">From the archive</h2>
            <span className="section-note">Written that week</span>
          </div>
          <div className="dispatches">
            {ep.dispatches.map((d) => (
              <article className="dispatch" key={d.source}>
                <div className="dispatch-head">
                  <span className="label">{d.kind === "newspaper" ? "Newspaper" : "Diary"} · {d.date}</span>
                  {!d.verified && <span className="label verify-tag">To verify</span>}
                </div>
                <blockquote>{d.excerpt}</blockquote>
                <div className="dispatch-head">
                  <span className="mono">{d.source}</span>
                  <a className="dispatch-link" href={d.url} target="_blank" rel="noopener noreferrer">Read the source ↗</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Composer */}
      <section className="section" id="fork" aria-labelledby="fork-h">
        <div className="wrap composer">
          <div className="section-head" style={{ marginBottom: 0 }}>
            <h2 id="fork-h">Your fork</h2>
            <span className="section-note">Everything is optional. Defaults work.</span>
          </div>

          <div className="field">
            <span className="label">Ambition</span>
            <Segmented
              name="ambition"
              value={cfg.ambitionId}
              onChange={chooseAmbition}
              options={ep.ambitions.map((a) => ({ id: a.id, label: a.label, hint: a.requiresTone ? a.requiresTone : undefined }))}
            />
          </div>

          <div className="field">
            <div className="field-head">
              <label className="label" htmlFor="move">Your first move</label>
              <span className="mono" style={{ color: "var(--muted)" }}>{cfg.move.length}/500</span>
            </div>
            <ul className="kit" aria-label="You carry">
              {ep.kit.map((k) => <li key={k}>{k}</li>)}
              {cfg.anachronism && <li>{ep.anachronism.label}</li>}
            </ul>
            <textarea
              id="move"
              className="move"
              maxLength={500}
              value={cfg.move}
              placeholder="Be specific. Be strange. Or leave it blank and start in your AI."
              onChange={(e) => update({ move: e.target.value })}
              onBlur={() => cfg.move.trim() && track("move_written")}
            />
            <Hints key={moment.id} hints={[...(moment.hints ?? []), ...ep.hints]} />
          </div>

          <div className="field rules">
            <span className="label">Rules</span>
            <Segmented
              name="tone"
              value={cfg.tone}
              onChange={(id) => chooseTone(id as Tone)}
              options={TONES.filter((t) => ep.allowedTones.includes(t.id)).map((t) => ({ id: t.id, label: t.label }))}
            />
            <div className="toggles">
              <Toggle on={cfg.anachronism} onChange={(v) => update({ anachronism: v })} label={ep.anachronism.label} />
              <Toggle on={cfg.permadeath} onChange={(v) => update({ permadeath: v })} label="Permadeath" />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Hall of Chaos */}
      <section className="section" id="hall" aria-labelledby="hall-h">
        <div className="wrap">
          <div className="section-head">
            <h2 id="hall-h">Hall of Chaos</h2>
            <span className="section-note">Picked by a human editor. Never ranked by score.</span>
          </div>
          <div className="hall">
            {ep.hall.map((h) => (
              <article className="entry" key={h.text}>
                <span className="label entry-cat">{CATEGORY_LABEL[h.category]}</span>
                <p>{h.text}</p>
                <span className="mono entry-meta">
                  {h.source === "placeholder" ? "Placeholder" : h.source === "creator" ? "Creator's run" : "Community"} · {h.meta}
                </span>
              </article>
            ))}
          </div>
          <div className="forkcard">
            <pre aria-label="Example Fork Card">{`=== WORLD SEED · FORK CARD ===
World: ${ep.title} · ${ep.context.region}, ${ep.context.year}
Fork: Fire at the bakery · Save the lane · Balanced
Your idea: Bucket chain from the river, paid in bread
Outcome: The lane stands. The baker sends you a bill.
Verdict (for fun): Ingenuity 4/5 · Plausibility 3/5 · Divergence 4/5
==============================`}</pre>
            <div className="forkcard-copy">
              <span className="label">Enter the hall</span>
              <p>Your AI prints a Fork Card when the game ends. Paste it in. A human reads every one.</p>
              <a className="btn btn-ghost btn-small" href="#" onClick={() => track("submit_click")}>Submit your Fork Card</a>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky dock */}
      <div className="dock" role="region" aria-label="Your fork">
        <div className="dock-inner">
          <div className="dock-summary">
            <span className="dock-line">
              <span style={{ color: "var(--fork)" }}>●</span> {moment.forkable ? moment.title : ep.moments[0].title} · {ambition.label}
            </span>
            <span className="mono dock-sub">
              {tone.label}{cfg.anachronism ? ` · ${ep.anachronism.label}` : ""}{cfg.permadeath ? " · Permadeath" : ""}{cfg.move.trim() ? " · move ready" : ""}
            </span>
          </div>
          <button className="btn" type="button" onClick={() => fork("dock")}>
            Fork it <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {sheet && (
          <LaunchSheet
            key="sheet"
            copied={sheet.copied}
            seed={seed}
            seedPath={seedPath}
            onClose={() => setSheet(null)}
          />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

function Segmented({ name, value, options, onChange }: {
  name: string;
  value: string;
  options: { id: string; label: string; hint?: string }[];
  onChange: (id: string) => void;
}) {
  return (
    <div className="seg" role="radiogroup" aria-label={name}>
      {options.map((o) => {
        const checked = o.id === value;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={checked}
            className="seg-opt"
            onClick={() => onChange(o.id)}
          >
            {checked && (
              <motion.span layoutId={`${name}-pill`} className="seg-pill" transition={{ type: "spring", stiffness: 500, damping: 40 }} />
            )}
            {o.label}
            {o.hint && <span className="seg-hint mono">{o.hint}</span>}
          </button>
        );
      })}
    </div>
  );
}

function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} className="toggle" onClick={() => onChange(!on)}>
      <span className="switch" aria-hidden="true">
        <motion.span className="switch-knob" animate={{ x: on ? 12 : 0 }} transition={{ type: "spring", stiffness: 600, damping: 35 }} />
      </span>
      {label}
    </button>
  );
}

function Hints({ hints }: { hints: string[] }) {
  const [i, setI] = useState<number | null>(null);
  if (i === null) {
    return (
      <div>
        <button type="button" className="hint-toggle" onClick={() => { setI(0); track("hint_open"); }}>
          <span aria-hidden="true">?</span> Stuck? Get a question, not an answer
        </button>
      </div>
    );
  }
  return (
    <div className="hint-card" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={i}
          className="hint-text"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: EASE }}
        >
          {hints[i]}
        </motion.p>
      </AnimatePresence>
      <div className="hint-actions">
        <button type="button" className="icon-btn" aria-label="Another question" onClick={() => setI((i + 1) % hints.length)}>↻</button>
        <button type="button" className="icon-btn" aria-label="Hide questions" onClick={() => setI(null)}>✕</button>
      </div>
    </div>
  );
}

function LaunchSheet({ copied, seed, seedPath, onClose }: { copied: boolean; seed: string; seedPath: string; onClose: () => void }) {
  const [showSeed, setShowSeed] = useState(!copied);
  const boxRef = useRef<HTMLTextAreaElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    if (showSeed && !copied) boxRef.current?.select();
  }, [showSeed, copied]);

  return (
    <>
      <motion.div className="scrim" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
      <motion.div
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        <div className="sheet-inner">
          <div className="sheet-head">
            <div style={{ display: "grid", gap: 6 }}>
              <span className={`label ${copied ? "status-ok" : "status-warn"}`}>
                {copied ? "● World seed copied" : "● Copy it from the box below"}
              </span>
              <h2 id="sheet-title" className="sheet-title">Open your AI and paste</h2>
            </div>
            <button ref={closeRef} type="button" className="icon-btn" aria-label="Close" onClick={onClose}>✕</button>
          </div>

          <div className="providers">
            {PROVIDERS.map((p) => (
              <a key={p.name} className="provider" href={p.href} target="_blank" rel="noopener noreferrer" onClick={() => track("launch_provider", p.name)}>
                {p.name} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>

          <p className="sheet-alt">
            AI that can read links? Paste this instead: <code>{seedPath}</code>
          </p>

          <div style={{ display: "grid", gap: 10 }}>
            <button type="button" className="hint-toggle" onClick={() => setShowSeed((s) => !s)}>
              {showSeed ? "Hide the seed" : "See the seed"}
            </button>
            {showSeed && (
              <textarea ref={boxRef} className="seed-box" readOnly value={seed} aria-label="World seed text" onFocus={(e) => e.currentTarget.select()} />
            )}
          </div>
        </div>
      </motion.div>
    </>
  );
}
