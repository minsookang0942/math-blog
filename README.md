# Minsoo's Math Blog

Minimal GitBook-style static blog for undergraduate/graduate mathematics lecture notes and long-form AI notes (`Astro` + `MDX` + `KaTeX`).

## Local Development

```bash
npm install
npm run dev      # Local dev server (http://localhost:4321)
npm run build    # Static build into dist/
npm run preview  # Preview production build
```

## Content Structure

- **Pure Mathematics (`src/content/math/<branch>/<course>/*.mdx`)**
  - `algebra`: `linear-algebra`, `abstract-algebra`, `lie-algebra`, `number-theory`
  - `analysis`: `analysis`, `complex-analysis`, `real-analysis`
  - `probs-stats`: `probability-theory`, `mathematical-statistics`
  - `topology-geometry`: `topology`, `differential-geometry`
  - Add new courses in `src/config/curriculum.ts`.
- **AI Notes (`src/content/ai/*.mdx`)**
  - Long-form thematic notes on RL, Diffusion Models, etc.

## Built-in MDX Components (No Imports Needed)

- **Formal math blocks** (auto-numbered, linkable via `id`):
  `<Definition>`, `<Theorem>`, `<Lemma>`, `<Proposition>`, `<Corollary>`, `<Example>`
- **Proof**:
  `<Proof>` (`collapsible={true}` optional)
- **Personal notes box** (always titled `Notes`, use `-` bullet points inside):
  `<Notes>` (also aliased as `<Note>`)
- **Clickable inline reference preview**:
  `<Ref id="lem-fatou" />` or `<Ref id="lem-fatou" short={true} />`

## Deploy to GitHub Pages

1. Create a new **Public** repository on GitHub (e.g., `math-blog` or `<username>.github.io`).
2. Push this project to the `main` branch.
3. On GitHub: **Settings → Pages → Build and deployment → Source** → select **GitHub Actions**.
4. The workflow `.github/workflows/deploy.yml` automatically detects `SITE_URL` and `BASE_PATH` and deploys your site on every push to `main`.
