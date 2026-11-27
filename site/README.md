# Showcase Website

A static React + TypeScript site (Vite) with featured designs, a results explorer, and a filterable lab archive. It needs no server, login, or API key.

## Single source of truth

The site has **no copies** of the PDFs or figures. `scripts/sync-assets.mjs` copies them from `../designs` and `../labs` into `public/` before every `dev` and `build` (the copies are git-ignored).

## Develop

Requires Node.js 22.13+ and pnpm 11.19.

```sh
pnpm install
pnpm dev          # sync assets + start the dev server
pnpm build        # sync assets, type-check, build to dist/
pnpm preview      # serve the production build
```

## Structure

```text
site/
  index.html              main page entry
  labs/index.html         lab archive entry
  scripts/sync-assets.mjs copies PDFs and figures from the repo root
  src/
    data.ts               all content: designs, metrics, result views, labs
    paths.ts              base-path-aware URL helpers
    App.tsx               projects page and lab page
    components/           Layout, ProjectCard, ResultsExplorer, LabArchive
    styles.css            responsive styles
```

To add a design or lab, edit `src/data.ts` and drop the files into `designs/` or `labs/`.

## Deploy to GitHub Pages

1. Push to `main` and set **Settings -> Pages -> Source** to **GitHub Actions**.
2. [`deploy-site.yml`](../.github/workflows/deploy-site.yml) builds the site with `BASE_PATH=/<repository-name>/`, so the site works under whatever name the repository has. For a user/organization root site, set `BASE_PATH` to `/`.
