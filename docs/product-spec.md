# World Seeds: product spec

Companion to [ADR-001](./ADR-001-world-seeds.md). This document changes as we learn; the ADR records the decision.

## 1. Principles

1. **Fork history, don't reveal it.** The real history is shown upfront because it is the starting point. The value is the player's own idea.
2. **Context before content.** Era, place and "who you are" come first on every page, in that order, before the title.
3. **Global.** Worlds come from every region and era. No region should get more than about a third of the episodes in any quarter.
4. **Neutral.** Describe; don't judge. No political framing, no modern verdicts on historical people, no loaded adjectives. Present events through what people at the time did and recorded.
5. **No AI slop.** Every fact is sourced and checked by a person. Every hook and moment is written by a person. Every seed is playtested. Writing is short and specific, without filler.
6. **Hints are questions, never answers.** The site and the AI may prompt thinking, but neither suggests solutions.
7. **Quiet design, one bold idea.** The bold element is the timeline where your fork branches off from history. Everything else stays calm.

## 2. Episode page (top to bottom)

| # | Block | Purpose |
| :--- | :--- | :--- |
| 1 | **Context readout:** Era, Place (with coordinates), You are; local time; period specs (money, light, how news moves, a domain-specific tool) | Grounds the player before any story text |
| 2 | **Title, hook (1–2 short sentences), "Fork it now" + "Shape your fork"** | One-tap start with defaults |
| 3 | **The record:** a vertical timeline of 4–6 moments; tapping a forkable moment draws the fork branch, and history after it fades | Real history as the thing you fork |
| 4 | **Outcome:** 2–3 figures + one curious detail | What history left behind |
| 5 | **From the archive:** 1–2 primary sources from the time (newspaper, diary, letter, inscription), with links | Authentic voice from the period, never AI-written |
| 6 | **Your fork:** ambition (one choice), kit, first move (optional), hints on request, rules (tone + 2 twists) | Everything optional; defaults work |
| 7 | **Hall of Chaos** + example Fork Card + submit link | Community, curated by a person |
| 8 | **More worlds** | Global slate |
| — | **Dock** (fixed): current fork summary + "Fork it" | Always one tap from playing |
| — | **Launch sheet:** copied status, provider links, `seed.md` link, seed preview/fallback | The handoff to the AI |

**Motion budget.** Movement only marks a state change: the fork branch drawing, history fading, the local-time readout rolling, the selection pill sliding, hints swapping, the sheet sliding up. The page looks complete without JavaScript and respects reduced-motion settings.

## 3. Content model

Defined in `content/types.ts`. Per episode: context, moments (with per-moment scene and hints), outcome, curious detail, dispatches (with a `verified` flag), player role and kit, ambitions (optionally requiring a tone), allowed tones, anachronism, generic hints, hall entries (`creator | community | placeholder`), and a `toVerify` list that must be empty before `status: "published"`.

## 4. The seed (`lib/seed.ts`)

Six rules, kept short on purpose:
1. Referee, not co-author. Never suggest solutions or options. End each turn with "What do you do?"
2. If the player is stuck, give one true detail about the world, never an action.
3. Ask once about vague actions. Resolve by period plausibility under the tone; specific ideas beat brute force; bad ideas fail in interesting ways.
4. People act as people of their time and place. Stay neutral; don't moralise.
5. 60–120 words per turn with a status line first. End in about 8–12 turns.
6. PG-13.

The Fork Card labels its scores "Verdict (for fun)". The scores are never used for ranking.

## 5. Content policy

* **Never:** genocides and mass atrocities, slavery, terrorism, events within living memory that caused mass loss of life, real living people, or forks that work by blaming or targeting a group of people.
* **Serious tone only** (no Chaotic): plagues, famines, wars, disasters with large death tolls.
* **Preferred:** strange-but-true events, everyday problems in a past world, logistics, trade, science and engineering puzzles, and disasters treated with respect.
* **Sources:** at least two reputable sources per episode, and every primary-source excerpt checked word for word.
* **Moderation:** a person reviews every submission. There is a takedown link, and requests are handled within 7 days.

## 6. Launch slate (global; facts to verify before writing)

| World | Place | Year | You are |
| :--- | :--- | :--- | :--- |
| Pudding Lane, 1 AM | London, England | 1666 | A lodging clerk |
| Too Much Gold | Cairo, Mamluk Egypt | 1324 | A money-changer as Mansa Musa's caravan arrives |
| Stone for the King | Wadi al-Jarf, Egypt | c. 2560 BCE | A boat crew member under the inspector Merer |
| Rice That Isn't There | Osaka, Japan | 1730 | A rice broker at the Dojima exchange |
| The Street That Danced | Strasbourg | 1518 | A town physician |
| The Knotted Message | Andes, Inca road network | c. 1500 | A chasqui relay runner |
| The Emu Campaign | Western Australia | 1932 | A wheat farmer |

The slate still needs: South Asia, Southeast Asia, West/Central Africa beyond Mali, the Americas after 1600, Oceania beyond Australia.

## 7. Operations

* **Cadence:** launch with 6 finished episodes, then one a week. Episodes don't go out of date; the weekly Hall of Chaos digest is the reason to come back.
* **Per episode (~2.5–3 h):** research and sources (1 h), writing (45 min), playtest 2–3 combinations on 3 AIs (45 min), verification pass (15 min).
* **Weekly:** curation (30–45 min) and distribution (2 h). Early on, distribution matters as much as writing.
* **Before publishing:** `toVerify` is empty, all dispatches are `verified: true`, the seed passes playtests, and placeholder Hall entries are replaced with real creator runs.

## 8. Measuring

* **Primary (qualitative):** watch 5–10 people play without help. Do they pick a moment? Write a move? Finish? Share the card?
* **Secondary:** Fork Cards submitted per episode, and returning visitors.
* **Instrumentation:** `lib/track.ts` events (`quick_fork`, `moment_select`, `copy_seed`, `copy_failed`, `launch_provider`…), wired to GoatCounter or Cloudflare Web Analytics. Never record what the player typed.
* **Success definition:** *to be decided by the author* (see the ADR's open question).

## 9. Next

1. Check every `toVerify` item and both dispatches against sources (this needs network access to the source sites).
2. Playtest the seed on ChatGPT, Claude and Gemini. Trim any rule they ignore.
3. A "share your Fork Card as an image" tool (built in the browser, £0).
4. Write episodes 2–6 from the slate.
5. Add the analytics counter and the submission form; replace the placeholder links.
