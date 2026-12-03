import type { Episode } from "../types";

export const greatFire: Episode = {
  id: "ep-001",
  number: 1,
  code: "JR6",
  slug: "great-fire-of-london-1666",
  status: "published",
  title: "Pudding Lane, 1 AM",
  hook: "Smoke under the door. Four shillings in your pocket. And you already know how this ends.",
  playMinutes: 10,
  difficulty: 2,

  context: {
    year: "1666",
    eraNote: "Reign of Charles II · the end of a long, dry summer",
    place: "Pudding Lane",
    region: "City of London, England",
    perspective: "A lodging clerk",
    perspectiveNote: "Two doors from the bakery. No title, no influence, and the only person in London who knows what happens next.",
  },

  moments: [
    {
      id: "spark",
      day: "Sun 2 Sep",
      time: "01:00",
      title: "Fire at the bakery",
      detail: "Flames break out in Thomas Farriner's bakery. The lane is asleep.",
      forkable: true,
      scene: "Open in the player's room as they wake to smoke. The bakery two doors down is alight; the street has not yet woken.",
      hints: ["Who else on the lane is awake at this hour?", "What in your room could carry water, or carry a warning?"],
      moves: [
        { piece: "knight", text: "Hammer on every door on the lane" },
        { piece: "rook", text: "Run your bucket down to the river stairs" },
        { piece: "bishop", text: "Wake the baker's household and ask what is burning" },
        { piece: "queen", text: "Run for the parish constable" },
      ],
    },
    {
      id: "mayor",
      day: "Sun 2 Sep",
      time: "03:00",
      title: "The Lord Mayor arrives",
      detail: "Sir Thomas Bloodworth inspects the fire. Houses are not pulled down in time.",
      forkable: true,
      scene: "Several houses are burning. The Lord Mayor, Sir Thomas Bloodworth, has arrived and is reluctant to order houses pulled down. Open with the player in the crowd near him.",
      hints: ["Pulling a house down means someone loses it. Who pays?", "Who could give an order the Lord Mayor can't ignore?"],
      moves: [
        { piece: "queen", text: "Offer the Lord Mayor your employer's warehouse key" },
        { piece: "bishop", text: "Find the owners of the next three houses and win their consent" },
        { piece: "rook", text: "Fetch the fire hooks from the parish church" },
        { piece: "knight", text: "Send word to Whitehall by boat" },
      ],
    },
    {
      id: "river",
      day: "Sun 2 Sep",
      time: "Morning",
      title: "The river front catches",
      detail: "Warehouses of oil, tallow and pitch ignite. The waterwheels under London Bridge are lost.",
      forkable: true,
      scene: "The fire has reached the riverside warehouses and the waterwheels under London Bridge. Open with the player on Thames Street as people crowd towards the river.",
      hints: ["Where else in London is there water?", "Who owns the boats, and what do they want?"],
      moves: [
        { piece: "rook", text: "Start a bucket chain from the river stairs" },
        { piece: "knight", text: "Pay a waterman to carry goods across the river" },
        { piece: "bishop", text: "Get the warehousemen to roll the tallow barrels clear" },
        { piece: "queen", text: "Talk the wharf owners into clearing a gap along Thames Street" },
      ],
    },
    {
      id: "pauls",
      day: "Tue 4 Sep",
      time: "Night",
      title: "St Paul's burns",
      detail: "Booksellers have moved their stock into the cathedral's crypt, trusting the stone.",
      forkable: true,
      scene: "The fire is approaching St Paul's Cathedral. Booksellers are carrying stock into the crypt. Open with the player in the churchyard; they have lost their lodgings but kept their kit unless they say otherwise.",
      hints: ["The walls are stone. What about the roof?", "Who would carry a crypt full of books, and for what?"],
      moves: [
        { piece: "queen", text: "Persuade the booksellers to move their stock out of the crypt" },
        { piece: "rook", text: "Pull down the timber scaffolding" },
        { piece: "bishop", text: "Soak the scaffolding before the sparks reach it" },
        { piece: "knight", text: "Carry the books out to the open fields north of the wall" },
      ],
    },
    {
      id: "end",
      day: "Thu 6 Sep",
      time: "",
      title: "The fire is stopped",
      detail: "The wind drops. Firebreaks, some blown with gunpowder, finally hold.",
      forkable: false,
    },
  ],

  outcome: [
    { value: "~13,200", label: "houses destroyed" },
    { value: "87", label: "parish churches" },
    { value: "1", label: "cathedral" },
  ],
  outcomeNote: "Few deaths were recorded. The true number is unknown.",
  curiousDetail: "On 4 September the diarist Samuel Pepys buried his wine and his parmesan cheese in his garden.",

  dispatches: [
    {
      kind: "newspaper",
      source: "The London Gazette, No. 85",
      date: "3–10 September 1666",
      excerpt:
        "On the second instant, at one of the clock in the Morning, there hapned to break out, a sad and deplorable Fire, in Pudding-lane, neer New Fish-street…",
      url: "https://www.thegazette.co.uk/London/issue/85/page/1",
      verified: false,
    },
    {
      kind: "diary",
      source: "Samuel Pepys, diary",
      date: "2 September 1666",
      excerpt:
        "“Lord! what can I do? I am spent: people will not obey me. I have been pulling down houses; but the fire overtakes us faster than we can do it.” (the Lord Mayor, as recorded by Pepys)",
      url: "https://www.pepysdiary.com/diary/1666/09/02/",
      verified: false,
    },
  ],

  player: {
    role: "a clerk lodging two doors from Thomas Farriner's bakery on Pudding Lane",
    kitForGM:
      "4 shillings, a wool coat, a leather fire bucket, and the key to their employer's warehouse on Thames Street (decide its contents, period-accurately, and reveal them only when the player looks)",
  },
  kit: ["4 shillings", "Wool coat", "Leather fire bucket", "Warehouse key · Thames St"],

  ambitions: [
    { id: "survive", label: "Survive the night", goal: "Survive until dawn on Monday 3 September." },
    { id: "lane", label: "Save the lane", goal: "Stop the fire spreading beyond Pudding Lane.", default: true },
    { id: "city", label: "Save the City", goal: "Keep most of the City of London standing." },
    { id: "cheese", label: "Save Pepys's parmesan", goal: "Make sure Samuel Pepys's parmesan cheese survives, whatever it takes.", requiresTone: "chaotic" },
  ],
  allowedTones: ["realism", "balanced", "chaotic"],

  anachronism: {
    label: "Phone · 12%",
    text: "The player also has a smartphone at 12% battery with no signal and one article saved offline: the encyclopedia entry on the Great Fire of London. Battery drops with use. People react to it as people of 1666 realistically would.",
  },

  hints: [
    "You know the future. Why would anyone believe you?",
    "What does everyone on this street need right now that you could offer?",
    "What is the smallest change that would matter most?",
  ],


  // Heroic and Mythic are drafts: not yet playtested, so content/library.ts still lists JR6 as Casual only.
  heroic: {
    goal: "Keep the fire away from the river front: Thames Street's warehouses still stand at dawn on Monday.",
    pieces: ["rook", "bishop"],
    fixedFacts: [
      "A strong wind blows from the east all of Sunday.",
      "After a dry summer, the lanes are timber houses, and the river front holds stores of oil, tallow and pitch.",
      "The Lord Mayor holds back from pulling down houses without their owners' consent.",
    ],
    opposition: [
      "Householders refuse to see their houses pulled down unless someone pays.",
      "People save their own goods first, and carts block the narrow lanes.",
      "Boatmen charge what the night will bear.",
    ],
  },
  mythic: {
    momentId: "mayor",
    goal: "Change how London meets fire, not only on this night.",
    until: "1716",
    fixedFacts: [
      "A strong wind blows from the east all of Sunday.",
      "The Lord Mayor holds back from pulling down houses without their owners' consent.",
    ],
  },

  toVerify: [
    "Heroic and Mythic fixed facts: east wind through Sunday; the Lord Mayor's reluctance without owners' consent",
    "London Gazette No. 85 excerpt: exact wording and spelling",
    "Pepys 2 Sept quote of the Lord Mayor: exact wording",
    "Farriner's bakery as the origin, around 1 AM on 2 Sept",
    "Waterwheels under London Bridge lost early on 2 Sept",
    "Booksellers storing stock in St Paul's crypt (St Faith's)",
    "~13,200 houses and 87 parish churches",
    "Pepys burying wine and parmesan on 4 Sept",
  ],
};
