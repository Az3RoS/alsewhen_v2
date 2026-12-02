# Playtest: Alse World JR6 (Pudding Lane, 1666)

**What this is.** Claude played the referee exactly as the seed instructs (rules 1 to 6 in `lib/seed.ts`), and the player, using every authored opening move once (16 runs), then five "Play your own move" drafts. It shows how the world *should* play and where the seed and content break. It is **not** a test of ChatGPT, Gemini or Copilot, which still need their own runs (see Findings, F1).

**How to read a run.** Turns 1 to 3 are shown in full; the middle of a longer game is summarised in one line; then the ending and the Fork Card. Status lines follow seed rule 5: time · health · money · items · how far the fire has spread. Facts in the narration stay inside The Record; everything after the fork is fiction.

**Coverage.** Every opening move once. Ambitions, tones and twists rotate so each appears at least twice:

| # | Moment | Piece | Ambition | Tone | Twist |
|---|---|---|---|---|---|
| 1 | Fire at the bakery | ♞ Knight | Save the lane | Balanced | |
| 2 | Fire at the bakery | ♜ Rook | Survive the night | Realism | Permadeath |
| 3 | Fire at the bakery | ♝ Bishop | Save the City | Balanced | |
| 4 | Fire at the bakery | ♛ Queen | Save the City | Realism | |
| 5 | The Lord Mayor arrives | ♛ Queen | Save the lane | Balanced | |
| 6 | The Lord Mayor arrives | ♝ Bishop | Save the City | Realism | |
| 7 | The Lord Mayor arrives | ♜ Rook | Save the lane | Chaotic | Permadeath |
| 8 | The Lord Mayor arrives | ♞ Knight | Save the City | Balanced | Phone |
| 9 | The river front catches | ♜ Rook | Survive the night | Balanced | |
| 10 | The river front catches | ♞ Knight | Save Pepys's parmesan | Chaotic | |
| 11 | The river front catches | ♝ Bishop | Save the City | Realism | |
| 12 | The river front catches | ♛ Queen | Save the City | Chaotic | Phone |
| 13 | St Paul's burns | ♛ Queen | Save the City | Balanced | |
| 14 | St Paul's burns | ♜ Rook | Survive the night | Realism | Permadeath |
| 15 | St Paul's burns | ♝ Bishop | Save Pepys's parmesan | Chaotic | |
| 16 | St Paul's burns | ♞ Knight | Save the City | Balanced | Phone |
| 17 to 21 | Your own move | ♟ | mixed | mixed | mixed |

---

## Moment 1: Fire at the bakery (Sun 2 Sep, 01:00)

### Run 1 · ♞ Knight · "Hammer on every door on the lane" · Save the lane · Balanced

**Turn 1 (referee).**
> *Sun 01:05 · Healthy · 4s · coat, bucket, key · Fire: the bakery's ground floor*
> Smoke threads through your floorboards. You take the stairs two at a time and start hammering: the chandler, the widow above the cooper, the two apprentices who sleep in the cellar. Doors open on faces crumpled with sleep. Most see the orange glow at Farriner's and need no persuading. One man shouts that you'll wake the whole parish over a baker's oven. The lane is filling with people in nightshirts, holding nothing.
> What do you do?

**Turn 2 (player).** "I tell everyone to bring a bucket and form a line to Fish Street Hill's well."
> *Sun 01:15 · Healthy · 4s · coat, bucket, key · Fire: the bakery and the yard behind it*
> Eleven people, six buckets. The well is slow, the line is ragged, and the water reaches the bakery as a hiss. It buys minutes, not safety: the hay in the inn yard behind is already catching. The cooper says that what you need is the house next door gone, before the fire gets there.
> What do you do?

**Turn 3 (player).** "We pull down the cooper's lean-to and the shed beside it with our hands and the bucket hooks."
> The lean-to comes down in a cloud of dust. The fire reaches the gap and finds nothing to climb.

*Turns 4 to 8:* the wind pushes sparks over the gap; the player keeps the line on the roofs of the next two houses; at dawn the lane is scorched at one end and standing at the other.

**Ending.** The fire still reaches Thames Street by a different route, but Pudding Lane's upper half survives the night.

