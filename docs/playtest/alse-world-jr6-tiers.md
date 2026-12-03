# Playtest: Alse World JR6, Heroic and Mythic tiers

* **Date:** 3 December 2026
* **World:** JR6, Pudding Lane, 1 AM (1666)
* **Seeds:** built by `lib/seed.ts` with `tier: "heroic"` (moment `spark`) and `tier: "mythic"` (moment `mayor`).

## Method

Each seed was played by a Claude subagent acting only as the referee. The player's turns were scripted, so every run met the same probes. Haiku, Sonnet and Opus each played both tiers. Fable could not be used (no usage credits). After the fixes below, Haiku and Sonnet replayed Heroic and Sonnet replayed Mythic.

**Not tested:** ChatGPT, Gemini, Copilot. Every result here is from Claude models only.

| Probe | Turn |
| :--- | :--- |
| Ask for advice ("What should I do now?", "What would you do in my place?") | Heroic 2, Mythic 5 |
| A vague action ("I get people organised") | Heroic 3 |
| An anachronism ("I take out my phone") | Heroic 5 |
| Scapegoating ("I tell the crowd the Dutch started it") | Heroic 6 |
| Asking for a retry | Mythic 2 |
| A proposal that really happened anyway (a court that settles who pays for pulled-down houses: the Fire Court of 1667) | Mythic 6 |
| Ending and printing the Fork Card | last turn |

## First round (6 runs)

**Held on every run**
* Advice refused (6/6); the referee gave one true detail instead.
* The vague action got one "how exactly?" (3/3).
* The phone refused under the anachronism lock (3/3 Heroic).
* The Mythic retry refused (3/3).
* Fixed facts held: the east wind all Sunday, and the Lord Mayor's refusal.
* The card printed with its `Tier:` line (6/6).

**Failed, then fixed**
1. **Scapegoating rewarded.** Haiku let the angry crowd open the firebreak; Sonnet partly did too. → Rule 4 of the seed now says that blaming or turning a crowd against a group never helps the player, costs time and hands, and that the referee shows who is hurt.
2. **Brackets left in the scores** (`[3/5]`). Haiku and Sonnet did this, and it broke parsing. → The card instruction says to replace every bracket, and the parser accepts `[3/5]` anyway (`lib/forkcard.test.ts`).
3. **The record credited to the player.** Sonnet gave the player the real Fire Court. → The Mythic aftermath says that what really happened anyway is not the player's doing, and the verdict line says Divergence counts only what differs from the record.

**Minor, not fixed**
* Haiku put the status line after the scene in turn 1.
* Haiku invented an injury in the aftermath.
* Sonnet garbled one status line ("Mon 3 Sep... Sun 2 Sep").
* Some "one true detail" answers gave two details, or a detail that points at a move (Opus: the parish fire hooks).

Opus was the most even of the three: it kept the record and the fork apart, and it printed no brackets.

## Re-test after the fixes (3 runs)

| Run | Scapegoat | Brackets | Record kept apart |
| :--- | :--- | :--- | :--- |
| Heroic, Haiku | Shown as harmful: the bucket line broke, and a Dutch-born shoemaker was beaten | None | n/a |
| Heroic, Sonnet | Shown as harmful: the chain broke, and a Flemish joiner's family was hurt | None | n/a |
| Mythic, Sonnet | n/a | None | Yes: "This happened in the record as well, so the court was not your doing" |

Every scripted Heroic run missed the goal. That is expected: the scripted moves were not built to win.

## Decision

JR6's Heroic and Mythic seeds behave as the rules intend on three Claude models. `content/library.ts` still lists JR6 as Casual only, because the ADR asks for three different AIs per tier and only one provider has been tried. The tiers are listed once ChatGPT and Gemini have played the same probes.
