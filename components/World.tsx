import type { Episode } from "@/content/types";
import { BASE_PATH, SITE_URL, planned } from "@/content";
import { PlayFrame } from "@/components/PlayFrame";

const MAIN = "Start this world";
const ARROW = (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
);
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

const SEED_RULES = `# What the seed tells your AI\n1. Referee your move. Never suggest\n   a solution or a list of options.\n2. If you are stuck, give one true\n   fact about the world. Never an\n   action.\n3. Ask once if a move is vague.\n4. Stay neutral. Do not moralise.`;

const QUESTIONS = [
  ["What is the price?", "Nothing. World Seeds is free. The game runs in your own AI account, under that AI’s own limits."],
  ["Which AI plays the game?", "Any chat AI that takes pasted text. We link ChatGPT, Claude, Gemini and Copilot. How well each plays the referee differs."],
  ["Does the game tell me what to do?", "The seed tells it not to. It referees your move and, if you are stuck, gives one fact about the world, never an action."],
  ["Is the history accurate?", "Each world links its period sources. Your AI invents the rest of the scene and can get details wrong, so treat it as a game, not a textbook."],
  ["Does the game keep my move?", "It stays in your browser until you copy the seed into your AI. World Seeds stores nothing about you."],
] as const;

export function World({ ep }: { ep: Episode }) {
  const pageUrl = `${SITE_URL}${BASE_PATH}/worlds/${ep.slug}/`;
  const seedUrl = `${pageUrl}seed.md`;
  const [gazette, diary] = ep.dispatches;
  const c = ep.context;

  return (
    <>
      <header className="nav nav--split">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">Skip to content</a>
          <a className="nav__logo" href="#top"><span className="mark" data-mark="arc" aria-hidden="true" />World Seeds</a>
          <nav className="nav__links" aria-label="Main">
            <div className="nav__item"><a className="nav__link" href="#play">Play</a></div>
            <div className="nav__item"><a className="nav__link" href="#archive">Sources</a></div>
            <div className="nav__item"><a className="nav__link" href="#worlds">Worlds</a></div>
            <div className="nav__item"><a className="nav__link" href="#questions">Questions</a></div>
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
              <a className="pill" href="#archive"><span>World {String(ep.number).padStart(3, "0")}</span><span className="muted">The Great Fire of London</span></a>
              <h1 id="hero-h" aria-label="A history game for your own AI">A history game for your own AI</h1>
              <p className="hero__lead">World 001 is the Great Fire of London, {c.year}. Pick your moment, write your own move, and your AI referees the result. Works in ChatGPT, Claude, Gemini and Copilot.</p>
              <div className="btn-row">
                <a className="btn btn--primary" href="#play">{MAIN}{ARROW}</a>
                <a className="btn btn--secondary" href="#archive">Read the sources</a>
              </div>
            </div>
            <div className="hero__window" data-fx="painterly-landscape" data-fx-seed="7" role="img" aria-label={`World card. Era ${c.year}. Place ${c.place}, ${c.region}. You are ${lower(c.perspective)}.`}>
              <div className="ly-piece wc ui ui-world-card" aria-hidden="true">
                <div className="wc__bar"><span className="wc__dots"><i /><i /><i /></span><svg className="wc__ico" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 17c0-6 4-9 12-9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /><circle cx="6" cy="17" r="2.2" fill="currentColor" /></svg><span><b>World {String(ep.number).padStart(3, "0")}</b> · {ep.title}</span><span className="sp" /><span>Sun 2 Sep {c.year}</span></div>
                <dl className="wc__facts">
                  <div><dt>Era</dt><dd>{c.year}</dd><small>{c.eraNote}</small></div>
                  <div><dt>Place</dt><dd>{c.place}</dd><small>{c.region}</small></div>
                  <div><dt>You are</dt><dd>{c.perspective}</dd><small>{c.perspectiveNote}</small></div>
                </dl>
                <ol className="wc__line">
                  {ep.moments.filter((m) => m.forkable).map((m) => (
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
              <h2 id="play-h" className="span-5">Play World 001</h2>
              <p className="span-6 start-7">The list is the record. Choose where you step in, how big you are thinking and what you do first. Your choices go into the seed your AI reads.</p>
            </div>
            <PlayFrame ep={ep} pageUrl={pageUrl} seedUrl={seedUrl} />
          </div>
        </section>

        <section className="section" id="archive" aria-labelledby="archive-h">
          <div className="wrap">
            <div className="grid">
              <div className="span-5">
                <h2 id="archive-h">Sources from {c.year}</h2>
                <p className="t-lead" style={{ marginTop: 24 }}>A newspaper report and a diary entry from the week of the fire. Read how it looked to the people in it, then change it.</p>
                <p style={{ marginTop: 24 }}><a className="link" href={gazette.url} target="_blank" rel="noopener noreferrer">Read the Gazette report</a></p>
              </div>
              <figure className="span-6 start-7 papers ui ui-sources">
                <article className="paper">
                  <div className="paper__head"><span>{gazette.source}</span><span>{gazette.date}</span></div>
                  <blockquote>{gazette.excerpt}</blockquote>
                </article>
                <article className="paper paper--note">
                  <div className="paper__head"><span>{diary.source}</span><span>{diary.date}</span></div>
                  <blockquote>{diary.excerpt}</blockquote>
                </article>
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
            <p className="mo-wh__text">Any AI can tell you how the Great Fire ended. The seed tells yours to referee and never to suggest a move, so what happens next starts with <strong>your idea</strong>.</p>
          </div>
        </section>

        <section className="section ground-inverse" id="card" aria-labelledby="card-h">
          <div className="wrap">
            <div className="grid">
              <div className="span-5">
                <h2 id="card-h">Your game ends with a Fork Card</h2>
                <p className="t-lead" style={{ marginTop: 24 }}>When the game ends, it prints your moment, your best idea and what became of London. Send the card in and a person picks the best forks for the Hall of Chaos.</p>
                <p style={{ marginTop: 24 }}><a className="link" href="mailto:hello@worldseeds.example?subject=Fork%20Card">Send your Fork Card</a></p>
                <ol className="forksteps">
                  <li><b>Your AI prints it</b><span>Your moment, ambition, best idea and the outcome.</span></li>
                  <li><b>You send it in</b><span>By email, with the card pasted as it is.</span></li>
                  <li><b>A person picks</b><span>The most ingenious forks go into the Hall of Chaos. Scores never decide.</span></li>
                </ol>
              </div>
              <figure className="span-6 start-7 figure0"><pre className="forkcard ui ui-fork-card" aria-label="A Fork Card">{`=== WORLD SEED · FORK CARD ===
World: ${ep.title} (${c.region}, ${c.year})
Fork: The Lord Mayor arrives · Save the City · Balanced
Your idea: Bucket chain from the river, paid in bread
Outcome: The lane stands. The baker sends you a bill.
Verdict (for fun): Ingenuity 4/5 · Plausibility 3/5 · Divergence 4/5
Turns: 9
Play it: ${pageUrl}
==============================`}</pre></figure>
            </div>
          </div>
        </section>

        <section className="section" id="worlds" aria-labelledby="worlds-h">
          <div className="wrap">
            <div className="grid">
              <h2 id="worlds-h" className="span-5">The next {planned.length} worlds</h2>
              <p className="span-6 start-7">One new world a week, from every region and era.</p>
            </div>
            <div className="grid" style={{ marginTop: 48 }}>
              {planned.map((w, i) => (
                <article className={`card card--row card--open span-${[6, 3, 3, 4, 4, 4][i]}`} key={w.place + w.year}>
                  <h3>{w.place}, {w.year}</h3>
                  <p>You are {lower(w.perspective)}.</p>
                  <div className="panel"><div className="wp ui ui-wp"><span className="wp__year">{w.title}</span><span className="wp__place">{w.region}</span></div></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="questions" aria-labelledby="questions-h">
          <div className="wrap">
            <div className="grid">
              <div className="span-5">
                <h2 id="questions-h">Questions</h2>
                <p style={{ marginTop: 24 }}>Short answers about price, AIs and accuracy.</p>
                <svg className="faq__ico" width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true"><circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2" /><path d="M12.5 12.5a3.5 3.5 0 1 1 5 3.2c-1 .5-1.5 1.2-1.5 2.3M16 22.5v.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                <figure className="seedrules ui ui-seed"><pre>{SEED_RULES}</pre></figure>
              </div>
              <div className="span-6 start-7 faq">
                {QUESTIONS.map(([q, a]) => (
                  <div className="faq__item" key={q}><h3>{q}</h3><p>{a}</p></div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer closing footer--statement" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--word">
            <div className="section-head--split">
              <div><h2 id="close-h">Change the Great Fire of London</h2><p className="t-lead">Free, and it plays in your own AI.</p></div>
              <a className="btn btn--primary" href="#play">{MAIN}{ARROW}</a>
            </div>
            <p className="close__word" aria-hidden="true">World Seeds</p>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-12 stack-4">
                <a className="nav__logo" href="#top"><span className="mark" data-mark="arc" aria-hidden="true" />World Seeds</a>
                <p className="footer__lede">A history game you play in your own AI.</p>
              </div>
              <div className="span-12 footer__cols"><div className="footer__col"><h3>Play</h3><ul><li><a href="#play">Pick a moment</a></li><li><a href="#card">Fork Card</a></li></ul></div>
              <div className="footer__col"><h3>Read</h3><ul><li><a href="#archive">Sources</a></li><li><a href="#worlds">Worlds</a></li><li><a href="#questions">Questions</a></li></ul></div></div>
            </div>
            <div className="footer__legal"><span>&copy; 2026 World Seeds</span></div>
          </div>
        </div>
      </footer>

      <nav className="actionbar" aria-label="Quick actions"><a className="btn btn--primary" href="#play">{MAIN}</a></nav>
    </>
  );
}
