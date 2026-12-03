import type { Episode } from "../types";

// Dates follow Walter Spink's chronology (Ajanta: History and Development, 2005–2017), as summarised on
// Wikipedia's "Ajanta Caves". Spink's year-by-year dates are one scholar's reconstruction; the Archaeological
// Survey of India dates the later work into the 6th century. The seed tells the referee so.
export const ajanta: Episode = {
  id: "ep-002",
  number: 2,
  code: "AJ5",
  slug: "painters-of-ajanta-477",
  status: "draft",
  title: "The unfinished hall",
  hook: "A minister's cave, half painted. Pigment for a season. And you already know the money is about to stop.",
  playMinutes: 15,
  difficulty: 2,

  context: {
    year: "about 468–480 CE",
    eraNote: "Reign of the Vakataka king Harisena · a gorge in the Deccan, cut into the rock for six centuries",
    place: "Ajanta",
    region: "Deccan, India",
    perspective: "A painter's apprentice",
    perspectiveNote: "On the scaffold in Cave 16, the hall given by the minister Varahadeva. No patron, no name in any inscription, and the only person at Ajanta who knows when the work will stop.",
  },

  moments: [
    {
      id: "halt",
      day: "About 468 CE",
      time: "",
      title: "The money stops",
      detail: "Facing the Asmaka kings, most patrons stop. Only the royal caves go on.",
      forkable: true,
      scene: "The minister's steward has come to Cave 16: with the Asmakas pressing on the borders, payments are to stop. Other workshops along the gorge are packing up. Open with the player on the scaffold, the hall half painted, the steward below.",
      hints: ["Who is still paying, and why them?", "What does a half-painted wall mean to the monks who will live in front of it?"],
      moves: [
        { piece: "queen", text: "Ask the steward to carry a petition to the minister" },
        { piece: "rook", text: "Paint the wall around the shrine door before you go" },
        { piece: "bishop", text: "Offer your hands to the sub-king's caves, still being paid" },
        { piece: "knight", text: "Ask the monks to feed the painters in return for the work" },
      ],
    },
    {
      id: "hiatus",
      day: "About 472–475 CE",
      time: "",
      title: "The hiatus",
      detail: "Work stops across the whole site. By about 475 the Asmakas have replaced Upendragupta as the local rulers, and work starts again.",
      forkable: false,
    },
    {
      id: "king",
      day: "477 CE",
      time: "",
      title: "The king dies",
      detail: "King Harisena dies. The great patrons stop; only the Asmakas' own Cave 26 goes on.",
      forkable: true,
      scene: "News has come up the gorge that King Harisena is dead. The scaffolds in the royal and courtly caves are going quiet. Open with the player at the workshop's fire at dusk, the paint for tomorrow already ground.",
      hints: ["Whose money does not depend on the king?", "What is worth finishing if only one thing can be?"],
      moves: [
        { piece: "queen", text: "Go to the Asmakas' cave and ask for work" },
        { piece: "rook", text: "Finish the shrine's painting before anyone can stop you" },
        { piece: "bishop", text: "Get the other caves' painters to pool their pigment" },
        { piece: "knight", text: "Look for new donors among the farmers and traders downriver" },
      ],
    },
    {
      id: "gifts",
      day: "About 478–480 CE",
      time: "",
      title: "Small gifts",
      detail: "Monks and lesser donors pay for small Buddhas wherever wall space is left, often naming the giver.",
      forkable: true,
      scene: "A monk wants a small Buddha painted beside the doorway, with a line naming him as the giver, and two more donors are waiting. Open with the player in the doorway of the hall, lamp lit.",
      hints: ["Who decides which wall belongs to whom?", "What would make these small gifts add up to something?"],
      moves: [
        { piece: "queen", text: "Ask the senior monk who decides which walls may be used" },
        { piece: "rook", text: "Paint as many small Buddhas as the light allows" },
        { piece: "bishop", text: "Keep a list of donors and match each one to a wall" },
        { piece: "knight", text: "Teach the monks to paint their own" },
      ],
    },
    {
      id: "end",
      day: "After 480 CE",
      time: "",
      title: "The work stops",
      detail: "By Spink's account, no new image is made at the site after about 480. Many caves are left unfinished.",
      forkable: false,
    },
  ],

  sourcesNote: "Words the donors had carved and painted at the caves, read and translated in 1881. Read what they asked for, then change what they got.",
  known: "why Ajanta was left unfinished",
  outcome: [
    { value: "36", label: "cave foundations" },
    { value: "c. 20", label: "years of work" },
    { value: "~600", label: "years between phases" },
  ],
  outcomeNote: "Many caves were left unfinished. The c. 20 years follow Spink's dating. In 1819 a British officer was shown Cave 10; people living nearby had always known the caves.",
  curiousDetail: "The paintings are on dry plaster, not wet: true fresco needs wet plaster, so Ajanta's are called dry fresco.",

  dispatches: [
    {
      kind: "inscription",
      source: "Inscription of Varahadeva, Cave 16",
      date: "Late 5th century CE",
      excerpt:
        "“Again, may the whole world attain the state of tranquillity, excellence, freedom from evil, and sorrow, and various sins.”",
      url: "https://archive.org/details/inscriptionsfro00indrgoog",
      verified: false,
      object: { material: "Cut into the rock of the cave", heldAt: "In place, Cave 16, Ajanta, India", translator: "Bhagwanlal Indraji, in Burgess and Indraji, 1881" },
    },
    {
      kind: "inscription",
      source: "Inscription on Cave 10, beside the arch",
      date: "About 1st century BCE, by the letter forms",
      excerpt: "“The gift of a cave-facade by Vāsithiputa Katahadi.”",
      url: "https://archive.org/details/inscriptionsfro00indrgoog",
      verified: false,
      object: { material: "Cut into the rock of the cave front", heldAt: "In place, Cave 10, Ajanta, India", translator: "Bhagwanlal Indraji, in Burgess and Indraji, 1881" },
    },
  ],

  player: {
    role: "an apprentice in the workshop painting the hall of Cave 16, the monastery given to the monks by Varahadeva, minister of King Harisena",
    kitForGM:
      "brushes, earth pigments (red and yellow ochre, green earth, lamp-black, white), a small and costly cake of blue, an oil lamp, and a palm leaf with the master painter's sketches of the scenes still to be painted (decide which Buddhist stories they show, plausibly for the period, and reveal them only when the player looks)",
  },
  kit: ["Brushes · earth pigments", "Cake of blue", "Oil lamp", "Palm-leaf sketches"],

  ambitions: [
    { id: "hall", label: "Finish the hall", goal: "See the hall of Cave 16 fully painted before the money stops for good.", default: true },
    { id: "site", label: "Keep Ajanta working", goal: "Make sure painters are still working at Ajanta in 490." },
    { id: "self", label: "Paint yourself in", goal: "Get your own face into a mural where people will still see it in 2,000 years.", requiresTone: "chaotic" },
  ],
  allowedTones: ["realism", "balanced", "chaotic"],

  anachronism: {
    label: "Phone · 9%",
    text: "The player also has a smartphone at 9% battery with no signal and photographs of the caves as they look in the 21st century: worn, unfinished, lit by visitors' torches. Battery drops with use. People react to it as people of the 5th-century Deccan realistically would.",
  },

  hints: [
    "You know the money stops. Why would anyone believe a painter?",
    "Who at the caves needs something that you could give?",
    "What is the smallest change that would still be there in 1,500 years?",
  ],

  pressure: "what is left of the pigment and the paid work",
  gaps: [
    "The painters' names: almost none are recorded, and how workshops were paid and organised is not known.",
    "The year-by-year dates are Walter Spink's reconstruction; other scholars, and the Archaeological Survey of India, date the later work into the 6th century.",
    "What the monks living at the caves did after the patrons stopped.",
  ],

  // Heroic and Mythic are drafts until playtested on three AIs (ADR-001 §6).
  heroic: {
    goal: "The hall of Cave 16 is fully painted, walls and ceiling, when King Harisena dies in 477.",
    pieces: ["rook", "bishop"],
    fixedFacts: [
      "In about 468 most patrons stop paying because of the Asmaka threat; only the king's cave and the sub-king's caves go on.",
      "Work stops across the site from about 472 to about 475.",
      "Paint goes onto dry plaster laid over the rock: a wall cannot be painted before it is plastered, and lamps are needed away from the doorway.",
      "King Harisena dies in 477.",
    ],
    opposition: [
      "Other workshops compete for the few patrons still paying.",
      "The monks living in the hall want quiet and their cells, not scaffolds in the way.",
      "Traders charge more for pigment and lamp oil in troubled years.",
    ],
  },
  mythic: {
    momentId: "king",
    goal: "Change what becomes of Ajanta after the great patrons leave, not only this year.",
    until: "700 CE",
    fixedFacts: [
      "King Harisena dies in 477, and the great patrons stop paying.",
      "The Asmakas pay only for their own cave, and rise against Harisena's son; the Vakataka dynasty ends.",
    ],
  },

  toVerify: [
    "Both excerpts: diacritics and punctuation against the page images of Burgess and Indraji 1881, pp. 66–73 (checked so far against the scan's text layer only)",
    "Cave 10 inscription position: 'on the left side of the arch on the front' (Burgess and Indraji 1881)",
    "Spink's dates: halt about 468, hiatus about 472–475, Harisena's death 477, intrusions 478–480, nothing after about 480 (from Wikipedia's summary of Spink 2007; check Spink directly)",
    "Cave 16 given by Varahadeva, minister of Harisena (inscription and Wikipedia agree; check Spink)",
    "36 identifiable cave foundations; nearly 600 years between the phases; John Smith shown Cave 10 on 28 April 1819",
    "Dry fresco: painted on dry plaster (Harle 1994, via Wikipedia)",
    "A costly blue in the painters' kit: whether Ajanta's blue is lapis lazuli is claimed widely but not yet checked",
  ],
};
