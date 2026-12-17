# PEROVOWL — website

Official landing page of PEROVOWL, built with [Astro](https://astro.build) and deployed to GitHub Pages.

**Live:** https://rxwhizz.github.io/perovowl-site/

The scientific code lives in [RxWhizz/PEROVOWL](https://github.com/RxWhizz/PEROVOWL). This repository contains only public-facing website content.

## Develop

Requires Node.js ≥ 22.

```bash
npm ci
npm run dev       # http://localhost:4321/perovowl-site/
npm run build     # type-check + static build into dist/
npm run preview   # serve dist/
```

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages
(Settings → Pages → Source: **GitHub Actions**). It can also be triggered manually from the Actions tab.

If the repository is renamed, or a custom domain is added, update `site` and `base` in `astro.config.mjs` and the
sitemap URL in `public/robots.txt`.

## Where to edit

| What | File |
|---|---|
| Landing page (short, commercial) | `src/pages/index.astro` |
| Technical overview (science, architecture) | `src/pages/technical.astro` |
| Architecture stages, agents, statuses | `src/data/architecture.ts` |
| SEO / Open Graph defaults | `src/layouts/Base.astro` |
| Colours, typography, shared styles | `src/styles/global.css` |
| Logo | `src/components/Logo.astro`, `public/favicon.svg` |
| Hero lattice / lab loop visuals | `src/components/HeroLattice.astro`, `src/components/LabLoop.astro` |
| OG image and touch icon | `node scripts/make-images.mjs` |

### Content rules

- Stage indicators must reflect the repository: `found` = exists in code, `dev` = active development,
  `plan` = roadmap. Labels shown: Available prototype / In development / Roadmap. Move a capability only when it lands in the public repository.
- No invented metrics, customers, partners or funding. Exploratory results are labelled as such.
