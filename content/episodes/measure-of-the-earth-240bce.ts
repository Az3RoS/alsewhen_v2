import type { Episode } from "../types";

// Eratosthenes's own book is lost. The method is known from Cleomedes (Caelestia 1.7), writing centuries later,
// and the figures differ between ancient writers. Facts below follow Wikipedia's "Eratosthenes" and
// "Earth's circumference" and T. L. Heath, A History of Greek Mathematics II (1921), pp. 106–107.
export const measureOfTheEarth: Episode = {
  id: "ep-003",
  number: 3,
  code: "SY9",
  slug: "measure-of-the-earth-240bce",
  status: "draft",
  title: "A shadow at noon",
  hook: "A rod, a well far up the Nile, and the size of the whole Earth. You already know the answer. Can you make them believe it?",
  playMinutes: 15,
  difficulty: 2,

  context: {
    year: "about 240 BCE",
    eraNote: "Reign of Ptolemy III · Alexandria at the height of its learning",
    place: "Alexandria",
    region: "Ptolemaic Egypt",
    perspective: "A copyist at the Library",
    perspectiveNote: "Working for the new librarian, Eratosthenes of Cyrene. No rank, no school of your own, and the only person in Alexandria who knows how big the Earth is.",
  },

  moments: [
    {
      id: "well",
      day: "Spring",
      time: "",
      title: "Word of the well",
      detail: "Accounts reach the Library that at Syene, far up the Nile, the sun at noon on the longest day lights a well to the bottom and an upright rod casts no shadow.",
      forkable: true,
      scene: "The librarian has asked for every account of Syene the Library holds. Open with the player in a reading room, a basket of rolls at their feet, as a slave of the Library brings word that the librarian wants them.",
      hints: ["Who in this city has actually stood at Syene at noon?", "What would you need to know about Syene besides the well?"],
      moves: [
        { piece: "queen", text: "Have the King's officials at Syene write down the noon sun" },
        { piece: "rook", text: "Find every roll in the Library that mentions Syene" },
        { piece: "bishop", text: "Ask sailors at the harbour who have been to Syene" },
        { piece: "knight", text: "Take a boat up the Nile to see the well yourself" },
      ],
    },
    {
      id: "noon",
      day: "The summer solstice",
      time: "Noon",
      title: "A shadow in Alexandria",
      detail: "At the same noon, an upright rod in Alexandria still casts a shadow. By Cleomedes's account, its angle is one fiftieth of a full circle.",
      forkable: true,
      scene: "It is the longest day. Open with the player in a courtyard of the Museum just before noon, beside an upright bronze rod and a bowl-shaped sundial, with a few scholars watching.",
      hints: ["How sure can you be of a shadow's edge?", "One rod or many? One city or two?"],
      moves: [
        { piece: "queen", text: "Get the palace's instrument makers to build a taller rod" },
        { piece: "rook", text: "Read the shadow in a bowl sundial marked in parts of a circle" },
        { piece: "bishop", text: "Have several people measure at once and compare" },
        { piece: "knight", text: "Have someone measure in a second city on the same day" },
      ],
    },
    {
      id: "distance",
      day: "After the solstice",
      time: "",
      title: "How far to Syene?",
      detail: "The distance from Alexandria to Syene is taken as 5,000 stadia. How it was measured is not recorded with certainty.",
      forkable: true,
      scene: "The angle is known; the distance is not trusted. Open with the player in the Library's record rooms, facing a clerk of the royal administration who guards the surveys of Egypt.",
      hints: ["Who in Egypt measures land for a living, and why?", "Is the road to Syene the same as the straight line?"],
      moves: [
        { piece: "queen", text: "Ask the King's office for the royal surveyors' records" },
        { piece: "rook", text: "Pace the road along the Nile yourself" },
        { piece: "bishop", text: "Ask the tax scribes how they reckon distances" },
        { piece: "knight", text: "Time a boat downriver from Syene" },
      ],
    },
    {
      id: "result",
      day: "Later",
      time: "",
      title: "The size of the Earth",
      detail: "Fifty times 5,000: the Earth is 250,000 stadia round, as Cleomedes gives it. Other ancient writers give 252,000.",
      forkable: false,
    },
  ],

  sourcesNote: "A geographer who went up the Nile two centuries later, describing the well and the scholars' hall. Read what they knew, then change what they measured.",
  known: "how Eratosthenes measured the Earth",
  outcome: [
    { value: "1/50", label: "of a circle" },
    { value: "5,000", label: "stadia to Syene" },
    { value: "250,000", label: "stadia round" },
  ],
  outcomeNote: "No one knows the length of his stade, so the answer in kilometres is still argued. Syene is in fact about 1° north of the tropic and 3° east of Alexandria.",
  curiousDetail: "According to the Suda, some critics called Eratosthenes 'Beta': second best at everything.",

  dispatches: [
    {
      kind: "scroll",
      source: "Strabo, Geography, Book 17",
      date: "Early 1st century CE",
      excerpt:
        "“At Syene there is a well which indicates the summer solstice, because these places lie under the tropical circle… When the sun is vertical to us, it must necessarily cast its rays down wells, however deep they may be, to the water.”",
      url: "https://archive.org/details/india.history.resource.106404",
      verified: false,
      object: { material: "Greek text, copied on rolls; known from medieval manuscripts", heldAt: "No ancient copy survives", translator: "H. C. Hamilton and W. Falconer, 1857" },
    },
    {
      kind: "scroll",
      source: "Strabo, Geography, Book 17",
      date: "Early 1st century CE",
      excerpt:
        "“The Museum is a part of the palaces. It has a public walk and a place furnished with seats, and a large hall, in which the men of learning, who belong to the Museum, take their common meal.”",
      url: "https://archive.org/details/india.history.resource.106404",
      verified: false,
      object: { material: "Greek text, copied on rolls; known from medieval manuscripts", heldAt: "No ancient copy survives", translator: "H. C. Hamilton and W. Falconer, 1857" },
    },
  ],

  player: {
    role: "a young copyist at the Library of Alexandria, working for the new librarian, Eratosthenes of Cyrene",
    kitForGM:
      "a reed pen and ink, a wax tablet and stylus, a small purse of bronze coins, and a note sealed by the librarian asking for help 'for the King's Library' (decide who will honour it, plausibly for the period)",
  },
  kit: ["Reed pen · ink", "Wax tablet", "Purse of bronze coins", "Librarian's sealed note"],

  ambitions: [
    { id: "accept", label: "Convince the Museum", goal: "Get a measurement of the Earth that the most sceptical scholar at the Museum's table accepts.", default: true },
    { id: "exact", label: "Beat the record", goal: "Make the measurement more exact than the record, and know how far off it could be." },
    { id: "elephants", label: "King's elephants", goal: "Get the distance to Syene measured by the King's war elephants.", requiresTone: "chaotic" },
  ],
  allowedTones: ["realism", "balanced", "chaotic"],

  anachronism: {
    label: "Phone · 15%",
    text: "The player also has a smartphone at 15% battery with no signal and a map app that still shows their last location in Alexandria. Battery drops with use. People react to it as people of Ptolemaic Alexandria realistically would.",
  },

  hints: [
    "You know the answer. Why would anyone at the Museum take it from a copyist?",
    "Who in Egypt already measures things for a living?",
    "Which of the numbers would you trust least, and how would you test it?",
  ],

  pressure: "days to the solstice and how far the measurement has got",
  gaps: [
    "How the 5,000 stadia were measured: a late source, Martianus Capella, says royal surveyors measured it; nothing earlier confirms how.",
    "The length of Eratosthenes's stade, and so his answer in modern units.",
    "Eratosthenes's own book, On the Measurement of the Earth, is lost; the method is known from Cleomedes, writing centuries later.",
    "The exact year of the measurement.",
  ],

  // Heroic and Mythic are drafts until playtested on three AIs (ADR-001 §6).
  heroic: {
    goal: "By the end of the year, the Library holds a measurement of the Earth whose angle and distance were both measured this year by people you organised.",
    pieces: ["rook", "knight"],
    fixedFacts: [
      "Syene's well is lit to the bottom at noon only around the summer solstice.",
      "The shadow at Alexandria at that noon is about one fiftieth of a circle.",
      "The Nile flows north; boats sail south on the north wind and come back north with the current.",
    ],
    opposition: [
      "Scholars at the Museum doubt any number that comes from a copyist.",
      "Royal officials guard the surveys of Egypt and want a reason to open them.",
      "Boatmen and guides charge more as travellers crowd the river.",
    ],
  },
  mythic: {
    momentId: "distance",
    goal: "Change how the ancient world measures itself, not only this one number.",
    until: "100 BCE",
    fixedFacts: [
      "The shadow at Alexandria at the solstice noon is about one fiftieth of a circle.",
      "Syene is in fact a little north of the tropic and east of Alexandria, whatever anyone believes.",
    ],
  },

  toVerify: [
    "Both Strabo excerpts: wording against the page images of Hamilton and Falconer, vol. III (1857), 17.1.8 and 17.1.48 (checked so far against the scan's text layer only)",
    "Eratosthenes librarian under Ptolemy III, measurement around 240 BCE (Wikipedia; check Roller 2010)",
    "One fiftieth of a circle, 5,000 stadia, 250,000 (Cleomedes) and 252,000 (Strabo, Theon) stadia (Heath 1921, pp. 106–107)",
    "Syene about 1° north of the tropic and 3° east of Alexandria",
    "Martianus Capella as the source for royal surveyors measuring the distance",
    "'Beta' nickname from the Suda",
    "A bowl-shaped sundial (skaphe) in Cleomedes's account of the measurement",
  ],
};
