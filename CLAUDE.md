# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project state

Freshly scaffolded from the official `create-vite` React template (JavaScript, not TypeScript). `src/App.jsx`, `src/App.css` and `src/index.css` still contain the template's demo page, which is expected to be replaced by the actual website content.

## Commands

- `npm run dev` — start the Vite dev server with HMR
- `npm run build` — production build into `dist/`
- `npm run preview` — serve the built `dist/` locally
- `npm run lint` — lint with **oxlint** (not ESLint); config in `.oxlintrc.json`

There is no test runner configured yet.

## Stack and structure

- React 19 + Vite 8, using `@vitejs/plugin-react` (Oxc-based). React Compiler is not enabled.
- ES modules (`"type": "module"`); components are `.jsx`.
- Entry chain: `index.html` → `src/main.jsx` (mounts `<App />` in `StrictMode` into `#root`, imports global `index.css`) → `src/App.jsx`.
- Asset handling follows Vite conventions:
  - `src/assets/` — imported from JS, so they get hashed and bundled.
  - `public/` — served as-is from the site root and referenced by absolute path (e.g. `/icons.svg#documentation-icon` is an SVG sprite used via `<use href>`).

## Lint rules worth knowing

`.oxlintrc.json` enables the `react` and `oxc` plugins with `react/rules-of-hooks` as an error and `react/only-export-components` as a warning (keeps Fast Refresh working: a component file should export only components, constant exports allowed).

## Preferences

- Communicate with me in Spanish.
- All user-facing text in the portfolio website must be in Spanish (unless requested otherwise).