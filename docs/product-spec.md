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

The home page shows the latest world; its permanent address is `/worlds/<slug>/`. One kit hero, then one or two screens per section at 1440x900.

| Section | What it holds |
| :--- | :--- |
| Nav | Play, Sources, Worlds, Questions, and the one main action "Start this world" |
| Hero (`centred`) | Pill (world number and title), h1 "A history game for your own AI", a lead that names the world and its year, two buttons, and the **world card**: Era, Place and You are, large, plus the four forkable moments |
| Play (`#play`) | One app window: the record as a timeline on the left, and on the right the ambition, the player's own first move with a "Stuck? Ask for a question" hint, the rules, and the main action. Choosing it copies the seed and shows links to ChatGPT, Claude, Gemini and Copilot |
| Sources (`#archive`) | One newspaper report and one diary entry from the week, each linking to its source, plus what the event left behind |
| Why play | The one dealt moment (`word-highlight`): a statement that turns to full ink word by word |
| Fork Card (`#card`) | What the AI prints when the game ends, and how a person picks the best forks |
| Worlds (`#worlds`) | The next six worlds, each with place, year, the event and who you are |
| Questions | Five answers, plus the rules the seed gives the AI |
| Close and footer | The main action again, the name set large, links |

At 390 wide a fixed action bar carries the main action once the hero's button has scrolled away.

**Motion** is the kit's: the hero's entrance, hover and press on every control, and the one scroll moment. Nothing animates on scroll except that moment, and everything rests under reduced motion.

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

## 8. Quality gate

`gate.mjs` runs the kit's checks in a real browser at 1440 and 390, plus copy lint. Current result: **GATE: PASS**, with one waiver:

* `card-layout` on `section#worlds`: six planned worlds are one kind of item and meant to be compared, so they share one card.

Also run by hand and clean: the layout checker at 1440, 1024, 820, 768 and 390; copy lint (0 fail, 0 warn). The full consistency checker still lists spacing warnings and some tablet and phone section-gap findings; the gate does not block on them. Perf: one request reported for `/#g` that a separate network trace of the page could not reproduce.

## 9. Measuring

* **Primary (qualitative):** watch 5 to 10 people play without help. Do they pick a moment, write a move, finish, share the card?
* **Secondary:** Fork Cards submitted per episode, and returning visitors.
* **Instrumentation:** none wired yet. Use GoatCounter or Cloudflare Web Analytics, and never record what the player typed.
* **Success definition:** to be decided by the author (see the ADR's open question).

## 10. Next

1. Verify every `toVerify` item and both archive excerpts against their sources (needs network access to the source sites).
2. Playtest the seed on ChatGPT, Claude and Gemini; trim any rule they ignore.
3. Real icons for the four AIs and real photographs or facsimiles for the archive (the build environment could not reach the icon CDN or Wikimedia).
4. A Fork Card submission form and an RSS feed (both are placeholders today).
5. Write worlds 2 to 6 from the slate, each verified before publishing.
