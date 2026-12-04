import type { Dispatch, Episode } from "@/content/types";
import { BASE_PATH, SITE_URL, library, SEASON } from "@/content";
import { leaderboard } from "@/content/leaderboard";
import { PlayFrame, Diamond } from "@/components/PlayFrame";
import { WorldsBoard } from "@/components/WorldsBoard";

const MAIN = "Open Portal";
export const ARROW = (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
/** Period setting for the clippings: the long s (ſ) inside words, as 17th-century printers set it. Display only. */
const longS = (t: string) => t.replace(/s(?=[a-z])(?![fbk])/g, "ſ");
/** Period text that screen readers hear in plain spelling. */
const Period = ({ text }: { text: string }) => (<><span aria-hidden="true">{longS(text)}</span><span className="sr">{text}</span></>);

/** One source, set as its kind was made: a printed newspaper, a printed edition of a diary, or (before print) the object itself. */
function Source({ d }: { d: Dispatch }) {
  if (d.kind === "newspaper") {
    const [lead, ...rest] = d.excerpt.split("");
    return (
      <article className="gz">
        <p className="gz__num">Numb. {d.source.replace(/\D+/g, "")}.</p>
        <p className="gz__mast">{d.source.replace(/,.*$/, "")}.</p>
        <p className="gz__auth"><Period text="Published by Authority." /></p>
        <p className="gz__date">{d.date}</p>
        <blockquote className="gz__body"><p><span className="gz__init" aria-hidden="true"><span>{lead}</span></span><span className="sr">{lead}</span><Period text={rest.join("")} /></p></blockquote>
      </article>
    );
  }
  if (d.kind === "diary" || d.kind === "letter") return (
    <article className="bk">
      <p className="bk__run"><Period text={d.source} /></p>
      <p className="bk__date">{d.date}.</p>
      <blockquote className="bk__body">{d.excerpt}</blockquote>
      {d.speaker && <p className="bk__who">{d.speaker}</p>}
    </article>
  );
  // Before print: the object, a plain frame, the excerpt in a named translation. No imitation scripts.
  return (
    <article className={`af af--${d.kind}`}>
      <p className="af__kind"><span>{d.kind}</span><span>{d.object?.material}</span></p>
      <p className="af__src">{d.source}<span>{d.date}</span></p>
      <blockquote className="af__body">{d.excerpt}</blockquote>
      {d.speaker && <p className="af__who">{d.speaker}</p>}
      {d.object && <dl className="af__meta"><div><dt>Held at</dt><dd>{d.object.heldAt}</dd></div><div><dt>Translation</dt><dd>{d.object.translator}</dd></div></dl>}
    </article>
  );
}

/** The wordmark: upright "alse", italic "when", and the red diamond as its full stop. */
export const Wordmark = () => (
  <span className="wm"><span className="wm__alse">alse</span><span className="wm__when">when</span><span className="wm__dot" aria-hidden="true" /></span>
);

/** The lattice arrives in patches: a 100px mask grid, each 2x2 block given a scattered delay (deterministic, so the server and client agree). */
const CELL = 100, COLS = 13, ROWS = 7; // covers the banner: at most 1280 wide, about 420 tall
const PATCHES = Array.from({ length: COLS * ROWS }, (_, i) => {
  const x = i % COLS, y = Math.floor(i / COLS);
  const h = (a: number, b: number) => (((a * 73856093) ^ (b * 19349663)) >>> 0) % 997 / 997;
  return { x: x * CELL, y: y * CELL, d: Math.round(h(x >> 1, y >> 1) * 820 + h(x, y) * 160) };
});

/** The compass lattice from the brand card, drawn once and tiled. */
export const Lattice = () => (
  <svg className="lattice" aria-hidden="true" focusable="false">
    <defs>
      <mask id="lattice-m" maskUnits="userSpaceOnUse" x="0" y="0" width={COLS * CELL} height={ROWS * CELL}>
        {PATCHES.map((c) => <rect key={`${c.x}-${c.y}`} className="lattice__patch" x={c.x} y={c.y} width={CELL} height={CELL} fill="#fff" style={{ animationDelay: `${c.d}ms` }} />)}
      </mask>
      <pattern id="lattice" width="200" height="200" patternUnits="userSpaceOnUse">
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <circle cx="0" cy="0" r="100" /><circle cx="200" cy="0" r="100" /><circle cx="0" cy="200" r="100" /><circle cx="200" cy="200" r="100" /><circle cx="100" cy="100" r="100" />
        </g>
        <g fill="currentColor">
          {[[0, 0], [200, 0], [0, 200], [200, 200], [100, 100]].map(([x, y]) => (
            <path key={`${x}-${y}`} d={`M${x} ${y - 6}l1.6 4.4 4.4 1.6-4.4 1.6-1.6 4.4-1.6-4.4-4.4-1.6 4.4-1.6z`} />
          ))}
        </g>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#lattice)" mask="url(#lattice-m)" />
  </svg>
);

const seasonDay = new Date(SEASON.opensOn + "T12:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long" });

