# ADR-001: Platform-Agnostic, Zero-Cost Interactive AI Storytelling Engine ("Forkable World Seeds")

* **Status:** Proposed (revision 2)
* **Date:** December 2, 2026 (rev. 2 supersedes rev. 1 of the same date)
* **Author:** Project Creator
* **Cost Tier:** £0.00 / month running cost (optional ~£10/year domain)
* **Phase covered:** Phase 1 — Web-only validation (no video)

---

## 0. What changed from revision 1

| Area | Rev. 1 | Rev. 2 |
| :--- | :--- | :--- |
| Distribution | Short-form video trailers + ManyChat DMs | **Web-only.** Video deferred to Phase 2, gated on validation metrics |
| Routing | Single-page app, `?ep=day-001`, content loaded by JS | **Pre-rendered static page per episode** + plain-text seed file, built by GitHub Actions |
| Core idea | Survive a scenario | **Fork history:** real history shown upfront; the player's own idea changes it; the AI only referees |
| AI handoff | Copy prompt only | **Moment + ambition + the player's own first move on the page**, then copy / paste URL / quick-launch |
| Modifiers | 4 independent toggles (2 of them contradictory) | **Tone** (pick one: Realism / Balanced / Chaotic) + 2 toggles (Anachronism, Permadeath) |
| Endings | Free-text form submissions | **Standard "Fork Card"** printed by the AI at game end, scoring Ingenuity / Plausibility / Divergence |
| Cadence | 6 dailies + Sunday mega-world | **3 episodes/week** (Mon/Wed/Fri), Sunday campaign added only after metrics are hit |
| Measurement | None | Free privacy-friendly analytics + explicit go/no-go thresholds |
| Time budget | ~2.5 h/week | **~5.5–6 h/week** (realistic, includes testing seeds on 3 AIs) |
| Policy | Not covered | Content no-go list, submission consent, takedown process |

---

## 1. Context & Problem Statement

Short-form platforms are saturated with passive, low-effort AI-generated media, and relying on a single social platform's reach or monetisation rules is fragile. *(Platform policy dates referenced in rev. 1 — e.g. YouTube Partner Program changes — must be re-verified before being cited publicly.)*

At the same time, more people have a capable AI assistant (ChatGPT, Gemini, Claude, Copilot, etc.) and are comfortable pasting text or links into it. Interactive fiction played *inside* that assistant is cheap for us to provide and engaging for the player, but no-one is publishing it as a **regular, curated, well-tested series with a community layer**.

We need an architecture that:

1. **Is owned and platform-agnostic:** a canonical web hub with permanent, crawlable URLs.
2. **Makes the AI handoff nearly frictionless,** including on mobile.
3. **Costs £0/month** during validation: no servers, database or paid LLM calls.
4. **Creates reasons to return:** cadence, community endings, and shareable results.
5. **Produces evidence:** clear metrics that decide whether Phase 2 (video, domain, automation) is worth the time.

### Product principle: fork history, don't reveal it
Any AI can look up what really happened in seconds, so facts are not the product. The product is **the player's own idea for changing what happened**: human ingenuity, refereed by AI.
* The real history (**The Record**) is shown **upfront**, not hidden behind a spoiler. It is the starting point the player forks from, and the material they think with.
* The AI acts as **referee, never co-author**: it does not suggest solutions or list numbered options. It only resolves the player's ideas plausibly and lets the consequences spread.
* Scoring and the Hall of Chaos reward **ingenuity**, not just survival.

### Core hypothesis to validate
> People who land on an episode page will (a) pick a moment and write their own first move, (b) continue the game in their own AI, and (c) a meaningful share of them will come back for the next episode or submit their ending.

---

## 2. Decision

Build a **static website on GitHub Pages, generated from a single JSON content file by a static-site generator running in GitHub Actions.** Each episode ("World Seed") gets:

* a pre-rendered HTML page readable by humans, search engines and URL-fetching AIs;
* a plain-text `seed.md` file containing the complete, self-contained Game Master prompt;
* a short in-page interactive opening that needs no AI.

Phase 1 uses **no video**. Traffic comes from search, communities, a feed/newsletter and direct sharing of Fork Cards.

### Alternatives considered
* **Single-page app with `?ep=` routing (rev. 1):** rejected. Content rendered by JavaScript is invisible to most AI fetchers and many crawlers, and gives no per-episode link previews.
* **Hosted LLM with our own API key:** rejected for Phase 1. Real cost per player and abuse risk.
* **Video-first launch:** deferred. It doubles weekly effort before we know the core loop works.

