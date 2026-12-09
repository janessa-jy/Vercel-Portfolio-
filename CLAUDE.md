# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Why the build stack is non-standard

**Windows Defender Application Control (WDAC) on this machine blocks `.node` native addons.** Rollup's native binary (`rollup.win32-x64-msvc.node`) is blocked, which makes Vite and Vitest fail at startup with `ERR_DLOPEN_FAILED`. The build stack was chosen specifically to avoid rollup:

- **Build**: `build.mjs` (esbuild API) + Tailwind CLI — do NOT replace with Vite
- **Unit tests**: Jest + babel-jest — do NOT replace with Vitest
- `vite.config.ts` exists only as a tsconfig reference anchor and is not used to build or serve

## Commands

```bash
npm run build        # Tailwind CSS → dist/assets/index.css, esbuild → dist/assets/main.js
npm run preview      # Serve dist/ on http://localhost:4173 (SPA fallback included)
npm test             # Jest unit tests (22 tests in src/__tests__/)
npm run test:e2e     # Playwright E2E — auto-starts preview.mjs, runs Desktop + Mobile
npm run test:e2e:ui  # Playwright with interactive UI
```

**E2E tests require a fresh build first:**
```bash
npm run build && npm run test:e2e
```

**Run a single unit test file:**
```bash
npx jest src/__tests__/Portfolio.test.tsx
```

**Run a single Playwright test by name:**
```bash
npx playwright test --grep "hero display image"
```

## Architecture

### Source (`src/`)
`main.tsx` renders `App.tsx` into `#root`. `App.tsx` composes six section components in order: `Navbar → Hero → Experience → Education → Skills → Contact`. Each component is self-contained in `src/components/`.

`src/index.css` contains only Tailwind directives (`@tailwind base/components/utilities`). The build script processes it separately via Tailwind CLI — components do **not** import CSS files.

### Build pipeline (`build.mjs`)
Sequential steps, each logged:
1. Tailwind CLI: `src/index.css → dist/assets/index.css`
2. esbuild: `src/main.tsx → dist/assets/main.js` (CSS loader set to `empty` — handled by step 1)
3. `public/` copied to `dist/`
4. `dist/index.html` written with hardcoded asset references

A `dist_backup/` copy is made on each build before overwriting `dist/`.

### Preview server (`preview.mjs`)
Pure-Node HTTP server on port 4173 with SPA fallback (any missing path → `dist/index.html`) and the security headers from `vercel.json`. Playwright's `webServer` starts this automatically.

### Tests
- **Unit** (`src/__tests__/Portfolio.test.tsx`): Jest + jsdom + RTL. Clipboard is mocked at module scope with `jest.fn()`. CSS/image imports are stubbed via `jest.config.cjs` → `moduleNameMapper`. Config is `.cjs` (not `.js`) because there is no `"type":"module"` in `package.json`.
- **E2E** (`tests/portfolio.spec.ts`): Playwright runs Desktop (1440×900) and Mobile (390×844). Screenshots saved to `screenshots/` on each run. The Playwright config uses `workers: 1` to avoid port conflicts with the single preview server.

### Design system (Tailwind tokens)
Cosmic dark theme derived from `style.png` (space nebula):

| Token | Value | Use |
|---|---|---|
| `space.bg` | `#050510` | Page background |
| `space.surface` | `#0D0B2A` | Section backgrounds |
| `space.elevated` | `#1A1535` | Card fills |
| `accent.blue` | `#00B4F0` | Primary accent, links |
| `accent.purple` | `#7C3AED` | Secondary accent |
| `accent.magenta` | `#EC4899` | CTAs, education tags |
| `text.secondary` | `#8B9CC8` | Body copy |

Fonts: `font-display` → Space Grotesk, `font-sans` → Inter (both loaded from Google Fonts in `index.html`).

### Images
`public/images/display.png` — hero portrait (placeholder; replace with actual photo).
`public/images/secondary.png` — experience section portrait (currently a copy of `display.png`; replace independently).
Both are served statically from `dist/images/` after build.

## Vercel deployment

`vercel.json` sets security headers and an SPA rewrite rule. Build command for Vercel: `node build.mjs`. Output directory: `dist`.
