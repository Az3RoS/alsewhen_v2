# alsewhen

"Every world that almost was." A history game played with the player's own AI companion. Static Next.js site (`output: "export"`) for GitHub Pages.
Decision record: `docs/ADR-001-world-seeds.md`. Product rules: `docs/product-spec.md`.

## Skills (vendored in `.claude/skills/`, see `SOURCES.md` there)

- **UI, layout, copy or styling work: use `design-taste-frontend`.** Build on its kit in `public/assets/`.
  The page is software, hero `centred`. The look comes from the client's brand, not a deal: paper `#f0ebe1`,
  ink `#2b2722`, one red `#b8141c` (tokens from `start.mjs brand`), Literata for display and text, JetBrains Mono
  for codes and times, IM Fell English only inside period clippings. Radius `sharp`, buttons `solid`, ink footer.
  Brand pieces: the wordmark (upright "alse", italic "when", red diamond full stop, and the logo's red underline:
  dots, then a solid line), the compass lattice as a banner behind the hero heading, the fork line (history dotted,
  your fork solid red), and `.u-fork` for one italic, underlined word in a heading. No rotated elements: diamonds are drawn with clip-path.
  Run its checks on the built page before finishing:
  `npm run build`, then
  `node .claude/skills/design-taste-frontend/scripts/gate.mjs out/index.html --root out`
  (arm it first with `gate.mjs --start out/index.html --root out --kind software --category "history game played in your own AI" --primary "Open Portal"`).
  It needs Node 22+ and Chromium (`CHROME_PATH=/opt/pw-browsers/chromium-*/chrome-linux/chrome` here).
- **Code changes: use `ponytail`.** Smallest complete change; no abstraction nobody asked for.

## Content rules

- Facts, quotations and archive excerpts are unverified until `toVerify` in the episode file is empty and
  every dispatch has `verified: true`. Never publish an episode while either is open.
- Neutral and global: describe what people did; no modern verdicts, no politics. No invented players,
  quotes or results presented as real.
- The AI in a seed is the player's companion: it may suggest, argue and brainstorm freely, but the player decides what they do.
  The world it runs plays fair (actions play through to results; good ideas still cost something) and never bends the
  record without saying so. The card records whose idea it was ("Idea from"); the AI's help never raises a score.
- Results come back only when the player sends them. A person reviews each one: the best go on the board, and the best
  outcomes become divergent worlds in the library (`content/divergent.json`), played on from that outcome.
- Worlds are named "Alse World <code>": three characters with at least one digit, fixed once a world is published.
- The leaderboard (`content/leaderboard.ts`) holds only real cards a player sent in and agreed to show.
- "My worlds" lives in the player's browser (`lib/almanac.ts`); nothing about a player leaves their device.
- The worlds board and the play window keep one height in every state (empty or full, board or own move,
  before or after Start): new content replaces old in place, so a section never outgrows its screen.
- The home page is the hub (`components/Hub.tsx`): what is open today, this week and this month, the library, your ledger.
  Daily Casual, Saturday Heroic, last-Saturday Mythic. Worlds repeat by rule and are dealt by `lib/schedule.ts` into
  `content/schedule.json` (`npm run schedule`; never bend a rule to fit a small library). Every world in `content/library.ts`
  has an era, region and kind; nothing after 1975; before print, the player is a role, never a named real person.
- Each forkable moment offers four opening moves (`moves` in the episode file), one per piece: queen goes to
  power, rook goes straight at the problem, bishop works through people, knight jumps somewhere unexpected.
  Moves are actions, never outcomes; "Play your own move" stays available.

## Commands

`npm run dev` (also shows draft worlds, which the build leaves out), `npm run build` (static site in `out/`), `npm run typecheck`, `npm test` (Fork Card parser, schedule rules), `npm run schedule`.
