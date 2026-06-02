# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal portfolio site (deployed at https://levgogol.github.io) showcasing playable ads and dev tools for the playable-ads domain. Vue 3 + TypeScript + Vite single-page app. No backend, no router — one page rendered by `src/App.vue`.

## Commands

```bash
npm run dev            # Vite dev server
npm run build          # type-check (vue-tsc) + vite build, runs in parallel
npm run type-check     # vue-tsc --build only
npm run lint           # eslint . --fix --cache
npm run format         # prettier --write src/
npm test               # vitest in watch mode
npm run test:run       # vitest single run (use this for CI / one-off verification)
npm run test:coverage  # single run + v8 coverage (80% threshold on branches/functions/lines/statements)
```

Run a single test file: `npx vitest run src/components/__tests__/ItemCard.test.ts`

## Deployment

Two paths. The canonical one is the GitHub Actions workflow (`.github/workflows/deploy.yml`): pushing to `master` builds and publishes to GitHub Pages automatically. There is also a manual `npm run deploy` (builds, commits `dist`, pushes via `git subtree` to `gh-pages`) — prefer the automatic push-to-`master` path; the manual script is a fallback.

## Architecture

The page is data-driven. Content lives in two JSON files, not in component markup:

- `src/data/tools.json` → rendered by `ToolsList.vue`
- `src/data/playables.json` → rendered by `PlayableAdsList.vue`

Both lists feed the same presentational `ItemCard.vue`. **To add a tool or playable, edit the JSON — do not touch components.** Note the prop-name mismatch the lists bridge: JSON uses `technologies` (tools) / `tech` (playables), but `ItemCard` receives both as `tags`.

Component tree: `App.vue` → `Avatar`, `SocialLinks`, `GreetingSection`, `ProjectInfo`. `ProjectInfo.vue` owns the Tools / Playable Ads tab switch (local `ref`, no store) and mounts `ToolsList` + `PlayableAdsList`.

`ItemCard` renders its `description` with `v-html`, so JSON descriptions may contain inline HTML (e.g. `<a>` links) — this is intentional and several entries rely on it. It renders as an `<a>` (new tab, `rel="noopener"`) when `link` is set, otherwise a plain `<div>`.

The actual playable-ad creatives are static HTML/Unity builds under `public/playables/` and `public/games/`; preview thumbnails are in `public/previewImages/`. JSON `link`/`image` values are absolute paths into `public/` (served at site root) or external URLs.

`@` is aliased to `src/` (see `vite.config.ts`).

## Conventions (enforced by ESLint — see `eslint.config.ts`)

- TypeScript interfaces **must** be `PascalCase` prefixed with `I` (e.g. `IProps`, `ITool`).
- `explicit-function-return-type` is on — annotate return types, including `: void`.
- `consistent-type-imports` — use `import type` for type-only imports.
- `eqeqeq`, `curly` (all blocks braced), `no-var`, `prefer-const`, `no-floating-promises` are errors. `no-console` is a warning.
- Prettier runs as an ESLint rule (`prettier/prettier: error`); config in `.prettierrc`.
- All Vue components use `<script setup lang="ts">`.

Note: `vue-i18n` is a listed dependency but is not currently wired into any component.