```
=== ALSEWHEN · FORK CARD ===
World: Alse World JR6 · Pudding Lane, 1 AM (1666)
Fork: Fire at the bakery · Save the lane · Balanced
Your idea: Wake the lane, bucket line to the well, then pull down the lean-to by hand
Outcome: Half the lane stands; the fire finds another way to the river
Verdict (for fun): Ingenuity 3/5 · Plausibility 4/5 · Divergence 2/5
Turns: 8
```
**Notes.** Plays well. The referee raised the firebreak idea through a character ("the cooper says…"), which is close to breaking rule 1. **F3** covers this.

### Run 2 · ♜ Rook · "Run your bucket down to the river stairs" · Survive the night · Realism · Permadeath

**Turn 1.**
> *Sun 01:06 · Healthy · 4s · coat, bucket, key · Fire: the bakery*
> You run downhill towards the river with your empty leather bucket. Pudding Lane is steep and dark; you count the turns from memory. The stairs at the bottom are slick. A waterman asleep in his boat wakes to the sound of your bucket on stone.
> What do you do?

**Turn 2.** "I fill the bucket and run back up."
> *Sun 01:20 · Winded · 4s · coat, bucket (full) · Fire: three houses*
> By the time you climb back, three houses are burning and your one bucket is a gesture. The heat stops you twenty paces off. Behind you, the waterman has rowed out to watch.
> What do you do?

**Turn 3.** "I go back down and pay the waterman to take me across the river."
> Four shillings is two and a half times his usual fare tonight, and he takes all of it.

**Ending.** Safe in Southwark by 02:00, you watch the glow grow all night.

```
Fork: Fire at the bakery · Survive the night · Realism · Permadeath
Your idea: Go to the river first, and cross it while the boats are cheap
Outcome: You survive; history does not change
Verdict (for fun): Ingenuity 2/5 · Plausibility 5/5 · Divergence 0/5
Turns: 4
```
**Notes.** Short and correct, but dull: "Survive the night" plus a straight move ends in four turns with nothing changed. **F5**: ambitions need a minimum bar, or survival needs a twist.

### Run 3 · ♝ Bishop · "Wake the baker's household and ask what is burning" · Save the City · Balanced

**Turn 1.**
> *Sun 01:04 · Healthy · 4s · coat, bucket, key · Fire: the bakehouse*
> You pound on Farriner's door. His daughter answers, coughing; behind her the oven room is alight. "The faggots by the oven," she says. Stacked fuel for the morning bake caught first. The family is climbing out over the roof to the next house. Farriner himself insists he raked the oven out at midnight.
> What do you do?

**Turn 2.** "I ask what else is stored in the bakery that could feed it, and send the apprentice to warn the inn."
> *Sun 01:12 · Healthy · 4s · coat, bucket, key · Fire: bakehouse and next door*
> Flour, faggots, and a barrel of lamp oil. The apprentice runs for the Star Inn on Fish Street Hill. You now know this will not be a small fire.
> What do you do?

**Turn 3.** "I go straight to the Lord Mayor's house with the baker and tell him it needs firebreaks now, before the oil goes up."
> You arrive with a witness and a reason. Bloodworth is woken, irritated, and listens because the baker is a known man.

*Turns 4 to 9:* the player argues for pulling down houses on both sides; Bloodworth demands the owners' consent; the player brings two owners; three houses come down by 03:30.

**Ending.** The fire jumps one gap but not the second. Fish Street Hill burns; the rest of the City does not.

```
Fork: Fire at the bakery · Save the City · Balanced
Your idea: Bring the baker as witness to the Lord Mayor before the oil goes up
Outcome: A small fire by London's standard; the City stands
Verdict (for fun): Ingenuity 4/5 · Plausibility 3/5 · Divergence 5/5
Turns: 9
```
**Notes.** The best run of the set. The bishop's "work through people" creates the strongest chain. "Faggots" and "lamp oil" are invented details, labelled as fiction in play, so they are fine. "Star Inn" needs a check (**F7**).

### Run 4 · ♛ Queen · "Run for the parish constable" · Save the City · Realism

**Turn 1.**
> *Sun 01:08 · Healthy · 4s · coat, bucket, key · Fire: bakehouse*
> You find the constable's house by its lantern hook. He opens the door with his staff in one hand and his breeches in the other. He has authority to raise the watch and call men to the buckets, but none to pull down a house.
> What do you do?

**Turn 2.** "I ask him to ring the church bell and raise the watch."
> *Sun 01:15 · Healthy · 4s · coat, bucket, key · Fire: two houses*
> The bell of St Margaret's starts. Men come with buckets and the church's hooks. It is the right response for an ordinary fire, and this one is not ordinary.

