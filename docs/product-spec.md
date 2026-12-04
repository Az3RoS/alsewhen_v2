# alsewhen: product spec

Companion to [ADR-001](./ADR-001-world-seeds.md). This document changes as we learn; the ADR records the decision.

## 1. Principles

1. **Fork history, don't reveal it.** The real history is shown upfront because it is the starting point. The value is the player's own idea.
2. **Context before content.** Era, place and "who you are" come first on every page, in that order, before the title.
3. **Global.** Worlds come from every region and era. No region should get more than about a third of the episodes in any quarter.
4. **Neutral.** Describe; don't judge. No political framing, no modern verdicts on historical people, no loaded adjectives. Present events through what people at the time did and recorded.
5. **No AI slop.** Every fact is sourced and checked by a person. Every hook and moment is written by a person. Every seed is playtested. Writing is short and specific, without filler.
6. **Your AI is your companion.** It may suggest anything the player asks for; the site's hints stay questions. The world plays fair, and the card says whose idea it was.
7. **Quiet design, one bold idea.** The bold element is the timeline where your fork branches off from history. Everything else stays calm.

## 2. Pages

### The hub (`/`)

| Section | What it holds |
| :--- | :--- |
| Nav | The wordmark; Today, Worlds, Ledger; "Open Portal" to today's world |
| Hero (`centred`) | The lattice banner, a pill with the season and its opening date, the ripples headline and lead, then **what is open now**: three slots, Today (Casual), This week (Heroic) and This month (Mythic), each with its difficulty marks. A slot that has not opened says when it will. Before the season, Today shows a preview world |
| Season (`#season`) | The three tiers and when they open, and **the library**: every world with its code, title, place and year, region, kind and era, playable or in the works |
| The Anon | The dealt moment (`word-highlight`): the lore line |
| Ledger (`#ledger`) | What a Fork Card scores, and **your ledger**: worlds played, forks filed, weeks in a row and the last three entries, each linking back to its world. One fixed height, empty or full |
| Close and footer | As on a world page |

### A world page (`/worlds/<slug>/`)
 Each world is named **Alse World** plus a three-character code with at least one digit (Alse World JR6 is the Great Fire of London). One kit hero, then one or two screens per section at 1440x900.

| Section | What it holds |
| :--- | :--- |
| Nav | The wordmark; Play, Sources, Worlds; the one main action "Start this world" |
| Hero (`centred`) | The compass lattice as a banner behind: pill (world name and year), h1 "Let’s play a game of *ripples*. Alternatives. Divergences." (the client's own words), the lead naming the category, two buttons, then the **world card**: Era, Place and You are, large, and the four forkable moments on the fork line |
| Play (`#play`), "Make your move, Grandmaster." | One window. Across the top of the record, the **tier switch** (Casual, Heroic, Mythic; a tier the world has no content for says "Not written yet"; `?tier=heroic` opens one from the hub). **Heroic** swaps the ambition for its stated goal, closes two squares on the board, and locks Permadeath on and the anachronism off. **Mythic** locks the moment, Realism, Permadeath and your own move. The window keeps one height in every tier and state. Then: the record as a timeline (history dotted, your fork solid red) on the left. On the right: your ambition; the **opening board**, four authored moves as chess squares (queen, rook, bishop, knight) where your piece glides to the one you pick, a knight in an L; "Play your own move" swaps the board for a text box; the rules; **your line** in move notation; Start. Starting copies the seed, saves the game to My worlds, and swaps your line for links: ChatGPT and Claude open with the seed filled in, Gemini and Copilot take a paste |
| Sources (`#archive`) | The London Gazette set as printed in 1666 (masthead, rules, a hatched factotum initial, the long ſ shown on screen with plain text for screen readers) and a page from a printed edition of Pepys's diary, plus what the fire left behind |
| Why play | The dealt moment (`word-highlight`) |
| Season 1 (`#worlds`) | **My worlds** (left): games played, forks filed, weeks in a row, the season's stamps (played, open, the next one with a countdown, then by date), and the latest game with "Add my Fork Card" (or "Add a Fork Card" for a game played elsewhere; the card's world code files it), "Paste from clipboard" and "Copy my result". **Leaderboard** (right): your best fork, then Most ingenious, Most plausible and Biggest divergence, each filled only by checked cards |
| Close and footer | On ink: the brand line "Every world that almost was.", the main action, the wordmark set large |

**Why people come back.** A new world each week with a visible countdown; a weekly streak; stamps that fill a season; pasting the Fork Card back closes each game and builds a personal almanac; one tap copies a result to share; the leaderboard rewards the most ingenious idea, judged by a person.

