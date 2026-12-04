"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";

const HOLD_MS = 800;
const ROLL_MS = 620;

/** "1666" → 1666, "about 240 BCE" → -240, "about 468–480 CE" → 468. */
export const worldYear = (year: string) => {
  const n = Number(year.match(/\d+/)?.[0] ?? new Date().getFullYear());
  return /\bBC/.test(year) ? -n : n;
};
const show = (y: number) => (y <= 0 ? `${Math.max(1, -y)} BCE` : String(y));
const still = () => typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The threshold: the year rolls back to the world's, the logo's underline draws across. Decoration only. */
function Threshold({ year, onDone }: { year: number; onDone: () => void }) {
  const out = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const from = new Date().getFullYear();
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / ROLL_MS), e = 1 - (1 - p) ** 3;
      if (out.current) out.current.textContent = show(Math.round(from + (year - from) * e));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [year]);
  return (
    <div className="portal" aria-hidden="true" onAnimationEnd={(e) => { if (e.target === e.currentTarget) onDone(); }}>
      <span className="portal__year" ref={out}>{new Date().getFullYear()}</span>
      <span className="portal__line" />
    </div>
  );
}

/**
 * The Open Portal button. Casual: one click. Heroic and Mythic: press and hold until the fill completes,
 * then let go; letting go early cancels. The commit runs inside the release (pointerup/keyup), so the
 * clipboard write keeps its user activation.
 */
export function PortalButton({ hold, year, onCommit }: { hold: boolean; year: string; onCommit: () => void }) {
  const [state, setState] = useState<"idle" | "holding" | "ready">("idle");
  const [run, setRun] = useState(0); // threshold plays while > 0; the key restarts it
  const timer = useRef<number | undefined>(undefined);
  const keyDown = useRef(false);

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => { setState("idle"); window.clearTimeout(timer.current); }, [hold]);

  const commit = () => {
    onCommit(); // first, inside the gesture
    if (!still()) setRun((r) => r + 1);
  };
  const begin = () => {
    window.clearTimeout(timer.current);
    setState("holding");
    timer.current = window.setTimeout(() => setState("ready"), HOLD_MS);
  };
  const end = (ok: boolean) => {
    window.clearTimeout(timer.current);
    const done = state === "ready";
    setState("idle");
    if (ok && done) commit();
  };

  const hp = hold ? {
    "data-hold": state,
    "aria-describedby": "portal-hint",
    onPointerDown: (e: PointerEvent<HTMLButtonElement>) => {
      if (e.button !== 0) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      begin();
    },
    onPointerUp: () => end(true),
    onPointerCancel: () => end(false),
    onLostPointerCapture: () => { if (state !== "idle") end(false); },
    onKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault(); // no click: the release decides
      if (!e.repeat && !keyDown.current) { keyDown.current = true; begin(); }
    },
    onKeyUp: (e: KeyboardEvent<HTMLButtonElement>) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      e.preventDefault();
      keyDown.current = false;
      end(true);
    },
    onBlur: () => { keyDown.current = false; if (state !== "idle") end(false); },
    onContextMenu: (e: MouseEvent) => e.preventDefault(),
  } : {};

  return (
    <>
      <button
        type="button"
        className="btn btn--primary portal-btn"
        // Casual commits on click. Held tiers ignore pointer and key clicks (the release commits);
        // a click with no pointer or key behind it (detail 0, from assistive tech) still opens.
        onClick={(e) => { if (!hold || (e.detail === 0 && !keyDown.current)) commit(); }}
        {...hp}
      >
        Open Portal
      </button>
      {hold && <span id="portal-hint" className="sr">Press and hold to commit</span>}
      {run > 0 && <Threshold key={run} year={worldYear(year)} onDone={() => setRun(0)} />}
    </>
  );
}
