import { BASE_PATH, library, SEASON } from "@/content";
import { divergent } from "@/content/divergent";
import { encodeFork } from "@/lib/forklink";
import { ERA_LABEL, KIND_LABEL, REGION_LABEL, TIER } from "@/content/library";
import type { Tier } from "@/content/types";
import type { Day } from "@/lib/schedule";
import { openOn } from "@/lib/schedule";
import { Wordmark, Lattice, ARROW } from "@/components/World";
import { Now } from "@/components/Now";
import { Marks } from "@/components/Marks";
import { Ledger } from "@/components/Ledger";
import { Diamond } from "@/components/PlayFrame";

const MAIN = "Open Portal";
const fmt = (d: string, o: Intl.DateTimeFormatOptions) => new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", o);

/** The home page: what is open today, this week and this month; every world in the library; your ledger. */
export function Hub({ days, built }: { days: Day[]; built: string }) {
  const daily = library.find((w) => w.code === openOn(days, built).daily) ?? library.find((w) => w.status === "playable")!;
  const portal = `${BASE_PATH}/worlds/${daily.slug}/#play`;
  const opens = fmt(SEASON.opensOn, { weekday: "short", day: "numeric", month: "short" });
  const tiers: Tier[] = ["casual", "heroic", "mythic"];

  return (
    <>
      <header className="nav nav--split">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">Skip to content</a>
          <a className="nav__logo" href="#top" aria-label="alsewhen, home"><Wordmark /></a>
          <nav className="nav__links" aria-label="Main">
            <div className="nav__item"><a className="nav__link" href="#top">Today</a></div>
            <div className="nav__item"><a className="nav__link" href="#season">Worlds</a></div>
            <div className="nav__item"><a className="nav__link" href="#ledger">Ledger</a></div>
          </nav>
          <div className="nav__actions"><a className="btn btn--primary" href={portal}>{MAIN}</a></div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero hero--centred hub-hero" data-enter="off" aria-labelledby="hero-h">
          <div className="wrap"><div className="hero-text">
            <div className="hero__c">
              <div className="hero__banner" aria-hidden="true"><Lattice /></div>
              <a className="pill" href="#season"><span>{SEASON.name}</span><span className="muted">Opens {opens}</span></a>
              <h1 id="hero-h">Let’s play a game of <em className="u-fork">ripples</em>. <span className="muted">Alternatives. Divergences.</span></h1>
              <p className="hero__lead">Make your journey through time, one Alse World at a time.</p>
              <div className="btn-row">
                <a className="btn btn--primary" href={portal}>{MAIN}{ARROW}</a>
                <a className="btn btn--secondary" href="#season">See every world</a>
              </div>
            </div>
            <div className="hero__window">
              <div className="ly-piece"><Now lib={library} days={days} opensOn={SEASON.opensOn} base={BASE_PATH} built={built} /></div>
            </div>
          </div></div>
        </section>

        <section className="section" id="season" aria-labelledby="season-h">
          <div className="wrap">
            <div className="grid">
              <div className="span-5 season__text">
                <h2 id="season-h">{SEASON.name}, <em>every</em> world.</h2>
                <p className="t-lead">Any age, any place: a fire, a market, a mountain road, soldiers against emus. Worlds return, never twice in a week, and come back harder.</p>
                <dl className="tiers">
                  {tiers.map((t) => (
                    <div key={t}><dt><Marks n={TIER[t].marks} />{TIER[t].label}</dt><dd>{TIER[t].when}<span>{TIER[t].minutes}</span></dd></div>
                  ))}
                </dl>
              </div>
              <ol className="span-6 start-7 lib ui ui-library" aria-label="The world library">
                {library.map((w) => {
                  const body = (
                    <>
                      <span className="lib__code">Alse World {w.code}<span>{REGION_LABEL[w.region]}</span></span>
                      <span className="lib__title">{w.title}</span>
                      <span className="lib__place">{w.place}, {w.year.replace("about ", "c. ")}</span>
                      <span className="lib__tags">{KIND_LABEL[w.kind]} · {ERA_LABEL[w.era]}</span>
                      <span className="lib__state">{w.status === "playable" ? <><Diamond size={9} /> Playable</> : "In the works"}</span>
                    </>
                  );
                  return (
                    <li key={w.code} className={`lib__w${w.status === "playable" ? " is-open" : ""}`}>
                      {w.slug ? <a href={`${BASE_PATH}/worlds/${w.slug}/`}>{body}</a> : <div>{body}</div>}
                    </li>
                  );
                })}
                {divergent.map((d) => {
                  const parent = library.find((w) => w.code === d.parent);
                  const tier = (["casual", "heroic", "mythic"] as const).find((t) => t === d.tier.toLowerCase()) ?? "casual";
                  if (!parent?.slug) return null;
                  return (
                    <li key={d.code} className="lib__w is-open is-divergent">
                      <a href={`${BASE_PATH}/worlds/${parent.slug}/#${encodeFork({ code: d.parent, tier, moment: d.moment, idea: d.idea, outcome: d.outcome, handle: d.player })}`}>
                        <span className="lib__code">Alse World {d.code}<span>From {d.parent}</span></span>
                        <span className="lib__title">{d.outcome}</span>
                        <span className="lib__place">{parent.place}, {parent.year.replace("about ", "c. ")}</span>
                        <span className="lib__tags">Divergent · by {d.player}</span>
                        <span className="lib__state"><Diamond size={9} /> Play on from here</span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </section>

        <section className="section statement" id="anon" data-moment="word-highlight" aria-label="The Anon">
          <div className="wrap">
            <p className="t-label">The Anon</p>
            <p className="mo-wh__text">Before the first word and after the last, the Anon keeps the <strong>Ledger of Almost</strong>: every world that almost was, and every one you make.</p>
          </div>
        </section>

        <section className="section" id="ledger" aria-labelledby="ledger-h">
          <div className="wrap">
            <div className="grid">
              <div className="span-5">
                <h2 id="ledger-h">The Ledger of <em>Almost</em>.</h2>
                <p className="t-lead" style={{ marginTop: 24 }}>Every portal you open is written into your own ledger, on this device and nowhere else.</p>
                <dl className="tiers" style={{ marginTop: 32 }}>
                  <div><dt>Ingenuity</dt><dd>How specific and clever the idea is<span>Brute force scores low</span></dd></div>
                  <div><dt>Plausibility</dt><dd>Could it have worked, then and there<span>Judged by the period, not today</span></dd></div>
                  <div><dt>Divergence</dt><dd>How far history moves from the record<span>Ripples, counted</span></dd></div>
                </dl>
                <p style={{ marginTop: 24 }}>Your AI scores each fork for fun. Heroic and Mythic forks you send in are read by a person before they take a place on a world’s board.</p>
              </div>
              <div className="span-6 start-7"><Ledger lib={library} base={BASE_PATH} /></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--word">
            <div className="section-head--split">
              <div><h2 id="close-h">Every world that almost was.</h2><p className="t-lead">Free, in your own AI. Alse World {daily.code} is open now.</p></div>
              <a className="btn btn--primary" href={portal}>{MAIN}{ARROW}</a>
            </div>
            <p className="close__word" aria-hidden="true"><Wordmark /></p>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-12 footer__cols">
                <div className="footer__col"><h3>Play</h3><ul><li><a href={portal}>Today’s world</a></li><li><a href="#season">Every world</a></li></ul></div>
                <div className="footer__col"><h3>Read</h3><ul><li><a href="#anon">The Anon</a></li><li><a href="#ledger">Your ledger</a></li></ul></div>
              </div>
            </div>
            <div className="footer__legal"><span>&copy; 2026 alsewhen</span></div>
          </div>
        </div>
      </footer>

      <nav className="actionbar" aria-label="Quick actions"><a className="btn btn--primary" href={portal}>{MAIN}</a></nav>
    </>
  );
}
