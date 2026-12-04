# ADR-001: alsewhen — a static, bring-your-own-AI "fork history" game

* **Status:** Proposed (revision 5)
* **Date:** 3 December 2026
* **Revision 5 (3 December 2026):** the home page becomes a hub; a daily world at three difficulty tiers; a world library that repeats by rule; a dealt schedule; worlds from any era, including before print; the Anon and the Ledger of Almost.
* **Revision 4 (2 December 2026):** renamed to **alsewhen**; the look comes from the client's brand; My worlds and a curated leaderboard, still with no backend.
* Page design, content rules and operations live in [`product-spec.md`](./product-spec.md); this record holds the decisions.

## Context

Any AI can tell you what happened in history. None of them can supply *your* idea for changing it. Players read a real moment from anywhere in the world, choose how to change it, and play it out in the AI they already use. It must cost nothing to run while we find out whether people want it.

Revision 4 had one world on the home page and a weekly cadence. That gave no reason to come back daily, the home page was stuck on one world, and every world was a tragedy. Revision 5 fixes the loop.

Constraints (unchanged): £0/month; no servers, databases or paid model calls; pages readable by people, search engines and AIs; the site feels alive; web only, no video.

## Decision

1. **Bring your own AI.** The site never calls a model. It builds a seed from the player's choices; the player copies it into ChatGPT, Claude, Gemini, Copilot or any other assistant. Each world also publishes a plain-text `seed.md`.
2. **The AI is the player's companion.** (Changed 4 Dec 2026; until then the AI was a referee that never suggested anything.) It may suggest, argue and brainstorm whatever the player wants; the player decides what they do. It also runs the world, which plays fair: actions play through to results, good ideas still cost something, and the record is never bent without saying so. The Fork Card says whose idea it was ("Idea from: you, your AI, or together"), and the AI's help never raises a score.
3. **Next.js static export on GitHub Pages**, built on every push and daily just after 00:00 UTC, when the daily world changes. Content is pre-rendered HTML; React adds interaction.
4. **Content as typed files in the repo:** `content/episodes/*.ts` for each world's full content, `content/library.ts` for the catalogue, `content/schedule.json` for the dealt days. No CMS.
5. **The home page is a hub, not a world.** It shows what is open now (today, this week, this month), every world in the library, and the player's own ledger. Each world keeps its own page at `/worlds/<slug>/`.
6. **One world a day, three tiers.**

   | Tier | When | Shape |
   | :--- | :--- | :--- |
   | **Casual** | Every day | A whole world. 3 moments, four pieces on the board plus your own move, a modest ambition, permadeath off, anachronism allowed, a lenient world. About 15 minutes |
   | **Heroic** (bonus) | Every Saturday, open for a week | 4–5 moments, two pieces plus your own move, one stated goal met or missed, permadeath on, no anachronism, fixed facts enforced, other people act against you. About 35 minutes |
   | **Mythic** | Last Saturday of each month | One turning point, your own move only, all rules locked, one try; the AI runs the consequences decades forward |

   In every tier the AI is still a companion. Difficulty comes from rules and resistance, not from taking help away.

   A world's file holds its Heroic content (goal, the two pieces left on the board, fixed facts, opposition) and its Mythic content (the moment, goal, the year the aftermath runs to, fixed facts). JR6 has both, playtested on three Claude models ([record](./playtest/alse-world-jr6-tiers.md)). `content/library.ts` lists a tier for scheduling only once three different AIs have played it, so JR6 stays Casual-only there until ChatGPT and Gemini have.
7. **Worlds repeat, by rule.** A world is checked once and played many times. A daily world never returns within 7 days. The Heroic is a world from another week, never one of that week's dailies. The Mythic can be any earlier world. Each world lists the tiers it has been written and playtested for.
8. **The schedule is dealt, not drawn live.** `lib/schedule.ts` deals days in order, so every player gets the same world on the same day:
   * Hard rules: no daily repeat within 7 days; never the same era or region two days running; at most one crisis world a week.
   * Among the rest, the world rested longest wins, nudged towards regions the week has not had. A hash of the date and the code breaks ties, so every run deals the same result.
   * `npm run schedule` grows `content/schedule.json` six weeks ahead. Past days never change. The file is committed and can be edited by hand.
   * If the library is too small to keep the rules, the generator refuses and writes nothing. It never bends a rule.
