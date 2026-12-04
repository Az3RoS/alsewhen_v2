"use client";

import { useState } from "react";
import { rateRun, type Run } from "@/lib/almanac";
import { nextOpening } from "@/lib/schedule";
import { REPO_URL, SEASON } from "@/content";

export const AI_FEEL = ["Fought", "Quarrelled", "Reasoned", "Brainstormed", "Ignored it"];
export const FUN = ["Not at all", "Not really", "Ya, a bit", "Yes, of course", "You bet"];

const QUESTIONS = [
  { key: "ai" as const, ask: "How was it with your AI?", labels: AI_FEEL },
  { key: "fun" as const, ask: "Did you have fun?", labels: FUN },
];

/** Two quick questions after a card is filed, in the card's own slot, one at a time. Optional, skippable, kept in this browser. */
export function Feedback({ run, onDone }: { run: Run; onDone: () => void }) {
  const [step, setStep] = useState(0);
  const [vals, setVals] = useState<(number | undefined)[]>([undefined, undefined]);
  const [noting, setNoting] = useState(false);
  const [note, setNote] = useState("");

  const next = () => {
    const v = vals[step];
    if (v !== undefined) rateRun(run.id, { [QUESTIONS[step].key]: v });
    setStep(step + 1);
  };
  const sendUrl = () => {
    const tier = run.card?.tier || run.tier;
    const q = {
      template: "feedback.yml",
      title: `Feedback: Alse World ${run.worldCode}`,
      world: `Alse World ${run.worldCode}${tier ? ` · ${tier}` : ""}`,
      companion: vals[0] !== undefined ? AI_FEEL[vals[0]] : "",
      fun: vals[1] !== undefined ? FUN[vals[1]] : "",
      message: note.slice(0, 1000),
    };
    return `${REPO_URL}/issues/new?${Object.entries(q).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&")}`;
  };

  if (step < QUESTIONS.length) {
    const q = QUESTIONS[step];
    const v = vals[step];
    const id = `fb-${run.id}-${q.key}`;
    return (
      <div className="fb" key={step}>
        <p className="fb__meta pf__mono"><span>Filed · {step + 1} of 2</span><button type="button" className="fb__skip" onClick={onDone}>Skip</button></p>
        <label className="fb__ask" htmlFor={id}>{q.ask}</label>
        <p className="fb__word" aria-hidden="true"><span key={v ?? "none"} className={v === undefined ? "is-idle" : ""}>{v === undefined ? "Slide to answer" : q.labels[v]}</span></p>
        <input
          id={id} className="fb__range" type="range" min={0} max={4} step={1}
          value={v ?? 2} data-set={v !== undefined || undefined}
          style={{ "--fb": `${((v ?? 2) / 4) * 100}%` } as React.CSSProperties}
          aria-valuetext={v === undefined ? "Not answered" : q.labels[v]}
          onChange={(e) => setVals(vals.map((x, i) => (i === step ? +e.target.value : x)))}
          onPointerDown={(e) => { if (v === undefined) setVals(vals.map((x, i) => (i === step ? +(e.currentTarget.value) : x))); }}
        />
        <div className="run__acts"><button type="button" className="pf__link" onClick={next} disabled={v === undefined}>{step === 0 ? "Next" : "Done"}</button></div>
      </div>
    );
  }

  return (
    <div className="fb" key="end">
      <p className="fb__meta pf__mono"><span>Filed · Alse World {run.worldCode}</span></p>
      <p className="fb__ask">Thank you. Kept in this browser.</p>
      {noting ? (
        <input className="fb__note" type="text" maxLength={1000} placeholder="Anything you want us to know?" aria-label="Anything you want us to know?" value={note} onChange={(e) => setNote(e.target.value)} autoFocus />
      ) : (
        <p className="fb__next">{nextOpening(SEASON)}</p>
      )}
      <div className="run__acts">
        {noting ? (
          <a className="pf__link fb__send" href={sendUrl()} target="_blank" rel="noopener noreferrer" onClick={onDone} title="Opens GitHub. What you send is public there.">Send it (opens GitHub)</a>
        ) : (
          <button type="button" className="pf__link" onClick={() => setNoting(true)}>Leave us a note</button>
        )}
        <button type="button" className="pf__link" onClick={onDone}>Back to the card</button>
      </div>
    </div>
  );
}