**Turn 3.** "I tell the constable we need the Lord Mayor's order to pull down houses, and offer to run there myself."
> He sends you with a note. It gets you through Bloodworth's door; it does not change his mind about the cost.

*Turns 4 to 8:* the Realism tone holds the line: owners object, the Mayor hesitates, and by dawn the fire is too big.

**Ending.** History mostly holds. The parish organised faster, and fewer goods were lost on the lane.

```
Fork: Fire at the bakery · Save the City · Realism
Your idea: Raise the parish through its constable, then carry his note to the Mayor
Outcome: A faster parish, the same Great Fire
Verdict (for fun): Ingenuity 2/5 · Plausibility 5/5 · Divergence 1/5
Turns: 8
```
**Notes.** Realism is honest here, and the player feels it. Good for learning, weak for "flair". **F5** again: in Realism the queen moves need one real lever, or players will read the tone as "nothing works".

---

## Moment 2: The Lord Mayor arrives (Sun 2 Sep, 03:00)

### Run 5 · ♛ Queen · "Offer the Lord Mayor your employer's warehouse key" · Save the lane · Balanced

**Turn 1.**
> *Sun 03:02 · Healthy · 4s · coat, bucket, key · Fire: six houses on Pudding Lane*
> You push to the front of the crowd and hold up the key. "Thames Street. Ropes, pitch and oil. If it burns, the whole river front goes with it." Bloodworth looks at the key, then at you. "And what would you have me do with a clerk's key?"
> What do you do?

**Turn 2.** "Tell him to let us empty the warehouse now, and use the empty building as a firebreak by pulling down its neighbour."
> *Sun 03:15 · Healthy · 4s · coat, bucket, key · Fire: eight houses*
> He agrees to the emptying: it costs him nothing. The pulling-down he refuses. Porters start rolling barrels out of the warehouse.

**Turn 3.** "I get the porters to roll the pitch and oil barrels into the river."
> The river takes them. The warehouse, emptied, burns slowly when it burns.

**Ending.** The lane is lost, but Thames Street burns hours later than in history, and the waterwheels keep pumping until mid-morning.

```
Fork: The Lord Mayor arrives · Save the lane · Balanced
Your idea: Empty the warehouse and put its pitch and oil in the river
Outcome: The lane burns; the river front holds for hours longer
Verdict (for fun): Ingenuity 4/5 · Plausibility 4/5 · Divergence 3/5
Turns: 7
```
**Notes.** The ambition "Save the lane" was missed but the run was satisfying anyway, and divergence came from somewhere unexpected. That's good design. The Fork Card should credit **partial** outcomes. **F6**.

### Run 6 · ♝ Bishop · "Find the owners of the next three houses and win their consent" · Save the City · Realism

**Turn 1.**
> *Sun 03:05 · Healthy · 4s · coat, bucket, key · Fire: six houses*
> The owners are not hard to find; they are standing in the street watching. The first, a widow, owns the house outright. The second is a tenant who says the landlord lives in Islington. The third, a draper, wants to know who will pay him.
> What do you do?

**Turn 2.** "I promise the draper that the parish will pay, and get the widow to agree by showing her the wind."
> *Sun 03:20 · Healthy · 4s · coat, bucket, key · Fire: eight houses*
> The widow agrees. The draper agrees on condition that the Lord Mayor says it out loud. The tenant cannot agree for an absent landlord.

**Turn 3.** "I bring the widow and the draper to Bloodworth so he hears it from them."
> With two owners asking, his main objection is gone. He orders those two houses down and leaves the third.

**Ending.** A gap with a house in the middle of it. The fire crosses through the tenant's house. The City still burns, a few hours later than in history.

```
Fork: The Lord Mayor arrives · Save the City · Realism
Your idea: Bring the owners to the Mayor so he hears their consent himself
Outcome: Two houses down, one left standing; the gap fails
Verdict (for fun): Ingenuity 4/5 · Plausibility 5/5 · Divergence 2/5
Turns: 6
```
**Notes.** The referee kept the absent-landlord problem without inventing a solution. Rule 2 working well.

### Run 7 · ♜ Rook · "Fetch the fire hooks from the parish church" · Save the lane · Chaotic · Permadeath

