import Link from "next/link";
import { episodes, planned } from "@/content";
import { Footer, TopBar } from "@/components/Chrome";
import { MoreWorlds } from "@/components/MoreWorlds";

export default function Home() {
  const current = episodes[episodes.length - 1];

  return (
    <>
      <TopBar />
      <main>
        <section className="wrap home-hero">
          <span className="label">A new world every week</span>
          <h1>History you can fork.</h1>
          <p>Real moments from around the world. You know how they ended. Your idea changes them, and your own AI plays it out.</p>
        </section>

        <section className="wrap" aria-label="Current world" style={{ paddingBottom: 48 }}>
          <Link href={`/worlds/${current.slug}/`} className="feature">
            <div className="feature-top">
              <div>
                <span className="label">Era</span>
                <span className="mono">{current.context.year}</span>
              </div>
              <div>
                <span className="label">Place</span>
                <span className="mono">{current.context.place}, {current.context.region}</span>
              </div>
              <div>
                <span className="label">You are</span>
                <span className="mono">{current.context.perspective}</span>
              </div>
            </div>
            <div className="feature-body">
              <span className="label">World {String(current.number).padStart(3, "0")} · now playing</span>
              <span className="feature-title">{current.title}</span>
              <span style={{ color: "var(--muted)" }}>{current.hook}</span>
            </div>
          </Link>
        </section>

        <section className="section" id="how" aria-labelledby="how-h">
          <div className="wrap">
            <div className="section-head"><h2 id="how-h">How it works</h2></div>
            <ol className="steps">
              <li><span className="label">01</span><b>Read the record</b><span>What really happened, moment by moment.</span></li>
              <li><span className="label">02</span><b>Pick a moment, make a move</b><span>Step in where you like. The idea is yours.</span></li>
              <li><span className="label">03</span><b>Fork it into your AI</b><span>It referees. It never solves it for you.</span></li>
            </ol>
          </div>
        </section>

        <section className="section" id="worlds" aria-label="Worlds">
          <div className="wrap">
            <MoreWorlds worlds={planned} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
