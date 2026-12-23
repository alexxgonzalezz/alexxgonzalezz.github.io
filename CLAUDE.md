# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal portfolio of Alejandro González Carrasco (data engineer). Single page, bilingual (ES default / EN), dark theme default with a light option. React 19 + Vite 8, plain JavaScript, CSS Modules, no UI or i18n libraries. The only runtime dependency besides React is `simple-icons` (tech logos).

## Commands

- `npm run dev` — Vite dev server with HMR
- `npm run build` — production build into `dist/`
- `npm run preview` — serve the built `dist/` locally
- `npm run lint` — lint with **oxlint** (not ESLint); config in `.oxlintrc.json`

There is no test runner. Verify changes with `npm run lint` and `npm run build`.

## Architecture

- **Content is data, UI is components.** Everything a visitor reads lives in `src/data/`:
  - `site.js`: name, email, links, CV path per language.
  - `stack.js`: technologies, their category and docs URL.
  - `experience.js`: jobs shown in the Experience accordion.
  - `projects.js`: projects (including chart data) plus the "upcoming" notice.
  - `navigation.js`: section ids for the nav.
  - `i18n/{es,en}.js`: interface strings.

  Components never hard-code visible text.
- **i18n:**
  - Translatable content fields are `{ es, en }` objects.
  - `useLanguage()` returns `{ lang, setLang, t, pick }`. `t` is the active interface dictionary (`t.nav.stack`). `pick(field)` resolves a `{ es, en }` field and passes plain strings through.
  - Language is persisted in `localStorage('lang')` and mirrored to `<html lang>`.
- **Theme:**
  - An inline script in `index.html` sets `data-theme` on `<html>` from `localStorage('theme')` (default `dark`) before first paint.
  - `ThemeProvider` reads that attribute and persists changes. `toggleTheme({ x, y })` reveals the new theme in a circle from that point (View Transitions API, instant where unsupported).
  - All colours are CSS variables in `src/styles/tokens.css` (`:root` = dark, `[data-theme='light']` overrides). Use tokens, never raw colours.
- **Contexts are split** into `XContext.js` (createContext), `XProvider.jsx` and `hooks/useX.js` because of the `react/only-export-components` lint rule.
- **Sections** wrap their content in `ui/Section`, which owns the anchor id, the `h2` and the vertical spacing between sections. Don't add section padding elsewhere.
- **Stack strip** (`components/sections/Stack/TechMarquee`): two endless CSS marquees running in opposite directions, each with half of the `tools` in `stack.js`, each card linking to its official docs. It pauses on hover, and turns into a static wrapped grid on keyboard focus or `prefers-reduced-motion`. It is rendered full width through the `bleed` prop of `ui/Section`.
- **Projects:**
  - The project with `featured: true` renders as a horizontal card (`FeaturedProject`) with an LDL chart, and opens its case study in a native `<dialog>` (`CaseStudy`).
  - **Planned, not built yet** (build it when the user adds a project): non-featured projects as vertical cards in a grid below the featured one, and a filter by project category. Today only the featured project renders.
- **Icons:**
  - UI icons are hand-written SVGs in `ui/Icon`.
  - Tech logos (in brand colour) go through `ui/TechIcon/icons.js`, a curated map of named `simple-icons` imports (keep them named so tree-shaking works). Brands missing from simple-icons (SQL, Power BI, LinkedIn) use custom glyphs.

- **Background:** a fixed grid drawn by `body::before` in `base.css`, in both themes. `ui/GridGlow` brightens it around the mouse (desktop only); both layers share `--grid-size`.

## Design rules

- The amber `--accent` marks **state only**: active nav item, focus ring and copy confirmation. Don't use it as decoration. Chart series use the `--series-*` tokens in fixed order.
- Typography is Archivo (Google Fonts), whose width axis encodes hierarchy. The one exception is `--font-mono` (IBM Plex Mono), only for technology categories and tags:
  - `--wdth-wide` for identity and headings.
  - Normal width for reading.
  - `--wdth-narrow` for data.
- Text is sentence case: no all-caps labels or eyebrows. Content is left-aligned.
- Use numbered markers only for real sequences (the TFG pipeline).
- Motion: the only non-triggered animations are the technology strips and the blinking dot under Projects, plus the snow and lights of the holiday mode, on by default, which the visitor can turn off. The Hero also types the name once on load (`TypedName`), and the LDL chart in the project card draws itself the first time it is seen (`animate` prop of `LdlChart`). Everything else responds to user actions. `prefers-reduced-motion` is respected globally in `base.css`.

## Lint rules worth knowing

`.oxlintrc.json` enables the `react` and `oxc` plugins:
- `react/rules-of-hooks` is an error.
- `react/only-export-components` is a warning.
- The react plugin also flags impure calls during render, such as `new Date()`. Hoist them to module scope.

## Preferences

- Communicate with me in Spanish.
- All user-facing text must support Spanish (default) and English via src/data/.
