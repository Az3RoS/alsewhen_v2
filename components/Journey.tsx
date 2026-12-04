"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { readRuns } from "@/lib/almanac";
import { toYear, yearAt, yearDistance } from "@/lib/years";

export interface JourneyTo {
  code: string;
  /** The world's year as written ("1666", "about 240 BCE"). */
  year: string;
  /** The moment's day and time as written ("Sun 2 Sep", "01:00"). */
  day: string;
  time: string;
  place: string;
  region: string;
  role: string;
}

const ROLL = 2600; // the date turning back
const STEPS = [2700, 3300, 4000, 4700]; // fork drawn, world, you, ready
const QUIET = [0, 300, 600, 900, 1200]; // reduced motion: the same frames, faded in, no movement

const era = (y: number) => (y <= 0 ? "BCE" : y < 1000 ? "CE" : "");
const now = () => {
  const d = new Date();
  return {
    day: d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }),
    time: d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }),
    year: d.getFullYear(),
  };
};
const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "off";

/** Odometer position of digit column i (0 = units) for a value v: higher columns turn only as the lower ones pass 9. */
const pos = (v: number, i: number) => {
  const p = 10 ** i;
  const whole = Math.floor(v / p) % 10;
  const carry = Math.max(0, (v % p) - (p - 1));
  return whole + carry;
};

/**
 * The journey after Open Portal: today's date turns back to the world's, the fork line draws (history dotted,
 * your fork red), then the world, the place and who you are arrive. The seed is already copied before this starts.
 * Tap, Esc or Continue closes it; it closes itself a few seconds after the last line.
 */
export function Journey({ to, copied, onClose }: { to: JourneyTo; copied: boolean; onClose: () => void }) {
  const [stage, setStage] = useState(0);
  const [quiet] = useState(still);
  const [from] = useState(now);
  const cols = useRef<(HTMLSpanElement | null)[]>([]);
  const eraEl = useRef<HTMLSpanElement>(null);
  const cont = useRef<HTMLButtonElement>(null);
  const target = toYear(/\d{3,4}/.test(to.day) ? to.day : to.year);
  const dest = { day: to.day.replace(/\s*\d{3,4}\s*(BCE|CE)?$/i, "").trim(), time: to.time };

  // The year: one continuous value, eased slow-fast-slow, read out on an odometer. A BCE world runs down to 1 CE, then up.
  useEffect(() => {
    const show = (v: number, e: string) => {
      const digits = Math.max(1, String(Math.floor(v)).length);
      cols.current.forEach((c, i) => {
        if (!c) return;
        const col = 3 - i; // render order: thousands … units
        c.style.transform = `translateY(${-pos(v, col)}em)`;
        const on = col < digits;
        c.parentElement!.style.opacity = on ? "1" : "0";
        c.parentElement!.style.width = on ? "" : "0";
      });
      if (eraEl.current) eraEl.current.textContent = e;
    };
    if (quiet) { show(Math.abs(target), era(target)); return; }
    const a = from.year, D = yearDistance(a, target);
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0 - 200) / ROLL);
      const e = p <= 0 ? 0 : p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2;
      const y = yearAt(a, target, e * D);
      show(Math.abs(y) || 1, y <= 0 ? "BCE" : p >= 1 ? era(target) : "");
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [quiet, target, from.year]);

  useEffect(() => {
    const at = quiet ? QUIET.slice(1) : STEPS;
    const ts = at.map((ms, i) => window.setTimeout(() => setStage(i + 1), ms));
    ts.push(window.setTimeout(onClose, (quiet ? 1200 : 4700) + 6000));
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", key);
    return () => { ts.forEach(clearTimeout); window.removeEventListener("keydown", key); };
  }, [quiet, onClose]);

  useEffect(() => { if (stage === 4) cont.current?.focus(); }, [stage]);

  const turned = quiet || stage >= 1;
  const label = `${dest.day}${dest.time ? ` · ${dest.time}` : ""}`;
  const where = [to.place, to.region].filter(Boolean).join(", ");

  return createPortal(
    <div className={`jr${quiet ? " jr--quiet" : ""}`} data-stage={stage} onClick={onClose} role="dialog" aria-modal="true" aria-label="Through the portal">
      <p className="sr-only" aria-live="polite">{`${copied ? "Seed copied. " : ""}Travelling to ${label}, ${target <= 0 ? `${-target} BCE` : target}, ${where}.`}</p>
      <button type="button" className="jr__skip" onClick={onClose}>Skip</button>
      <div className="jr__stage" aria-hidden="true">
        <p className="jr__when">
          <span className={`jr__day${turned ? " is-turned" : ""}`}>
            <span>{from.day} · {from.time}</span>
            <span>{label}</span>
          </span>
        </p>
        <p className="jr__year">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="jr__col"><span ref={(el) => { cols.current[i] = el; }}>{"01234567890".split("").map((d, k) => <span key={k}>{d}</span>)}</span></span>
          ))}
          <span className="jr__era" ref={eraEl} />
        </p>
        <svg className="jr__fork" viewBox="0 0 600 40" preserveAspectRatio="none">
          <path className="jr__past" d="M0 20 H360" />
          <path className="jr__mine" d="M360 20 C420 20 440 6 600 6" />
          <path className="jr__then" d="M360 20 H600" />
        </svg>
        <p className="jr__code">Alse World {to.code}</p>
        <p className="jr__place">{where}</p>
        <p className="jr__you">Journey No. {stage >= 3 ? readRuns().length || 1 : "·"} <span>·</span> You: {to.role.charAt(0).toLowerCase() + to.role.slice(1)}</p>
      </div>
      <div className="jr__end">
        <p>{copied ? "Your seed is copied. Paste it into your AI, and go." : "Copy the seed from the play window into your AI, and go."}<br /><span className="jr__back">When your AI prints your Fork Card, bring it back to your ledger.</span></p>
        <button type="button" className="btn btn--primary" ref={cont} onClick={onClose}>Continue</button>
      </div>
    </div>,
    document.body,
  );
}
