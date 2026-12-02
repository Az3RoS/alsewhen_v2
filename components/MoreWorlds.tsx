"use client";

import { useRef } from "react";
import type { PlannedWorld } from "@/content/types";

export function MoreWorlds({ worlds }: { worlds: PlannedWorld[] }) {
  const ref = useRef<HTMLDivElement>(null);

  const step = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".world");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 260) + 12), behavior: "smooth" });
  };

  return (
    <>
      <div className="section-head">
        <h2>More worlds</h2>
        <div className="scroller-nav">
          <button className="icon-btn" type="button" aria-label="Previous worlds" onClick={() => step(-1)}>←</button>
          <button className="icon-btn" type="button" aria-label="Next worlds" onClick={() => step(1)}>→</button>
        </div>
      </div>
      <div
        className="scroller"
        ref={ref}
        tabIndex={0}
        aria-label="Planned worlds"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
        }}
      >
        {worlds.map((w) => (
          <article className="world" key={w.place + w.year}>
            <span className="label">{w.year} · {w.region}</span>
            <span className="world-place">{w.place}</span>
            <span className="world-who">You are {w.perspective.charAt(0).toLowerCase() + w.perspective.slice(1)}.</span>
            <span className="world-title">{w.title}</span>
            <span className="label">Planned</span>
          </article>
        ))}
      </div>
    </>
  );
}