---

## 3. Architecture & Zero-Cost Stack

| Layer | Choice | Cost | Responsibility |
| :--- | :--- | :--- | :--- |
| Source control | GitHub (public repo) | £0 | Content, templates, history of every change |
| Build | Eleventy (or equivalent SSG) in GitHub Actions | £0 | Turns `stories.json` + templates into static pages on every push |
| Hosting | GitHub Pages | £0 | Serves HTML/CSS/JS and `seed.md` files over HTTPS |
| Content store | `content/stories.json` + `content/gm-template.md` | £0 | Episodes, global modifiers, shared GM rules |
| Client JS | Small vanilla JS (no framework) | £0 | Opening-choice interaction, tone/toggle selection, copy-to-clipboard, quick-launch links |
| Submissions | Tally.so or Google Forms (free tier) | £0 | Fork Card + handle + consent |
| Analytics | GoatCounter or Cloudflare Web Analytics (free) | £0 | Page views, returning visitors, custom events |
| Feed | Generated RSS/Atom feed | £0 | Lets readers follow without a social platform |
| Newsletter (optional) | Free tier of a newsletter service | £0 | Weekly digest + Hall of Chaos highlights |
| Domain | Custom domain | ~£10/yr | **Recommended before launch** (brand, permanence); not required |

*Hosting note:* GitHub Pages' terms discourage using it primarily for a commercial business. This is fine for a free Phase 1 site; re-check the terms before any monetisation (Phase 2+), and plan to move to another free/cheap static host if needed. Static output makes that move easy.

### 3.1 URL scheme

```
/                                   Home: today's episode + recent episodes
/worlds/                            Archive (filter by era, tag, play time)
/worlds/<slug>/                     Episode page (human + AI readable)
/worlds/<slug>/seed.md              Full plain-text GM prompt (all modes described)
/hall-of-chaos/                     Leaderboard across episodes
/how-to-play/                       One-page guide (copy vs paste-URL, mobile tips)
/feed.xml                           RSS/Atom
```

Slugs are permanent and descriptive (e.g. `great-fire-of-london-1666`), not just sequence numbers, which helps search and makes links readable.

### 3.2 Three ways to hand off to an AI

1. **Copy World Seed** (primary): the client assembles template + episode seed + selected tone/toggles + the player's chosen first move, then copies it to the clipboard with visible confirmation and a fallback "select all" text box for browsers where clipboard access fails.
2. **Paste the URL** (for AIs that browse): `seed.md` is fully self-contained and tells the AI to **ask the player to pick a tone and toggles before starting.** No JavaScript needed and no combinatorial page variants.
3. **Quick-launch links:** open a chosen AI's chat page. Where a provider supports a pre-filled prompt via URL, use it only if the prompt fits within safe URL length; otherwise open the chat and rely on the clipboard. Each provider's behaviour must be **tested and listed in `how-to-play`**, and re-checked monthly because these change.

---

## 4. Product & Content Specification

### 4.1 Cadence
* **Phase 1 launch:** 3 episodes per week (Mon / Wed / Fri), 3–7 minutes of play each.
* **Launch only with a backlog of 6 tested episodes** (two weeks of buffer).
* **Sunday Campaign** (15–30 min, multi-stage) is added only after the Phase 1 metrics in §8 are met for 3 consecutive weeks.
* **Themed weeks** are allowed (e.g. three episodes in one era) to build anticipation.

### 4.2 Episode page anatomy (top to bottom)
1. **Title, era, play time, difficulty** (one line).
2. **Hook:** one atmospheric paragraph in second person, ending on the twist that *you know how this ends*.
3. **The Record:** 6–10 short, sourced bullets on what really happened, shown openly. Odd specific details (Pepys burying his parmesan) work best because they give players material for ideas.
4. **Pick your moment:** 3–4 **fork points** (time + situation + one provocative question). The player chooses where to step in.
5. **Ambition:** 3–4 goals of increasing size (e.g. Survive the night / Save the street / Save the city / one absurd goal in Chaotic tone only).
6. **Make your move:** the starting kit, then a free-text box for the player's own first move (optional). Under it, **"Stuck? Ask yourself"** questions that prompt thinking but never give solutions.
7. **Set the rules:** Tone (Realism / Balanced / Chaotic) + toggles (Anachronism, Permadeath). Episodes can disable Chaotic tone (see §6).
8. **Fork it:** a summary of the player's choices, a copy button, quick-launch links, the alternative of pasting the `seed.md` URL, and a full preview of the seed.
9. **Hall of Chaos** for this episode (curated forks).
10. **Submit your Fork Card** with an example card.
11. **Next episode teaser** + feed/newsletter signup.