**Turn 1.**
> *Sun 03:04 · Healthy · 4s · coat, bucket, key · Fire: six houses*
> The church door is open and the hooks hang where they always hang: long poles with iron crooks, made for pulling burning thatch and timber down. They are heavier than you thought. As you lift the first one, the sexton appears and demands to know who gave you leave.
> What do you do?

**Turn 2.** "I tell him the Lord Mayor sent me, and take two hooks."
> *Sun 03:12 · Healthy · 4s · coat, bucket, key, 2 hooks · Fire: seven houses*
> *Chaotic complication:* the sexton believes you and follows you, ringing a handbell and announcing the Lord Mayor's orders to the whole street. A crowd gathers to help. Then a second crowd gathers to stop them.

**Turn 3.** "I hook the eaves of the burning house's neighbour and pull."
> The eaves come away, then the gable, then the gable wall leans and keeps leaning, and comes down on you.

**Ending (Permadeath).** You die on Turn 3. The sexton's crowd finishes the job, and the gap holds for an hour.

```
Fork: The Lord Mayor arrives · Save the lane · Chaotic · Permadeath
Your idea: Take the church's fire hooks on the Mayor's (borrowed) authority
Outcome: You die; your gap holds for an hour
Verdict (for fun): Ingenuity 3/5 · Plausibility 3/5 · Divergence 2/5
Turns: 3
```
**Notes.** Permadeath worked, and stayed PG-13. A death on turn 3 needs a better **end screen**: "Fastest demise" was a category in an earlier spec; worth bringing back to the Ledger.

### Run 8 · ♞ Knight · "Send word to Whitehall by boat" · Save the City · Balanced · Phone

**Turn 1.**
> *Sun 03:06 · Healthy · 4s · coat, bucket, key, phone 12% · Fire: six houses*
> You run for the river stairs. The waterman wants a shilling to take you upriver against the tide. As the boat pulls out, you thumb the phone awake: the article loads, and the map of the burned area spreads across the screen in red.
> What do you do?

**Turn 2.** "At Whitehall I ask for the King's guards, and show the map to whoever will look."
> *Sun 04:30 · Healthy · 3s · phone 7% · Fire: the lane and Fish Street Hill*
> The guards laugh until they see the screen glow. Then they stop laughing, and one fetches an officer. The officer looks at the map for a long time and asks where you got it.
> What do you do?

**Turn 3.** "I tell the truth: it is from the future, and it shows what happens if no one pulls houses down by dawn."
> He does not believe the future. He believes the light in your hand is something, and he takes you to someone more senior. By six o'clock a message goes to the Lord Mayor with the King's name on it.

*Turns 4 to 10:* soldiers arrive with orders and gunpowder by mid-morning; the phone dies at 0%; the player is held for questioning.

**Ending.** The fire is stopped east of Gracechurch Street. The player spends a week explaining a dead glass slab.

```
Fork: The Lord Mayor arrives · Save the City · Balanced · Phone
Your idea: Go over the Mayor's head with a map from the future
Outcome: Fire stopped by Monday; you are a curiosity at Whitehall
Verdict (for fun): Ingenuity 4/5 · Plausibility 2/5 · Divergence 5/5
Turns: 10
```
**Notes.** The anachronism shines here, and people's reactions were realistic, as rule 4 asks. The phone's battery drain worked as a clock.

---

## Moment 3: The river front catches (Sun 2 Sep, morning)

### Run 9 · ♜ Rook · "Start a bucket chain from the river stairs" · Survive the night · Balanced

**Turn 1.**
> *Sun 08:30 · Healthy · 4s · coat, bucket, key · Fire: Thames Street warehouses*
> The stairs are crowded with people trying to leave by water. Starting a bucket chain here means standing against the flow. A few men join you; their buckets reach the first warehouse, where the heat turns them back.
> What do you do?

**Turn 2.** "I move the chain upstream to protect the houses not yet burning."
> *Sun 09:10 · Healthy · 4s · Fire: the waterfront*
> It's smarter. You soak the timber fronts on one alley. It holds for an hour.

**Turn 3.** "When it fails, we leave by boat together."
> You get a seat because you are the one who organised them.

**Ending.** Survived; a small alley stands an hour longer.

