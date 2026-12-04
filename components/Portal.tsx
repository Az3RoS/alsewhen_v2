"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import { Journey, type JourneyTo } from "@/components/Journey";

const HOLD_MS = 800;

/**
 * The Open Portal button. Casual: one click. Heroic and Mythic: press and hold until the fill completes,
 * then let go; letting go early cancels. The commit runs inside the release (pointerup/keyup), so the
 * clipboard write keeps its user activation.
 */
export function PortalButton({ hold, to, onCommit }: { hold: boolean; to: JourneyTo; onCommit: () => Promise<boolean> }) {
  const [state, setState] = useState<"idle" | "holding" | "ready">("idle");
  const [run, setRun] = useState(0); // the journey plays while > 0; the key restarts it
  const [copied, setCopied] = useState(true);
  const timer = useRef<number | undefined>(undefined);
  const keyDown = useRef(false);

  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => { setState("idle"); window.clearTimeout(timer.current); }, [hold]);

  const commit = () => {
    onCommit().then(setCopied); // first, inside the gesture
    setRun((r) => r + 1); // reduced motion still gets the journey, as fades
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
      {run > 0 && <Journey key={run} to={to} copied={copied} onClose={() => setRun(0)} />}
    </>
  );
}