export function World({ ep }: { ep: Episode }) {
  const pageUrl = `${SITE_URL}${BASE_PATH}/worlds/${ep.slug}/`;
  const c = ep.context;
  const first = ep.dispatches[0];
  const name = `Alse World ${ep.code}`;
  const forkable = ep.moments.filter((m) => m.forkable);

  return (
    <>
      <header className="nav nav--split">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">Skip to content</a>
          <a className="nav__logo" href={`${BASE_PATH}/`} aria-label="alsewhen, all worlds"><Wordmark /></a>
          <nav className="nav__links" aria-label="Main">
            <div className="nav__item"><a className="nav__link" href="#play">Play</a></div>
            <div className="nav__item"><a className="nav__link" href="#archive">Sources</a></div>
            <div className="nav__item"><a className="nav__link" href="#worlds">Worlds</a></div>
          </nav>
          <div className="nav__actions"><a className="btn btn--primary" href="#play">{MAIN}</a></div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero hero--centred" data-enter aria-labelledby="hero-h">
          <div className="wrap"><div className="hero-text">
            <div className="hero__c">
              <div className="hero__banner" aria-hidden="true"><Lattice /></div>
              <a className="pill" href="#archive"><span>{name}</span><span className="muted">{c.place}, {c.year}</span></a>
              <h1 id="hero-h">Let’s play a game of <em className="u-fork">ripples</em>. <span className="muted">Alternatives. Divergences.</span></h1>
              <p className="hero__lead">Make your journey through time, one Alse World at a time.</p>
              <div className="btn-row">
                <a className="btn btn--primary" href="#play">{MAIN}{ARROW}</a>
                <a className="btn btn--secondary" href="#archive">Read the sources</a>
              </div>
            </div>
            <div className="hero__window" role="img" aria-label={`${name}. Era ${c.year}. Place ${c.place}, ${c.region}. You are ${lower(c.perspective)}.`}>
              <div className="ly-piece wc ui ui-world-card" aria-hidden="true">
                <div className="wc__bar"><Diamond /><b>{name}</b><span className="wc__title">{ep.title}</span><span className="sp" /><span className="wc__date">{ep.moments[0].day} {c.year}</span></div>
                <dl className="wc__facts">
                  <div><dt>Era</dt><dd>{c.year}</dd><small>{c.eraNote}</small></div>
                  <div><dt>Place</dt><dd>{c.place}</dd><small>{c.region}</small></div>
                  <div><dt>You are</dt><dd>{c.perspective}</dd><small>{c.perspectiveNote}</small></div>
                </dl>
                <ol className="wc__line">
                  {forkable.map((m) => (
                    <li key={m.id}><b>{m.title}</b><span>{m.day}{m.time ? `, ${m.time}` : ""}</span></li>
                  ))}
                </ol>
              </div>
            </div>
          </div></div>
        </section>

        <section className="section" id="play" aria-labelledby="play-h">
          <div className="wrap">
            <div className="grid">
              <h2 id="play-h" className="span-5">Make your move, <em className="u-fork">Grandmaster</em>.</h2>
              <p className="span-6 start-7">Choose where you step into the record, how big you play, and your opening piece. Your AI thinks it through with you and plays out every ripple.</p>
            </div>
            <PlayFrame ep={ep} pageUrl={pageUrl} />
          </div>
        </section>

        <section className="section" id="archive" aria-labelledby="archive-h">
          <div className="wrap">
            <div className="grid">
              <div className="span-5">
                <h2 id="archive-h">Sources from {c.year}</h2>
                <p className="t-lead" style={{ marginTop: 24 }}>{ep.sourcesNote}</p>
                <p style={{ marginTop: 24 }}><a className="link" href={first.url} target="_blank" rel="noopener noreferrer">Read {first.source.replace(/,.*$/, "")}</a></p>
              </div>
              <figure className="span-6 start-7 papers ui ui-sources">
                {ep.dispatches.map((d, i) => <Source key={i} d={d} />)}
                <dl className="outcome ui ui-outcome">
                  {ep.outcome.map((o) => (<div key={o.label}><dd>{o.value}</dd><dt>{o.label}</dt></div>))}
                </dl>
              </figure>
            </div>
          </div>
        </section>

        <section className="section statement" id="statement" data-moment="word-highlight" aria-label="Why play">
          <div className="wrap">
            <p className="t-label">Why play</p>
            <p className="mo-wh__text">Any AI can tell you {ep.known}. The seed makes yours a companion that thinks with you and runs a world that plays fair, so what happens next is <strong>what you two decide</strong>.</p>
          </div>
        </section>

        <section className="section" id="worlds" aria-labelledby="worlds-h">
          <div className="wrap">
            <div className="grid">
              <h2 id="worlds-h" className="span-6">{SEASON.name}. <span className="muted">Your worlds.</span></h2>
              <p className="span-6 start-7">From {seasonDay}, a new Alse World opens every day. Play it, paste your Fork Card back here, and send your best fork in for the leaderboard.</p>
            </div>
            <WorldsBoard ep={ep} others={library.filter((w) => w.code !== ep.code)} board={leaderboard} pageUrl={pageUrl} />
          </div>
        </section>
      </main>

      <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--word">
            <div className="section-head--split">
              <div><h2 id="close-h">Every world that almost was.</h2><p className="t-lead">Free, in your own AI. {name} is open now.</p></div>
              <a className="btn btn--primary" href="#play">{MAIN}{ARROW}</a>
            </div>
            <p className="close__word" aria-hidden="true"><Wordmark /></p>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-12 footer__cols">
                <div className="footer__col"><h3>Play</h3><ul><li><a href={`${BASE_PATH}/`}>All worlds</a></li><li><a href="#worlds">My worlds</a></li></ul></div>
                <div className="footer__col"><h3>Read</h3><ul><li><a href="#archive">Sources</a></li><li><a href="#statement">Why play</a></li></ul></div>
              </div>
            </div>
            <div className="footer__legal"><span>&copy; 2026 alsewhen</span></div>
          </div>
        </div>
      </footer>

      <nav className="actionbar" aria-label="Quick actions"><a className="btn btn--primary" href="#play">{MAIN}</a></nav>
    </>
  );
}