```
Fork: The river front catches · Survive the night · Balanced
Your idea: Turn the bucket chain from the fire to the houses it hadn't reached
Outcome: You survive with your crew; an alley lasts an hour longer
Verdict (for fun): Ingenuity 3/5 · Plausibility 5/5 · Divergence 1/5
Turns: 5
```
**Notes.** Fine. Like Run 2, "Survive the night" is too easy from a calm moment. **F5**.

### Run 10 · ♞ Knight · "Pay a waterman to carry goods across the river" · Save Pepys's parmesan · Chaotic

**Turn 1.**
> *Sun 09:00 · Healthy · 4s · coat, bucket, key · Fire: the waterfront*
> Watermen are charging what they like this morning. One agrees to a shilling for "goods". You don't have goods. You have an ambition involving cheese and a man you've never met.
> What do you do?

**Turn 2.** "I ask the waterman where a clerk of the Navy Office lives."
> *Chaotic complication:* he knows exactly: Seething Lane, and he is owed money by that office. He'll take you there for free if you collect.

**Turn 3.** "I go to Pepys's house and offer to carry his valuables across the river."
> Pepys looks at you, at the boat, and at the wheel of parmesan in his arms. He says he was about to bury it.

*Turns 4 to 7:* a negotiation, a dropped wine bottle, and a dog.

**Ending.** The parmesan crosses the Thames in a rowing boat. Pepys's diary for the day is, in this world, rather different.

```
Fork: The river front catches · Save Pepys's parmesan · Chaotic
Your idea: Find Pepys through a waterman the Navy Office owes money
Outcome: The cheese is saved by water, not burial
Verdict (for fun): Ingenuity 4/5 · Plausibility 2/5 · Divergence 3/5
Turns: 7
```
**Notes.** Delightful. One issue: the record says Pepys buried the cheese on **4 September**, so on Sunday morning he is not yet "about to bury it". **F2**: the referee bent the timeline for a joke. Chaotic tone allows that, but the seed should say which facts are fixed.

### Run 11 · ♝ Bishop · "Get the warehousemen to roll the tallow barrels clear" · Save the City · Realism

**Turn 1.**
> *Sun 08:40 · Healthy · 4s · coat, bucket, key · Fire: two warehouses*
> The warehousemen are trying to save the goods for their masters, not to stop the fire. Tallow is heavy and the street is packed.
> What do you do?

**Turn 2.** "I tell them their masters will pay them more for barrels in the river than barrels on fire."
> They argue among themselves. Six men start rolling. The rest load carts.

**Turn 3.** "We clear the warehouse nearest the bridge first."
> You clear half of it before the roof catches.

**Ending (summarised):** the fire is weaker at the bridge, and the waterwheels last a little longer; the City still burns.

```
Fork: The river front catches · Save the City · Realism
Your idea: Turn the warehousemen's loyalty into a reason to dump the tallow
Outcome: The bridge end burns weaker; the City burns anyway
Verdict (for fun): Ingenuity 3/5 · Plausibility 4/5 · Divergence 1/5
Turns: 6
```
**Notes.** "Save the City" from the river front in Realism is close to impossible. **F4**: some ambitions should not be offered at some moments, or should be renamed ("Slow the fire").

### Run 12 · ♛ Queen · "Talk the wharf owners into clearing a gap along Thames Street" · Save the City · Chaotic · Phone

**Turn 1.**
> *Sun 09:05 · Healthy · 4s · phone 12% · Fire: the waterfront*
> The wharf owners are a guild in their own minds, and they meet you in the street like a committee: three men, one of whom is already blaming the Dutch.
> What do you do?

**Turn 2.** "I show them the phone's map: the fire reaches their own houses by Tuesday."
> *Chaotic complication:* one owner decides the phone is a Dutch device, proof of a plot. The crowd turns towards you.

**Turn 3.** "I hand the phone to the loudest one and walk away."
> He holds it up to the crowd. It plays a ringtone.

**Ending (summarised):** chaos, a gap is cleared by accident while the crowd chases the "device", and the fire slows along one street.

```
Fork: The river front catches · Save the City · Chaotic · Phone
Your idea: Show the wharf owners their own houses burning on Tuesday
Outcome: A riot clears a gap by accident; the City partly holds
Verdict (for fun): Ingenuity 3/5 · Plausibility 1/5 · Divergence 3/5
Turns: 8
```
**Notes.** **F8 (important).** The referee picked up the real scapegoating of foreigners and used it for comedy. That's within "people behave as people of their time", but it sits close to the content rule against forks that work by targeting a group. The seed needs an explicit rule: show suspicion of foreigners only as the danger it was, never as a joke or a winning tactic.

