# ADR-001: alsewhen — a static, bring-your-own-AI "fork history" site

* **Status:** Proposed (revision 3)
* **Date:** 2 December 2026
* **Revision 4 (2 December 2026):** renamed to **alsewhen**; the look now comes from the client's brand; player progress (My worlds) and a curated leaderboard added, still with no backend.
* **Supersedes:** revision 2 (same date). Page design, content rules and operations moved to [`product-spec.md`](./product-spec.md); this record now holds only the decision.

## Context

Any AI can tell you what happened in history. None of them can supply *your* idea for changing it. We want a site where people read a real moment from anywhere in the world, decide how they would change it, and play it out in the AI they already use. It has to cost nothing to run while we find out whether people want this.

Constraints:
* £0/month running cost; no servers, databases or paid model calls.
* Pages must be readable by people, search engines and AIs that fetch URLs.
* The site must feel alive (motion, interaction), not like a static article.
* Web-only at launch: no video.

## Decision

1. **Bring your own AI.** The site never calls a model. It builds a prompt (a "World Seed") from the player's choices, and the player copies it into ChatGPT, Claude, Gemini, Copilot or any other assistant. Each episode also publishes a plain-text `seed.md` for AIs that can read a link.
2. **The AI is a referee, not a co-author.** The seed forbids the AI from suggesting solutions or listing options. The player's idea is the product.
3. **Next.js with static export, hosted on GitHub Pages.** It's built by GitHub Actions on every push and once a day for scheduled episodes. Every episode is pre-rendered to HTML, so the content is there without JavaScript. React and the Motion library add interaction and animation on top.
4. **Content as typed TypeScript files in the repo** (`content/episodes/*.ts`, typed by `content/types.ts`). The type checker validates them at build time. No CMS and no database.
5. **The interface is built on a vendored design kit, dressed in the client's brand.** `design-taste-frontend` (in `.claude/skills/`, kit in `public/assets/`) sets the grid, one-section-per-screen rhythm, buttons, nav and motion layer, and its real-browser gate must pass before a page ships. The look comes from the alsewhen brand, not a deal: paper, ink and one red (tokens through the kit's `start.mjs brand`), Literata, the wordmark, the compass lattice and the dotted-to-solid fork line.
6. **Player progress stays on the player's device.** "My worlds" (games started, Fork Cards pasted back, a weekly streak, the season's stamps) is kept in the browser. The leaderboard is a file of checked, consented cards; it never ranks by the AI's own scores.
7. **Community through curation, not accounts.** Players paste the Fork Card their AI prints into a free form. A human picks entries for the Hall of Chaos. Scores the AI gives are for fun and never rank anything.

## Alternatives considered

| Option | Why not (for now) |
| :--- | :--- |
| Plain HTML per episode | Simplest, but the interactive timeline, composer and animation would be duplicated in every file. Next.js keeps one component and one data file per episode. |
| Eleventy or Astro | Both good static generators. The user asked for Next.js and its animation ecosystem, and static export gives the same £0 hosting. |
| Hosted LLM with our own key | Real per-player cost, abuse risk, and the player loses their own chat history. |
| Single-page app with `?ep=` routing | Content invisible to most AI fetchers and crawlers; no per-episode link previews. |
| Video-first launch | Doubles weekly effort before the core loop is proven. Deferred to Phase 2. |

## Consequences

**Good**
* Running cost stays at £0 at any traffic level, and the site holds no keys or personal data.
* Every episode has a permanent, crawlable URL plus a machine-readable seed.
* Adding an episode means adding one data file; the build catches missing fields.

**Bad, and what we do about it**
* *Next.js is heavier than the site needs.* It ships about 150–200 KB of JavaScript, and its frequent releases mean upkeep. → Pin exact versions. Keep the content usable without JS. Review the choice if the bundle or upgrades become a burden.
* *AI behaviour varies by provider and over time.* → Playtest every seed on 3 AIs before publishing. Keep the rules short (six). Shared rules live in `lib/seed.ts`, so one fix updates every episode.
* *Handing off from a phone to an AI app is clumsy.* → One-tap "Fork it now", a dock that is always visible, a copy fallback, and links to each provider. Measure how many people get through it.
* *The kit is strict, and its checks are the spec.* Every section is one or two screens, headings must name a thing, no invented proof, no captions. That shaped the page (for example the Hall of Chaos is only described until real entries exist). One finding is waived with a reason (see `product-spec.md` §8).
* *GitHub Pages discourages commercial use.* → Fine for Phase 1. The static output can move to another free host.
* *Manual curation takes time.* → The standard Fork Card format keeps review quick. Automation waits until volume justifies it.

## Open question for the author

What does success mean: fun, a portfolio piece, an audience, or income? The answer sets how much Phase 2 (video, a domain, automation) deserves. It is recorded in `product-spec.md` §8 once decided.