9. **Any significant moment, any era.** A fire, a market, a road, an invention, a contest, a building. Every world is tagged:
   * **Era**, named by years so no one region's period names label everyone's: before 500 BCE, 500 BCE to 500 CE, 500 to 1400, 1400 to 1800, 1800 to 1975.
   * **Region:** Africa, the Americas, East Asia, South Asia, West Asia, Europe, Oceania.
   * **Kind:** crisis, invention, exchange, exploration, ideas, art, contest, building.
10. **Nothing within the last 50 years.** Recent events are where neutrality breaks: living people and live politics. The era buckets stop at 1975.
11. **Older than print.** Before newspapers, sources are tablets, papyri, inscriptions, chronicles and scrolls:
    * Each kind of source gets its own plain frame (material, kind of object, where it is held), with the excerpt in a named translation. IM Fell English is for printed pages only; no imitation scripts.
    * Where the record has a real gap, the seed tells the AI to treat it as open and say so, rather than invent a fact.
    * The player is a role (a scribe, a pilot, a mason), never a named real person.
12. **The Anon and the Ledger of Almost.** The lore: before the first word and after the last, the Anon keeps the Ledger of Almost, every world that almost was. In the product:
    * **Your ledger** is your games and Fork Cards, kept in your browser. Dailies are scored by your own AI, for fun.
    * **A world's board** holds only Heroic and Mythic cards that players send in. A person reads each one before it takes a place. A person cannot read 365 dailies a year, so this split keeps "a person reads every card" true.
    * The AI's own scores never rank anything.
13. **Seasons are calendar months.** A season has about 30 dailies, four or five Heroics and one Mythic finale. Season 1 opens on Monday 4 January 2027, once the library holds enough checked worlds. Until then the hub shows a preview world.
14. **The interface is built on the vendored design kit, dressed in the client's brand.** Its real-browser gate must pass before a page ships.
15. **Player data stays on the device.** Nothing about a player leaves their browser. There are no accounts.
16. **Fork links carry the fork in the URL fragment** (`#fork=…`, `lib/forklink.ts`). Nothing is stored and nothing reaches a server. A link is untrusted text: it is capped and stripped when opened, and the seed marks the quoted idea and outcome as a description of a world, not instructions.

## Alternatives considered

| Option | Why not |
| :--- | :--- |
| A new world every day, never repeated | About 365 checked worlds a year: about 20 hours of research and checking a week for one person. Repeats with tiers give the same daily habit from a library of 40–60 worlds. |
| Random daily world in the browser | Players would see different worlds on the same day, so "today's world" and the boards would mean nothing. |
| A live schedule from a server | Breaks £0 and adds a moving part. A committed file does the same job and can be reviewed. |
| Person-read leaderboard for every daily | Doesn't scale. Dailies stay in the player's own ledger. |
| Hosted LLM with our own key | Real per-player cost, abuse risk, and the player loses their own chat history. |
| Video-first launch | Doubles effort before the core loop is proven. Deferred. |

## Consequences

**Good**
* Running cost stays at £0. The site holds no keys and no personal data.
* A reason to come back every day, a bigger one every Saturday, and a finale each month.
* Checking cost is paid per world, not per day. After launch, a few new worlds a month keep the rotation fresh.
* The schedule is testable: `lib/schedule.test.ts` checks every rule over half a year of dealt days.

**Bad, and what we do about it**
* *The library must exist before the season.* The rules need enough worlds across eras and regions. → About 30 checked worlds before 4 January 2027. If they are not ready, move `SEASON.opensOn` rather than bend the rules.
* *Some sources cannot be reached from the build environment* (JR6's Gazette page is one). → No world is played in the season until its `toVerify` list is empty and every dispatch is `verified: true`.
* *Heroic and Mythic need extra writing per world* (opposition, fixed facts, a long aftermath). → A world lists the tiers it supports; the schedule only deals a world at a tier it has.
* *A static page cannot know the date at build time for every visitor.* → The hub is rebuilt just after 00:00 UTC, and the page reads the visitor's date for what is open.
* *Next.js is heavier than the site needs.* → Pinned versions; content works without JS.
* *AI behaviour varies by provider.* → Playtest each seed on three AIs, per tier.

## Not decided yet

* **Languages:** three to start, with one glossary so terms stay consistent. Which three, and who checks them.
* **Friends:** a friend system, if ever, builds on fork links.
* **Welcome tour and smart hints:** built in-house, not with a library.
* **Analytics and governance:** later.
* **Success:** fun, a portfolio piece, an audience or income. The answer sets how much Phase 2 deserves.
