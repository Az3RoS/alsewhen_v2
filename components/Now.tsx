"use client";

import { useEffect, useRef, useState } from "react";
import type { LibraryWorld, Tier } from "@/content/types";
import { TIER } from "@/content/library";
import { firstOpenings, openOn, type Day } from "@/lib/schedule";
import { Marks } from "@/components/Marks";

const fmt = (d: string) => new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
const GUARD = `var d=document.currentScript.parentNode;if(new Date().toISOString().slice(0,10)!==d.dataset.built){d.setAttribute("data-stale","");d.setAttribute("aria-busy","true")}`;
const today =() => new Date().toISOString().slice(0, 10);


/** What is open now, by tier. Before the season (or past the dealt schedule) the daily slot shows a preview world. */
export function Now({ lib, days, opensOn, base, built }: { lib: LibraryWorld[]; days: Day[]; opensOn: string; base: string; built: string }) {
  const [date, setDate] = useState(built);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => setDate(today()), []);
  // The inline script below marks a page built on another day as stale before first paint; lift that once the visitor's date is drawn.
  useEffect(() => { if (date === today()) { root.current?.removeAttribute("data-stale"); root.current?.removeAttribute("aria-busy"); } }, [date]);
  const by = new Map(lib.map((w) => [w.code, w]));
  const open = openOn(days, date);
  const preview = !open.daily;
  const daily = by.get(open.daily ?? "") ?? lib.find((w) => w.status === "playable");
  const first = firstOpenings(opensOn);
  const slot = (tier: Tier, w: LibraryWorld | undefined, note: string) => {
    const t = TIER[tier];
    const href = w?.slug ? `${base}/worlds/${w.slug}/${tier === "casual" ? "" : `?tier=${tier}`}#play` : undefined;
    const body = (
      <>
        <span className="now__top"><b>{tier === "casual" ? "Today" : tier === "heroic" ? "This week" : "This month"}</b><span>{t.label}</span><Marks n={t.marks} /></span>
        {w ? (
          <span className="now__world"><span className="now__code">Alse World {w.code}</span><span className="now__title">{w.title}</span><span className="now__place">{w.place}, {w.year.replace("about ", "c. ")}</span></span>
        ) : (
          <span className="now__world is-shut"><span className="now__code">Sealed</span><span className="now__title">{note}</span><span className="now__place">{t.minutes}</span></span>
        )}
        <span className="now__note">{w ? note : t.when}</span>
      </>
    );
    return href ? <a className={`now__slot now--${tier}`} href={href}>{body}</a> : <div className={`now__slot now--${tier} is-shut`}>{body}</div>;
  };
  return (
    <div className="now ui ui-now" ref={root} data-built={built} suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: GUARD }} />
      <span className="now__busy" role="status">Checking today's date</span>
      {slot("casual", daily, preview ? `Preview until ${fmt(opensOn)}` : TIER.casual.minutes)}
      {slot("heroic", open.heroic && by.get(open.heroic.code), open.heroic ? `Open since ${fmt(open.heroic.since)}` : `Opens ${fmt(first.heroic)}`)}
      {slot("mythic", open.mythic && by.get(open.mythic.code), open.mythic ? `Open since ${fmt(open.mythic.since)}` : `Opens ${fmt(first.mythic)}`)}
    </div>
  );
}