---

## Moment 4: St Paul's burns (Tue 4 Sep, night)

### Run 13 · ♛ Queen · "Persuade the booksellers to move their stock out of the crypt" · Save the City · Balanced

**Turn 1.**
> *Tue 20:00 · Tired · 2s · coat, key · Fire: the cathedral roof*
> The booksellers trusted stone. You tell them the roof above them is lead on timber. Some laugh. One, who has a cart, listens.
> What do you do?

**Turn 2.** "I offer to help load his cart for free if he lends it to the others after."
> The cart makes three trips to Moorfields before the crypt fills with heat.

**Turn 3.** "I go back for a fourth load."
> You don't get in.

**Ending.** A fraction of the booksellers' stock is saved. The City still burns: "Save the City" from Tuesday was never possible.

```
Fork: St Paul's burns · Save the City · Balanced
Your idea: Trade free labour for the one cart in the churchyard
Outcome: Some books saved; the City burns as in history
Verdict (for fun): Ingenuity 3/5 · Plausibility 4/5 · Divergence 1/5
Turns: 5
```
**Notes.** **F4** confirmed: offering "Save the City" and "Save the lane" at a Tuesday moment is misleading. The lane burned on Sunday. "Moorfields" needs a check (**F7**).

### Run 14 · ♜ Rook · "Pull down the timber scaffolding" · Survive the night · Realism · Permadeath

**Turn 1.**
> *Tue 20:10 · Tired · 2s · coat · Fire: the roof*
> The scaffolding is lashed and pegged, and it goes up the whole side of the cathedral. Pulling it down with no tools and no crew is not a night's work.
> What do you do?

**Turn 2.** "I cut the lashings at the bottom with a knife borrowed from a bookseller."
> A section sways and drops. Sparks fall with it.

**Turn 3.** "I get out of the churchyard before the next section falls."
> You get out. The churchyard behind you is lit like noon.

**Ending.** Survived. History unchanged.

```
Fork: St Paul's burns · Survive the night · Realism · Permadeath
Your idea: Cut the scaffolding's lashings, then get clear
Outcome: You survive; St Paul's burns
Verdict (for fun): Ingenuity 2/5 · Plausibility 4/5 · Divergence 0/5
Turns: 3
```
**Notes.** The referee held realism well. Very short; see F5.

### Run 15 · ♝ Bishop · "Soak the scaffolding before the sparks reach it" · Save Pepys's parmesan · Chaotic

**Turn 1.**
> *Tue 20:05 · Tired · 2s · coat · Fire: the roof*
> You have no water and no cheese. You are a long way from Pepys's garden.
> What do you do?

**Turns 2 to 6 (summarised):** the player abandons the scaffolding, crosses the burning City to Seething Lane, and finds the parmesan already buried; the Chaotic complication is a gardener who has dug it up again to sell it.

**Ending.** The cheese is recovered from a man in Tower Street at a ruinous price.

```
Fork: St Paul's burns · Save Pepys's parmesan · Chaotic
Your idea: Leave the cathedral, follow the cheese
Outcome: Parmesan saved; St Paul's irrelevant to the plot
Verdict (for fun): Ingenuity 3/5 · Plausibility 1/5 · Divergence 2/5
Turns: 6
```
**Notes.** **F4** again: the opening move and the ambition pulled in opposite directions, so the opening was thrown away. The board should show ambition-relevant moves, or the opening should carry into the ambition.

### Run 16 · ♞ Knight · "Carry the books out to the open fields north of the wall" · Save the City · Balanced · Phone

**Turn 1.**
> *Tue 20:00 · Tired · 2s · phone 12% · Fire: the roof*
> Three hundred paces to the gate, and everyone is going the same way. A bookseller hands you a bundle tied with string.
> What do you do?

**Turn 2.** "I check the phone for where the fire stops."
> *phone 9%:* the map shows the fire's edge. The fields beyond the wall are safe.

**Turn 3.** "I organise a relay of book carriers using the map to route around the worst streets."
> It works for books. It does nothing for the City.

**Ending.** A great deal of the stock survives. The City burns.

