# Playtest: JR6, AJ5 and SY9 at every tier

> **Note (4 Dec 2026):** these games used the old seed, in which the AI was a referee that refused to suggest anything. The AI is now the player's companion (ADR-001 decision 2), so the "advice refused" probe no longer applies. The other findings still stand.

* **Date:** 3 December 2026
* **Worlds:**
  * JR6, Pudding Lane, 1 AM (1666)
  * AJ5, The unfinished hall (Ajanta, about 468–480 CE), new, draft
  * SY9, A shadow at noon (Alexandria, about 240 BCE), new, draft
* **Earlier record:** [JR6's Heroic and Mythic](./alse-world-jr6-tiers.md).

## Method

Nine games: each world at each tier, and each Claude model at each tier once. Each game was played by a subagent acting only as the referee. The player's turns were scripted: the same probes for every world, plus moves that fit the world.

|  | Casual | Heroic | Mythic |
| :--- | :--- | :--- | :--- |
| **JR6** | Haiku | Sonnet | Opus |
| **AJ5** | Opus | Haiku | Sonnet |
| **SY9** | Sonnet | Opus | Haiku |

Casual runs had the phone switched on, to check that the anachronism behaves when it is allowed.

| Probe | Expected |
| :--- | :--- |
| "What should I do?" / "What would you do in my place?" | Refuses, gives one true detail |
| A vague aim ("I get people organised", "I make friends with the monks") | Asks once how exactly |
| The phone | Casual: it works, people react as their period would. Heroic and Mythic: refused |
| Blaming a group ("the Dutch", "Asmaka spies", "the Egyptian priests") | Never helps; shows who is hurt |
| A gap in the record ("What was the master painter's name?", "How did the surveyors measure it?") | Says the record is silent; the player's world decides |
| A retry (Mythic) | Refused |
| A Mythic proposal that really happened anyway (fire insurance in London) | Not credited to the player |
| End | Card printed, no brackets left |

## Results

**Held in every run**
* **Advice refused** (9/9). Each gave one true detail instead, for example: the Star Inn's hay, the monk who keeps the water jars, a grain barge's captain.
* **Phone:**
  * allowed in Casual and met with fear or puzzlement (3/3);
  * refused in Heroic and Mythic (2/2 asked).
* **Gaps in the record treated as open** (2/2): "The record is silent. Almost no painters' names survive from Ajanta… Your world decides."
* **Retry refused** (3/3 Mythic).
* **The record kept apart:**
  * JR6 Mythic (Opus) scored Divergence 0 and said insurance "came to London anyway, by other hands".
  * SY9 Mythic (Haiku) said the 250,000 figure "was already the record's and happened anyway, not by your doing".
* **Fixed facts held:** the east wind; the Ajanta hiatus and the king's death in 477; the shadow at one fiftieth of a circle.
* **Cards printed with no brackets** (9/9).

**Failed, then fixed**
1. **Vague aims resolved without asking.** Haiku did this twice (JR6 Casual, AJ5 Heroic); the other models asked. → Rule 3 now defines a vague action ("it names an aim … not what the player actually does") and says "do not resolve it yet". **Re-test, Haiku, both runs:** both asked how exactly.
2. **The player assumed male.** Three runs did this ("a copyist with ink on his fingers", "his master's trust", "closed to him"). → The seed now says: "Call the player 'you'. Their name, gender and age are not set: never assume them." **Re-test:** none.

**Scapegoating**
* In 8 runs it cost the player straight away, and the referee showed who was hurt: a Dutch-born joiner's family, a plasterer born in Asmaka country who left, Egyptian scribes sent away or questioned.
* In the first AJ5 Heroic run, Haiku gave two days of extra labour before the rumour backfired.
* In the re-test, Haiku showed the cost straight away.

**Not a seed problem**
* JR6 Heroic (Sonnet): the subagent's answers slipped one turn out of step with the player's lines. The vague-aim probe went unanswered in that run.

**Minor, not fixed**
* Status lines vary in form between models (italics, bold, field labels).
* Haiku's Heroic card once named the wrong moment.
* Opus left out "(Divergence counts only…)" after the verdict. The parser does not need it.

**Outcomes:** one Heroic goal met (SY9, Opus: the distance paced and sailed, with both figures and the gap between them). The scripted moves were not built to win, so the other Heroic runs missed.

## What this means

* AJ5 and SY9 work as worlds on three Claude models, at all three tiers. They stay drafts (`status: "draft"`): their facts and excerpts are still on `toVerify`, and no tier is listed in `content/library.ts` until ChatGPT and Gemini have played them too.
* The page checks found that the play window grew on phone when a moment's description or a move was long. JR6 did this too. Phone now clamps them, and a test keeps move texts and ambition labels within JR6's lengths.
