# alsewhen

"Every world that almost was." A history game played with the player's own AI companion. Static Next.js site (`output: "export"`) for GitHub Pages.
Decision record: `docs/ADR-001-world-seeds.md`. Product rules: `docs/product-spec.md`.

## Skills (vendored in `.claude/skills/`, see `SOURCES.md` there)

- **UI, layout, copy or styling work: use `design-taste-frontend`.** Build on its kit in `public/assets/`.
  The page is software, hero `centred`. The look comes from the client's brand, not a deal: paper `#f0ebe1`,
  ink `#2b2722`, one red `#b8141c` (tokens from `start.mjs brand`), Literata for display and text, JetBrains Mono
  for codes and times, IM Fell English only inside period clippings. Radius `sharp`, buttons `solid`, ink footer.
  Brand pieces: the wordmark (upright "alse", italic "when", red diamond full stop), the compass lattice, and the
  fork line (history dotted, your fork solid red). No rotated elements: diamonds are drawn with clip-path.
  Run its checks on the built page before finishing:
  `npm run build`, then
  `node .claude/skills/design-taste-frontend/scripts/gate.mjs out/index.html --root out`
  (arm it first with `gate.mjs --start out/index.html --root out --kind software --category "history game played in your own AI" --primary "Start this world"`).
  It needs Node 22+ and Chromium (`CHROME_PATH=/opt/pw-browsers/chromium-*/chrome-linux/chrome` here).
- **Code changes: use `ponytail`.** Smallest complete change; no abstraction nobody asked for.

## Content rules

- Facts, quotations and archive excerpts are unverified until `toVerify` in the episode file is empty and
  every dispatch has `verified: true`. Never publish an episode while either is open.
- Neutral and global: describe what people did; no modern verdicts, no politics. No invented players,
  quotes or results presented as real.
- The AI in a seed is a referee. It must never suggest a solution or a list of options.
- Worlds are named "Alse World <code>", a three-character code fixed once a world is published.
- The leaderboard (`content/leaderboard.ts`) holds only real cards a player sent in and agreed to show.
- "My worlds" lives in the player's browser (`lib/almanac.ts`); nothing about a player leaves their device.
- The worlds board keeps one height empty or full (fixed slots), so its section never outgrows its screen.

## Commands

`npm run dev`, `npm run build` (static site in `out/`), `npm run typecheck`, `npm test` (Fork Card parser, streak).