**Motion** is the kit's (hero entrance, hover and press, the one scroll moment), plus the fork line moving with your chosen moment. Nothing rotates; diamonds are drawn shapes.

## 3. Content model

Defined in `content/types.ts`. Per episode: context, moments (with per-moment scene and hints), outcome, curious detail, dispatches (with a `verified` flag), player role and kit, ambitions (optionally requiring a tone), allowed tones, anachronism, generic hints, hall entries (`creator | community | placeholder`), and a `toVerify` list that must be empty before `status: "published"`.

## 4. The seed (`lib/seed.ts`)

Six rules, kept short on purpose:
1. Two parts: the player's companion (suggests, argues, brainstorms as asked; never chooses for the player) and the world (describes what happens). End each turn with "What do you do?"
2. The world plays fair, whoever had the idea: each action plays through to its result in the same turn, with the status updated; specific, period-aware ideas beat brute force; good ideas still cost something. Ask how (or work it out together) when an action only names an aim.
3. Never bend the record without saying so; where it is silent, say so.
4. People act as people of their time and place. Stay neutral; don't moralise.
5. 60–120 words per turn with a status line first. End in about 8–12 turns.
6. PG-13.

The Fork Card labels its scores "Verdict (for fun)". The scores are never used for ranking. The card carries a `Tier:` line.

**Tiers in the seed.** Casual sends the ambition. Heroic sends its goal (met or missed), the world's fixed facts, the people who push back, and 12–16 turns. Mythic sends its goal, its fixed facts, "one try", and asks the referee to follow the fork forward to a set year in three to five jumps before the card. The companion and fair-world rules hold in every tier; `lib/seed.test.ts` checks them.

## 5. Content policy

* **Never:** genocides and mass atrocities, slavery, terrorism, events within living memory that caused mass loss of life, real living people, or forks that work by blaming or targeting a group of people.
* **Serious tone only** (no Chaotic): plagues, famines, wars, disasters with large death tolls.
* **Preferred:** strange-but-true events, everyday problems in a past world, logistics, trade, science and engineering puzzles, and disasters treated with respect.
* **Sources:** at least two reputable sources per episode, and every primary-source excerpt checked word for word.
* **Moderation:** a person reviews every submission. There is a takedown link, and requests are handled within 7 days.

## 6. The library and the schedule

`content/library.ts` lists every world with its era, region and kind and the tiers it supports. `npm run schedule` deals `content/schedule.json` six weeks ahead under the rules in ADR-001 §8 and refuses if the library is too small. Commit the file. To swap a day by hand, edit its entry; past days never change.

### Launch slate (global; facts to verify before writing)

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

* **Cadence:** a daily Casual world, a Heroic every Saturday, a Mythic on the last Saturday of the month, all from a library that repeats by rule (ADR-001 §6–8). Season 1 needs about 30 checked worlds before it opens on 4 January 2027; after that, a few new worlds a month.
* **Per Casual world (~3 h):** one perspective and one source, at most 10 facts in `toVerify`, 12 playtest runs (four pieces at three moments). Heroic and Mythic add writing (opposition, fixed facts, aftermath) and their own playtests.
* **Weekly:** curation (30–45 min) and distribution (2 h). Early on, distribution matters as much as writing.
* **Before publishing:** `toVerify` is empty, all dispatches are `verified: true`, the seed passes playtests, and placeholder Hall entries are replaced with real creator runs.

## Board submissions and divergent worlds

Players send only the cards they choose; nothing comes back otherwise. A person reads every card. Heroic and Mythic cards can take a place on a world's board (ADR-001 decision 12); a card of any tier can become a **divergent world** in the library, which others play on from. It all runs on GitHub; there is no server.

1. **Send.** Every saved card in My worlds has "Send it". It opens the `fork-card` issue form on GitHub with the card filled in. The player adds a handle (24 characters, no links or @names), the category they are proudest of, and ticks consent: the card and handle are public on GitHub as soon as the issue is sent, and on the site if a maintainer picks it.
2. **Check.** `.github/workflows/board.yml` runs `scripts/board.ts check` on every open and edit. The card must name a world in `content/library.ts` and have its Tier, Fork, Idea, Outcome and Verdict parts. The bot comments the result and labels the issue `card:valid` or `card:invalid`.
3. **Board.** A maintainer adds `card:approved` (Heroic and Mythic only). The workflow checks the label was added by someone with write access, adds the entry to `content/leaderboard.json` (the same issue twice is one entry), commits to main as the Actions bot, comments and dispatches the deploy workflow.
4. **Divergent world.** A maintainer adds `card:world`. The outcome is kept in `content/divergent.json` with a new code ("Alse World <code>": two base-36 characters from the issue number and a digit, never one in use, fixed once published). It shows in the hub library as "From <world>", and "Play on from here" opens the parent world with the outcome as a fork link, so the seed starts from it.
5. **Remove.** A player asks by commenting on their issue or opening a new one. A maintainer adds `card:remove` to the original issue: the entry and any divergent world from it (found by its `issue` number) are deleted, the issue is closed and the site redeploys. The issue text stays public on GitHub until the player or a maintainer deletes it.