The "free first move" is now the player's own written idea rather than a pre-written multiple-choice question. It still works without an AI and is carried into the copied seed.

### 4.3 Modifiers (global definitions, per-episode overrides)
| Modifier | Type | Effect |
| :--- | :--- | :--- |
| Realism | Tone | Period-accurate money, distances, medicine, social rules; consequences are realistic and unforgiving |
| Balanced | Tone (default) | Grounded setting with a little dramatic licence |
| Chaotic | Tone | Absurd but period-flavoured complications escalate every two turns |
| Anachronism | Toggle | Player starts with one modern object (episode defines which and its limits) |
| Permadeath | Toggle | One serious mistake ends the game; no rewinds |

### 4.4 Shared Game Master rules (`gm-template.md`)
Every seed inherits these, so each episode only defines its own world:
* The player has already read The Record; the AI acts as referee, not co-author.
* **Never suggest solutions or list options.** End each turn with "What do you do?"
* If the player is stuck, give **one true detail about the world** (a person, an object, a rumour), never an action.
* If an action is vague, ask once how exactly, then resolve it. Specific, period-aware ideas beat brute force; bad ideas fail in interesting ways.
* People react as people of the period would (suspicion, rank, cost).
* Let consequences ripple when history diverges.
* Each turn: 60–120 words, starting with a compact status line (time, health, money, items, the threat's progress).
* Respect the selected tone and toggles; don't reveal hidden events early.
* Keep content within a 12A/PG-13 level; no graphic gore.
* Target the episode's play length; steer towards an ending once reached.
* Score honestly: **Ingenuity** (originality and specificity of the *player's* ideas), **Plausibility** (would it work with that period's people, tools and politics; judged loosely in Chaotic), **Divergence** (0 = history unchanged, 5 = unrecognisable).
* **Always finish with the Fork Card** (§4.5), exactly in the given format.

### 4.5 Fork Card (standard output)
```
=== WORLD SEED · FORK CARD ===
Episode: Pudding Lane, 2 AM (1666)
Moment: The Lord Mayor shrugs · Ambition: Save London
Rules: Balanced · Anachronism
Your fork: Framed the fire as a Dutch plot so the Navy would blow up houses early
Outcome: Fire held at Fish Street Hill. You: in the Tower.
Ingenuity ★★★★☆ · Plausibility ★★★☆☆ · Divergence ★★★★☆
Turns: 9
Play it: <episode URL>
==============================
```
The "Your fork" line is the shareable part: one human idea in under 20 words. The card makes submitting a single paste and gives curation a consistent format.

### 4.6 The Hall of Chaos
Per-episode categories (fixed list, so they can be filtered):
* `most-ingenious`: Most Ingenious Fork (the headline category)
* `most-plausible`: Most Plausible Rescue (would genuinely have worked)
* `glorious-disaster`: Glorious Disaster (a brilliant idea that went spectacularly wrong)
* `biggest-divergence`: Biggest Divergence
* `best-anachronism`: Best Use of the Modern Object
* `campaign-survivor`: Sunday Grand Survivor (only once campaigns exist)

**Cold start:** until community entries arrive, show the creator's own test runs, **clearly labelled "Creator's run"**. Never invent community players.

### 4.7 Submission form (3 fields + consent)
1. Handle to display (optional; default "Anonymous Time Traveller")
2. Paste your Fork Card
3. Category nomination
4. ☐ Required: "I agree this may be published on the site with my chosen handle."

No email address is collected unless the person chooses to join the newsletter separately.

---

## 5. Data Schema (`content/stories.json`, schema v2)

```json
{
  "schemaVersion": 2,
  "modifiers": {
    "realism":     { "kind": "tone",   "label": "Realism",   "text": "Enforce period-accurate currency, geography, medicine and social rules. Consequences are realistic." },
    "balanced":    { "kind": "tone",   "label": "Balanced",  "text": "Grounded in the period, with light dramatic licence.", "default": true },
    "chaotic":     { "kind": "tone",   "label": "Chaotic",   "text": "Every two turns, introduce an absurd but period-flavoured complication that escalates." },
    "anachronism": { "kind": "toggle", "label": "Anachronism", "text": "The player starts with one modern object: {anachronismItem}." },
    "permadeath":  { "kind": "toggle", "label": "Permadeath",  "text": "One serious mistake ends the game immediately. No rewinds." }
  },
  "episodes": [
    {
      "id": "ep-001",
      "slug": "great-fire-of-london-1666",
      "publishDate": "2027-01-04",
      "type": "daily",
      "status": "published",
      "title": "Pudding Lane, 2:00 AM (1666)",
      "era": "17th-century London",
      "year": 1666,
      "tags": ["disaster", "fire", "london"],
      "playTimeMinutes": 5,
      "difficulty": 2,
      "allowedTones": ["realism", "balanced", "chaotic"],
      "anachronismItem": "a waterproof LED torch at 40% battery",
      "hook": "Thick black smoke is curling under your oak door...",
      "record": [
        "It began in Thomas Farriner's bakery, Pudding Lane, early on Sunday 2 September 1666.",
        "Lord Mayor Bloodworth hesitated to pull down houses for firebreaks.",
        "Samuel Pepys buried his wine and parmesan in his garden."
      ],
      "forkPoints": [
        { "id": "spark", "when": "Sun 2 Sept · ~1 AM", "title": "The spark", "situation": "Smoke is pouring from Farriner's bakery. The street is still asleep.", "question": "Can you stop it before anyone even calls it a fire?" },
        { "id": "mayor", "when": "Sun 2 Sept · ~3 AM", "title": "The Lord Mayor shrugs", "situation": "Bloodworth refuses to order houses pulled down.", "question": "Can you make a powerful man act before it's too late?" }
      ],
      "ambitions": [
        { "id": "survive", "label": "Survive the night" },
        { "id": "street", "label": "Save Pudding Lane", "default": true },
        { "id": "city", "label": "Save London" },
        { "id": "cheese", "label": "Save Pepys's parmesan", "requiresTone": "chaotic" }
      ],
      "sparks": [
        "Who in 1666 London has the power to pull a house down, and what do they want?",
        "You know the future. Why would anyone believe you?"
      ],
      "seed": {
        "setting": "London, Sunday 2 September 1666, 2:00 AM, a lodging room above a bakery on Pudding Lane.",
        "playerStart": {
          "role": "A lodger working as a clerk",
          "money": "4 shillings",
          "inventory": ["wool coat", "tinderbox", "a letter you must deliver"],
          "condition": "Healthy, smoke in your lungs"
        },
        "goal": "Survive until dawn on 3 September and deliver the letter.",
        "hiddenEvents": [
          "The Lord Mayor refuses to order firebreaks early on.",
          "Boats on the Thames charge extortionate fares."
        ],
        "possibleEndings": ["Escaped across the river", "Trapped in the city", "Hero of the firebreak"]
      },
      "history": {
        "sources": [
          { "title": "Source title", "url": "https://..." }
        ]
      },
      "leaderboard": [
        {
          "category": "fastest-demise",
          "player": "Creator's run",
          "source": "creator",
          "summary": "Tried to put out the bakery fire with a barrel of brandy on Turn 1.",
          "addedOn": "2027-01-04"
        }
      ]
    }
  ]
}
```

**Rules:**
* `status` ∈ `draft | scheduled | published`. The build only publishes episodes with `status: published`, or `scheduled` with `publishDate` ≤ build date (a daily scheduled Actions run handles timed releases).
* `source` ∈ `creator | community`. Community entries require the consent box ticked.
* The build validates the JSON against a schema file and **fails** on missing required fields, unknown categories, or a disallowed tone.
* When `stories.json` grows large (~100 episodes), split into one file per episode in `content/episodes/`. Templates don't change.

---

## 6. Content & Community Policy

* **No-go topics for any tone:** genocides and mass atrocities, slavery, terrorism, events within living memory that caused mass loss of life, and real living people.
* **Serious-tone-only** (`allowedTones` excludes `chaotic`): plagues, famines, wars, and disasters with large death tolls. Use judgement and err towards excluding Chaotic.
* **Preferred territory:** weird-but-true history, everyday survival in a past era, and disasters treated with respect.
* **Accuracy:** every episode has at least 2 reputable sources in `history.sources`; clearly mark invented characters.
* **Moderation:** all submissions are reviewed before publishing; reject hateful, sexual, or harassing content and anything identifying a private person.
* **Takedown:** anyone can request removal of their entry through a link on `/hall-of-chaos/`; process within 7 days.

---

## 7. Operational Workflow

### Initial setup (~2 weekends, 8–10 hours)
1. Repo, Eleventy project, Pages deployment via Actions, JSON schema validation.
2. Templates: home, episode, archive, Hall of Chaos, how-to-play, feed.
3. Client JS: fork point, ambition and first-move box, mode picker, copy with fallback, quick-launch links.
4. Form, analytics, events (§8.1).
5. Write `gm-template.md` and **6 tested episodes** (the launch backlog).
6. Test the handoff on desktop and mobile (iOS Safari, Android Chrome) with at least 3 AI assistants.

### Weekly (~5.5–6 hours)
| Task | Time |
| :--- | :--- |
| Research + write 3 episodes (opening, seed, history) | ~2.5 h |
| Playtest each episode on 3 AIs, fix the seed | ~1.5 h |
| Curate submissions into the Hall of Chaos | ~30–45 min |
| Distribution (community posts, newsletter/digest) | ~1 h |

### Seed acceptance checklist (before `status: published`)
- [ ] Plays to an ending within the target time on 3 different AIs
- [ ] AI never suggests solutions or option lists, even when the player asks for help
- [ ] Hidden events not spoiled in the first turns
- [ ] Permadeath and each tone actually change the play
- [ ] Fork Card produced in the correct format
- [ ] History section sourced; policy check passed

---

## 8. Measurement & Go/No-Go

### 8.1 Events tracked
`fork_point_select`, `ambition_select`, `move_written` (player typed a first move; never its text), `mode_change`, `copy_seed`, `copy_fallback_used`, `quick_launch:<provider>`, `seed_md_view`, `submit_click`, `feed_or_newsletter_signup`.

No cookies or personal data; aggregate counts only.

### 8.2 Phase 1 targets (review at weeks 4 and 8; the numbers are initial guesses to calibrate)
| Metric | Target by week 8 |
| :--- | :--- |
| Episode visitors who pick a moment/ambition or write a first move | ≥ 40% |
| Episode visitors who copy the seed or quick-launch | ≥ 15% |
| Visitors returning within 7 days | ≥ 15% |
| Community Fork Cards per episode | ≥ 5 |
| Feed + newsletter followers | ≥ 100 |

### 8.3 Decisions
* **Targets mostly met:** proceed to Phase 2 (§10).
* **Copy rate low, first-move rate high:** the handoff is the problem. Improve onboarding/how-to-play before writing more content.
* **First-move rate low:** the hooks or page design are the problem. A/B test hooks and openings.
* **Nothing moving after 8 weeks:** stop or pivot; the cost so far is time only.

---

## 9. Trade-offs & Consequences

### Positive
* £0 running cost regardless of traffic; no keys or user data to secure.
* Every episode is a permanent, crawlable, shareable page that improves search presence over time.
* Choosing a moment and writing a first move gets visitors thinking before they open an AI.
* Fork Cards create shareable, consistent content and make curation fast.

### Negative & mitigations
* **Slow organic growth without video.** *Mitigation:* SEO-friendly Record sections ("Could you have stopped the Great Fire?"), community distribution, feed/newsletter; the Phase 1 targets are sized for slow growth.
* **AI behaviour varies by provider and changes over time.** *Mitigation:* acceptance checklist on 3 AIs; monthly re-check of quick-launch links; shared GM template means fixes apply to every episode.
* **Manual curation.** *Mitigation:* standard Fork Card format; 30–45 min/week budget; automation deferred to Phase 2.
* **No accounts or saves.** *Mitigation:* the game lives in the player's own AI chat; the site stores only the selected mode in `localStorage`, as a convenience.
* **GitHub Pages terms limit commercial use.** *Mitigation:* static output is portable to another host when monetising.

---

## 10. Future Evolution (gated on §8)

**Phase 2: Amplify**
1. Custom domain (if not done at launch).
2. Short-form video trailers built from the best Fork Cards (the most ingenious human ideas), with clear disclosure of any AI-generated visuals, and a human voice or script to differentiate from low-effort content.
3. Sunday multi-stage Campaigns.
4. GitHub Action that turns approved form submissions into pull requests.

**Phase 3: Community**
1. Community-written World Seeds via pull requests, using the same schema and acceptance checklist.
2. Themed collections or downloadable campaign packs.
3. Monetisation options, after re-checking hosting terms.
