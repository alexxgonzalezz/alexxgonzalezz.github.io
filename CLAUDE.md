# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal portfolio of Alejandro González Carrasco (data engineer). Single page, bilingual (ES default / EN), dark theme default with a light option. React 19 + Vite 8, plain JavaScript, CSS Modules, no UI or i18n libraries. The only runtime dependency besides React is `simple-icons` (monochrome tech logos).

## Commands

- `npm run dev` — Vite dev server with HMR
- `npm run build` — production build into `dist/`
- `npm run preview` — serve the built `dist/` locally
- `npm run lint` — lint with **oxlint** (not ESLint); config in `.oxlintrc.json`

There is no test runner. Verify changes with `npm run lint` and `npm run build`.

## Architecture

- **Content is data, UI is components.** Everything a visitor reads lives in `src/data/`:
  - `site.js`: name, email, links, CV path.
  - `stack.js`: diagram layers, tools and edges.
  - `projects.js`: projects plus the "upcoming" row.
  - `about.js`: About text and work process.
  - `navigation.js`: section ids for the nav.
  - `i18n/{es,en}.js`: interface strings.

  Components never hard-code visible text.
- **i18n:**
  - Translatable content fields are `{ es, en }` objects.
  - `useLanguage()` returns `{ lang, setLang, t, pick }`. `t` is the active interface dictionary (`t.nav.stack`). `pick(field)` resolves a `{ es, en }` field and passes plain strings through.
  - Language is persisted in `localStorage('lang')` and mirrored to `<html lang>`.
- **Theme:**
  - An inline script in `index.html` sets `data-theme` on `<html>` from `localStorage('theme')` (default `dark`) before first paint.
  - `ThemeProvider` reads that attribute and persists changes.
  - All colours are CSS variables in `src/styles/tokens.css` (`:root` = dark, `[data-theme='light']` overrides). Use tokens, never raw colours.
- **Contexts are split** into `XContext.js` (createContext), `XProvider.jsx` and `hooks/useX.js` because of the `react/only-export-components` lint rule.
- **Sections** wrap their content in `ui/Section`, which owns the anchor id, the `h2` and the vertical spacing between sections. Don't add section padding elsewhere.
- **Stack diagram** (`components/sections/Stack/`):
  - It is a CSS Grid. Each layer is placed via `[data-layer='…']` rules in `StackDiagram.module.css`, so a new layer in `stack.js` also needs a grid position there, for both desktop and mobile.
  - Connectors are absolutely positioned segments inside grid cells, defined in `StackDiagram.jsx`. A segment highlights when any of its `edges` (`'from>to'`) touches the selected layer.
  - On mobile the detail panel moves under the selected layer through `[data-selected]` rules.
- **Projects:**
  - The first project with `featured: true` renders as a case study (`FeaturedProject`); the rest render as rows (`ProjectList`).
  - Optional fields (`pipeline`, `validation`, `outcome`, `year`, `links.demo`) render only when present.
- **Icons:**
  - UI icons are hand-written SVGs in `ui/Icon`.
  - Tech logos go through `ui/TechIcon/icons.js`, a curated map of named `simple-icons` imports (keep them named so tree-shaking works). Brands missing from simple-icons (SQL, Power BI, LinkedIn) use custom glyphs.

## Design rules

- The amber `--accent` marks **state only**: active nav item, selected node, "learning" status, focus ring and copy confirmation. Don't use it as decoration.
- Typography is a single family, Archivo (Google Fonts), and its width axis encodes hierarchy:
  - `--wdth-wide` for identity and headings.
  - Normal width for reading.
  - `--wdth-narrow` for tools and data.
- Text is sentence case: no all-caps labels or eyebrows. Content is left-aligned.
- Use numbered markers only for real sequences (TFG pipeline, work process).
- Motion: the only non-triggered animation is the one-time connector draw-in. Everything else responds to user actions. `prefers-reduced-motion` is respected globally in `base.css`.

## Lint rules worth knowing

`.oxlintrc.json` enables the `react` and `oxc` plugins:
- `react/rules-of-hooks` is an error.
- `react/only-export-components` is a warning.
- The react plugin also flags impure calls during render, such as `new Date()`. Hoist them to module scope.

## Preferences

- Communicate with me in Spanish.
- All user-facing text must support Spanish (default) and English via src/data/.