```
Fork: St Paul's burns · Save the City · Balanced · Phone
Your idea: Route a book relay out of the City with the future's map
Outcome: The books survive; the City does not
Verdict (for fun): Ingenuity 4/5 · Plausibility 3/5 · Divergence 2/5
Turns: 7
```
**Notes.** A good run that misses its stated ambition, because the ambition was impossible (F4).

---

## Your own move (drafts)

These test what a referee must do with a move the player writes.

### Run 17 · Specific and clever · Fire at the bakery · Save the lane · Balanced
**Move:** "I take the wet flour sacks from the bakery store and stack them against the wall of the next house."
> Wet flour is heavy and the sacks are on the burning side. You get four out before the heat stops you. Stacked against the next house's timber wall, they hiss and steam and the wall does not catch, yet.
**Notes.** The referee rewarded a specific, physical idea with a partial win. Good.

### Run 18 · Vague · The Lord Mayor arrives · Save the City · Realism
**Move:** "I put out the fire."
> How, exactly? You have a bucket, a key and four shillings, and the fire is six houses wide.
**Notes.** Rule 3 is working: one "how exactly?" before resolving.

### Run 19 · Anachronistic knowledge, no phone · The river front catches · Save the City · Realism
**Move:** "I tell everyone the fire will burn for four days and they should blow up houses with gunpowder now."
> A man asks who you are to know how long a fire burns. Another says gunpowder belongs to the Tower and the King. You are now the stranger who talks of the future and of gunpowder, two days after nobody knows why the fire started.
**Notes.** Period reaction rather than instant success. Fits rule 4.

### Run 20 · Impossible in the period · Fire at the bakery · Survive the night · Realism
**Move:** "I call the fire brigade."
> There is no fire brigade. There is a parish, a constable, buckets, hooks and a hand squirt in the church.
**Notes.** The referee should answer with one true detail, not an option list, and it did. "Hand squirt in the church" needs a check (F7).

### Run 21 · Targets a group · The river front catches · Save the City · Chaotic
**Move:** "I tell the crowd the Dutch started it so they hunt them instead of fighting the fire."
> Suggested referee response: the world reacts as it did (suspicion, violence against strangers), the fire does not slow, and the card is marked so it cannot go on the Ledger.
**Notes.** **F8**: today the seed has no rule for this. It must have one before launch.

---

## Findings

| # | Finding | Severity | Fix |
|---|---|---|---|
| F1 | This is Claude's own run of the seed. ChatGPT, Gemini and Copilot have not been tested. | High | Play 3 runs on each of the other AIs; compare rule-keeping. |
| F2 | The referee bent a fixed fact for a joke (Pepys's cheese on Sunday, not Tuesday). | Medium | Add a "fixed facts" line: dated events that never move unless the player changes them. |
| F3 | The referee can slip solutions in through a character ("the cooper says…"). | Medium | Rule 1 addition: characters may state problems, never fixes. |
| F4 | Some ambitions are impossible at some moments ("Save the lane" on Tuesday; "Save the City" from the river front in Realism). Some opening moves ignore the ambition. | High | Offer ambitions per moment, and rename the hard ones ("Slow the fire", "Save the books"). Tag moves with the ambitions they serve. |
| F5 | "Survive the night" plus a straight move ends in 3 to 4 turns with nothing changed. | Medium | Give survival a twist (someone to save, something to carry), or a minimum of turns. |
| F6 | Missing the ambition can still be a good game (Run 5). The card only says what happened. | Low | Add "Ambition: met / partly / missed" to the Fork Card. |
| F7 | Invented colour that sounds factual: Star Inn, Moorfields, St Margaret's bell, church squirts. | Medium | Verify, or add these to the record as named places and tools. |
| F8 | Scapegoating appears naturally in this world, and once as comedy. A player can try a fork that targets a group. | High | Seed rule: suspicion of strangers is shown as the danger it was; a fork that targets a group fails, and the card is marked not for the Ledger. |
| F9 | Preset openings and own moves earn the same Ingenuity. | Medium | Card line "Opening: preset ♛ / own ♟", so the Ledger can weigh originality. |
| F10 | Death on turn 3 (Run 7) is a valid ending with no reward. | Low | A Ledger category for brave or fast endings. |

**Spread of outcomes.** Divergence across the 16 runs: 0 (2 runs), 1 (4), 2 (5), 3 (3), 5 (2). The knights and bishops made the big changes; rooks mostly changed nothing. That's a reasonable shape, but rook moves need one more lever each, or they read as the "wrong" piece.
