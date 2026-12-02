# World Seeds

History you can fork. Real moments from around the world; your idea changes them; your own AI plays it out.

* Decision record: [`docs/ADR-001-world-seeds.md`](docs/ADR-001-world-seeds.md)
* Product spec: [`docs/product-spec.md`](docs/product-spec.md)

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static site in ./out
npm run preview      # serve ./out
```

## Add an episode

1. Copy `content/episodes/great-fire-of-london-1666.ts` to a new file and fill it in.
2. Register it in `content/index.ts`.
3. Keep `status: "draft"` until `toVerify` is empty and every dispatch is `verified: true`.

## Deploy

Push to `main`. `.github/workflows/deploy.yml` builds and publishes to GitHub Pages (enable Pages → "GitHub Actions" in the repo settings). Set `NEXT_PUBLIC_SITE_URL` once you have a domain.
