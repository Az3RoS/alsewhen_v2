# World Seeds

A history game played in the player's own AI. Static Next.js site (`output: "export"`) for GitHub Pages.
Decision record: `docs/ADR-001-world-seeds.md`. Product rules: `docs/product-spec.md`.

## Skills (vendored in `.claude/skills/`, see `SOURCES.md` there)

- **UI, layout, copy or styling work: use `design-taste-frontend`.** Build on its kit in `public/assets/`.
  The page is software, hero `centred`, palette `blue-black-cornflower`, type `gabarito`, buttons `tonal`,
  lit ground `sage`. Do not re-deal them; the deal is recorded in `.taste-skill/*.json`.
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

## Commands

`npm run dev`, `npm run build` (static site in `out/`), `npm run typecheck`.
