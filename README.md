# alsewhen

*Every world that almost was.* A history game you play with your own AI companion. Real moments from around the world; your idea changes them; your AI referees.

* Decision record: [`docs/ADR-001-world-seeds.md`](docs/ADR-001-world-seeds.md)
* Product spec: [`docs/product-spec.md`](docs/product-spec.md)
* Working rules for Claude sessions: [`CLAUDE.md`](CLAUDE.md)

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static site in ./out
npm run typecheck
npm test
```

## Add an episode

1. Copy `content/episodes/great-fire-of-london-1666.ts` and fill it in.
2. Register it in `content/index.ts`.
3. Keep `status: "draft"` until `toVerify` is empty and every dispatch is `verified: true`.
4. Build, then pass the kit gate (see `CLAUDE.md`).

## Deploy

Push to `main`. `.github/workflows/deploy.yml` builds and publishes to GitHub Pages (Settings, Pages, Source: GitHub Actions). Set `NEXT_PUBLIC_SITE_URL` once there is a domain.
