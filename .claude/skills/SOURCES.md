# Vendored skills

Copied unmodified from upstream, then trimmed where noted. Reviewed before install: no network
exfiltration, no instruction overrides. Re-review before updating.

| Skill folder | Upstream | Commit | Licence |
| :--- | :--- | :--- | :--- |
| `design-taste-frontend/` (tasteskill 2.5.1) | https://github.com/Leonxlnx/taste-skill (`skills/taste-skill`) | `952435f63acece7d2fcb4b4d3c1786c1c43603e0` | MIT |
| `ponytail*/` (6 skills, v5.3.3) | https://github.com/DietrichGebert/ponytail (`skills/`) | `ebd8654c2c627f721eb8f9c0d1bd4090a29f9e10` | MIT |

## Trimmed

`design-taste-frontend`: image, video and 3D files over 20 KB under `assets/photos`, `assets/objects`,
`assets/scenes`, `assets/layout`, `assets/moments` and `assets/icons`, and the icon demo gallery. This site does not
use photo, 3D-object or scene libraries. To restore everything, copy `skills/taste-skill` from upstream at the commit above.

## Not installed

Ponytail's plugin hooks (`hooks/`) are not vendored. They run Node scripts on every prompt and write a local CSV;
the skills work without them. To install the full plugin for your account, run in Claude Code:
`/plugin marketplace add DietrichGebert/ponytail` then `/plugin install ponytail@ponytail`.
Same for taste-skill: `/plugin marketplace add Leonxlnx/taste-skill`, then `/plugin install taste-skill@taste-skill`.

## Notes

* taste-skill needs Node 22+ and Chrome/Chromium for its checker. It also fetches icons and stand-in photographs from
  public CDNs and Wikimedia, which a locked-down environment may block.
* Its `Stop` hook runs `scripts/gate.mjs` (a real-browser checker) when a `.taste-skill/` build folder exists.