Labels to create once: `fork-card`, `card:valid`, `card:invalid`, `card:approved`, `card:world`, `card:remove`. Repo settings: Actions workflow permissions "Read and write", Pages source "GitHub Actions", and the default branch must accept pushes from the Actions bot.

## After a card is filed

Saving a Fork Card in My worlds asks two optional questions in the card's own slot, one at a time, then shows the card again with a short stamp: "How was it with your AI?" (Fought, Quarrelled, Reasoned, Brainstormed, Ignored it) and "Did you have fun?" (Not at all, Not really, Ya, a bit, Yes, of course, You bet). Each is a five-step slider; Skip is always there. The answers are kept with the run in this browser (`Run.feel`) and the ledger shows them back ("Mostly brainstormed with your AI"). The last step says what opens next and offers "Leave us a note": sending opens the public `feedback` issue form on GitHub with the answers and note filled in. Nothing is sent unless the player presses Send. Label to create once: `feedback`.

## 8. Quality gate

`gate.mjs` runs the kit's checks in a real browser at 1440 and 390, plus copy lint. Current result on the hub (3 December 2026): **GATE: PASS** with no waivers, on a second arming: the first three rounds ended with the red underline on two section headings clipped, so those headings now use plain italic. The layout checker is clean at all five sizes on the hub and on the JR6 world page. Earlier runs waived:

* `scroll-reveal` on the footer's "Start this world": the kit's own action bar observes every copy of the main action to hide itself; a browser trace shows only the bar transitions. The finding comes and goes between runs on an unchanged page.

Also run by hand and clean: the layout checker at 1440, 1024, 820, 768 and 390; copy lint (0 fail, 0 warn). The full consistency checker still lists spacing warnings and some tablet and phone section-gap findings; the gate does not block on them. Perf: one request reported for `/#g` that a separate network trace of the page could not reproduce.

### Performance and privacy

* **Nothing leaves the site.** Fonts are self-hosted woff2 in `public/fonts` (latin and latin-ext only; Literata cut to wght 400–700, the chess glyphs cut to U+265B–265F), declared in `public/assets/fonts.css`. No request goes to Google or any other host until the player clicks a link to their AI.
* **One render-blocking file.** `public/assets/site.css` imports fonts, the kit, the brand tokens (`brand.css`) and `world.css`, in that order; `npm run build` inlines it without comments into `out/assets/site.css` (`scripts/postbuild.mjs`). `backgrounds.js` is deferred: its result for this palette is written on `<html>` up front. Only the hero's roman Literata is preloaded; the moments load after hydration. The gate's `motion-layer` check looks for motion.css by file name, so it is waived (motion.css is inside site.css, unchanged).
* **Content-Security-Policy** as a `<meta>` on every page (GitHub Pages sets no headers): scripts only from the site and the exact inline scripts of the build (sha256, written by `scripts/postbuild.mjs`), no `unsafe-inline` or `unsafe-eval` for scripts; fonts, images and fetches only from the site; `object-src 'none'`, `base-uri` and `form-action 'self'`. Referrer policy `strict-origin-when-cross-origin`.
* **Measured 4 December 2026** (phone 390x844, slow 4G 1.6 Mbps / 150 ms, 4x CPU; hub, then the JR6 world page):

  | | FCP | LCP | CLS | render-blocking | requests |
  |---|---|---|---|---|---|
  | before, HTTP/1 no gzip | 2.6 / 3.2 s | 3.6 / 3.7 s | 0.021 / 0.007 | 10 | 24 |
  | after, HTTP/1 no gzip | 2.5 / 2.7 s | 3.5 / 3.5 s | 0.008 / 0.007 | 1 | 20 / 22 |
  | before, HTTP/2 + gzip (as Pages serves) | 1.3 / 1.3 s | 2.2–2.3 / 2.2–2.4 s | 0.021 | 10 | 24 |
  | after, HTTP/2 + gzip | 1.1 / 1.1 s | 1.9 / 1.9–2.0 s | 0.011 / 0.010 | 1 | 20 / 22 |

  Without compression the page is bound by bytes: about 600 KB of JavaScript (most of it Next and React) shares the link with the 197 KB stylesheet. LCP trails FCP by about 0.8 s by design: the hero heading waits for its entrance (motion.js, or the 700 ms mark and a 400 ms fade).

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
