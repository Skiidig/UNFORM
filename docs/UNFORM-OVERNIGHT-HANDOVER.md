# UNFORM — Overnight Hardening, Verification & Readiness Handover

- Date: 2026-12-23 (UTC+08:00)
- Branch: `polish/unform-overnight` (created from `main` @ `32ae5d9`)
- Base `main`: `32ae5d9` — untouched, not committed to, not pushed
- Deployed: no (no push, no Vercel deploy, no merge, no tag)
- Scope: Signal / Form v1.0.0 release hardening per the overnight mega prompt

## 1. Environment discovery

| Item | Value |
| --- | --- |
| Workspace | `D:\GitHub\02-Creative\UNFORM` (clean at start) |
| OS / shell | Windows 11; Git Bash (MSYS) |
| Node.js / npm | 26.13.1 / 11.20.0 |
| Stack | React 19.3.1, Vite 8.4.0, TypeScript 5.9.3, ESLint 10.16.0, GSAP 3.15.1, Lenis 1.3.29 |
| Baseline install | `npm ci` → 162 packages, exit 0; `git diff package-lock.json` empty |
| Headless browser | Local Microsoft Edge `Edg/159.0.4402.72` at `C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe` (already installed; no download) |

## 2. Loaded skills (exact paths)

- `C:\Users\Skidig\.agents\skills\tdd\SKILL.md`
- `C:\Users\Skidig\.agents\skills\systematic-debugging\SKILL.md`

Adaptation to repo rules: no test runner exists and adding Vitest/Playwright/axe packages is forbidden, so TDD was practiced
through the zero-dependency Node gate `scripts/verify-release.mjs` (write failing assertions first → run Red → fix → run Green).
`systematic-debugging` was applied to the three issues found during the run (see §5). `supabase` and
`supabase-postgres-best-practices` were not loaded.

## 3. Commit list (branch `polish/unform-overnight`)

| Commit | Subject |
| --- | --- |
| `ed52f4c` | chore(release): align package version to 1.0.0 |
| `560805d` | test(release): add zero-dependency verify:release gate (red baseline) |
| `7fe8252` | fix(release): harden no-JS fallback, touch icon, and mobile a11y |
| `60635f5` | chore(release): keep verifier source free of raw color tokens |
| final | docs(release): add overnight hardening handover (this document) |

`main` remains at `32ae5d9`; `git status` is clean after the final commit.

## 4. Validation results

### 4.1 Baseline (before edits)

| Command | Exit | Notes |
| --- | --- | --- |
| `npm run typecheck` | 0 | |
| `npm run lint` | 0 | |
| `npm run build` | 0 | 41 modules; no baseline defects to fix |

Baseline build: JS 389.30 kB (gzip 129.86 kB), CSS 13.43 kB (gzip 3.75 kB), HTML 2.06 kB.

### 4.2 Final (after all edits)

| Command | Exit | Notes |
| --- | --- | --- |
| `npm run typecheck` | 0 | |
| `npm run lint` | 0 | |
| `npm run build` | 0 | 41 modules transformed |
| `npm run verify:release` | 0 | `RESULT: PASS — 12 checks passed` |
| `git diff --check` | 0 | no whitespace errors |

Final Vite output: `dist/index.html` 3.18 kB (gzip 1.13 kB); CSS 13.45 kB (gzip 3.75 kB); JS 389.32 kB (gzip 129.88 kB).

Exact `verify:release` metrics (`zlib.gzipSync(level: 9)`):

| Asset | Raw bytes | gzip-9 bytes |
| --- | --- | --- |
| `dist/assets/index-CuoqUT1a.js` | 389,328 | 128,338 |
| `dist/assets/index-D07uPoYW.css` | 13,459 | 3,745 |

`dist/` file count: 21 (includes `apple-touch-icon.png` in addition to the previous 20).

## 5. Red → Green verification log

### 5.1 Red (at `560805d`, against baseline `dist/`)

`npm run verify:release` → exit 1, `RESULT: FAIL — 7 failed, 5 passed`:

| Check | Red result |
| --- | --- |
| No pure-black hex/rgb in active sources + built CSS | PASS (23 files) |
| Inline-styled `<noscript>` fallback in `dist/index.html` | FAIL — no `<noscript>` element |
| Canonical + OG + Twitter metadata | PASS |
| `apple-touch-icon` link → valid 180×180 `dist/apple-touch-icon.png` | FAIL — link missing |
| `og:image:alt` free of `"carbon black"` | FAIL — still said `carbon black` |
| `public/og-image.png` is 1200×630 | PASS |
| `public/robots.txt` + `public/sitemap.xml` | PASS |
| Internal `#anchor` links resolve | PASS (5 anchors: `#opening #manifesto #experiments #about #main`) |
| `Header.tsx` uses `(min-width: 701px)` | FAIL — still `(width > 700px)` |
| `Marquee.tsx` dynamic Pause/Resume label | FAIL — static `aria-label="Pause marquee"` |
| `navigation.css` `.brand` 44px target | FAIL — no `min-height` |
| Micro-labels ≥ 10px | FAIL — `foundation.css:148` and `sections.css:410` at 9px |

### 5.2 Green (at `7fe8252` / `60635f5`)

`npm run verify:release` → exit 0, `RESULT: PASS — 12 checks passed`.
The `sections.css` `.frame-label` rule was also raised from 9px to 10px (companion fix outside the brief's
`foundation.css` mention) because the gate forbids any 9px micro-label in the active `src/signal-form/`.

### 5.3 Issues encountered and fixed (no rollbacks, no blockers)

1. **Verifier anchor false positives** — the first Draft Red run flagged `#f0eee8` / `#ff5100` as unresolved
   anchors because the extractor matched any quoted `#…` string, including color literals in `artwork.ts`.
   Root cause: over-broad regex. Fix: collect only `href` values (`href="#…"` / `href: '#…'`).
2. **ESLint `no-undef` on `scripts/*.mjs`** — flat config had no Node globals for `scripts/`, so `console`,
   `Buffer`, and `process` failed. Fix: additive `scripts/**/*.mjs` block with `globals.node` in `eslint.config.js`
   (no rules weakened).
3. **Preview probe `127.0.0.1` vs `localhost`** — `vite preview --port 5188 --strictPort` bound `localhost`
   (IPv6 `::1`); the probe fetched `localhost:5188` instead. Fix: probe base URL changed to `http://localhost:5188`.
4. **Verifier comment contained raw forbidden tokens** — adversarial review found `#000` / `#000000` in a comment
   of `scripts/verify-release.mjs`. Fix: reworded the comment (commit `60635f5`); the scanner regex is unchanged.

`systematic-debugging` iterations used: 1 pass each (below the 3-strike limit). Cleanup verified: port 5188 and
CDP port 9333 had no listeners after the probes.

## 6. Change summary

| File | Change |
| --- | --- |
| `package.json` | version `0.1.0` → `1.0.0` (F-11); added `verify:release` script |
| `package-lock.json` | root `version` and `packages[""].version` → `1.0.0`; dependency entries untouched |
| `eslint.config.js` | node globals for `scripts/**/*.mjs` |
| `scripts/verify-release.mjs` | new zero-dependency release gate (fs/path/url/zlib only) |
| `scripts/generate-apple-touch-icon.mjs` | new pure-Node 180×180 PNG generator (rasterizes `favicon.svg` geometry, 4× supersampled) |
| `public/apple-touch-icon.png` | new 180×180 RGB PNG, 589 bytes, derived from `public/favicon.svg` |
| `index.html` | inline-styled `<noscript>` fallback (`#111111` / `#F0EEE8` / `#FF5100`); `apple-touch-icon` link; `og:image:alt` and `twitter:image:alt` now say `ink` instead of `carbon black` |
| `src/signal-form/Header.tsx` | `matchMedia('(width > 700px)')` → `matchMedia('(min-width: 701px)')` |
| `src/signal-form/Marquee.tsx` | `aria-label={paused ? 'Resume marquee' : 'Pause marquee'}` |
| `src/signal-form/navigation.css` | `.brand`: `display: inline-flex; align-items: center; min-height: 44px` |
| `src/signal-form/foundation.css` | mobile `.register, .bottomline` 9px → 10px |
| `src/signal-form/sections.css` | mobile `.frame-label` 9px → 10px (gate companion fix) |
| `docs/UNFORM-OVERNIGHT-HANDOVER.md` | this document |

No dependency was added, removed, or upgraded. No palette token, `artwork.ts`, `favicon.svg`, `theme-color`,
`AGENTS.md`, `useArtwork.ts`, `InMotion.tsx`, or `useEditorialMotion.ts` edit was made.

## 7. Preview probe results (real HTTP + local headless Edge CDP)

### 7.1 HTTP probe (`vite preview --port 5188 --strictPort`, killed after run)

| Path | Status | Content-Type | Bytes |
| --- | --- | --- | --- |
| `/` | 200 | `text/html` | 3,189 |
| `/apple-touch-icon.png` | 200 | `image/png` | 589 |
| `/og-image.png` | 200 | `image/png` | 244,614 |
| `/favicon.svg` | 200 | `image/svg+xml` | 232 |
| `/robots.txt` | 200 | `text/plain` | 105 |
| `/sitemap.xml` | 200 | `text/xml` | 179 |
| `/fonts/archivo-black-latin.woff2` | 200 | `font/woff2` | 18,604 |

Informational: `/does-not-exist` answered `200 text/html` (Vite preview SPA fallback).

### 7.2 CDP probe (headless Edge 159.0.4402.72, 7 checks passed)

| Check | Result |
| --- | --- |
| Horizontal overflow 375×844 | PASS — `scrollWidth=375`, `clientWidth=375` at top and bottom, body 375 |
| Horizontal overflow 1440×900 | PASS — 1440 / 1440 at top and bottom |
| Horizontal overflow 3440×1440 | PASS — 3440 / 3440 at top and bottom |
| 6 sections present at each viewport | PASS (all three viewports) |
| `<noscript>` with JS disabled at 375×844 | PASS — `<noscript>` present, wrapper box 375×844, `h1` 327×72, heading + fallback copy rendered, visible headline/copy in DOM |
| Keyboard tabbing at 375px (8 Tab presses) | PASS — Skip to content → brand → Menu → Explore UNFORM → ticker control → Back to top → footer brand → Motion; all visible, in-viewport, 2px solid focus outline; `.brand` 94×44, Menu 34×44, Motion 52×44 |
| Motion toggle usability (1440×900) | PASS — initial `motion=full`, `aria-pressed=true`, 44px tall; click → `motion=reduced`, `aria-pressed=false`, "Motion off", persisted `unform.motion-paused=true`; click again → `full`, "Motion on"; system `prefers-reduced-motion: reduce` → `data-motion="reduced"`, button disabled, label "Motion reduced by system preference", marquee control hidden, no overflow |
| Console / runtime errors | PASS — none recorded during the CDP session |

Probe scripts live outside the repo at `C:\Users\Skidig\AppData\Local\hermes\cache\scratch\probe-http.mjs` and
`probe-cdp.mjs`; they spawn `vite preview` and headless Edge, then kill both and remove the temp profile in `finally`.
These are lab results on one Windows machine, not field or real-device measurements.

## 8. Adversarial self-review evidence

- `git diff --name-only main...HEAD` touches only the 12 files listed in §6 plus this document.
- Forbidden paths untouched: `src/signal-form/artwork.ts`, `src/signal-form/useArtwork.ts`,
  `src/signal-form/InMotion.tsx`, `src/signal-form/useEditorialMotion.ts`, `public/favicon.svg`, `AGENTS.md`.
- Palette token diff: none (`--ink`, `--paper`, `--signal` unchanged in `foundation.css`).
- Dependency diff: `package-lock.json` only carries the two `version` field edits; `package.json` only version + script.
- Pure-black scan: `verify:release` scans 23 active files and built CSS; added diff lines contain no pure-black
  literals (`grep` over the diff found only prose, which was reworded in `60635f5`).
- `apple-touch-icon.png`: PNG signature valid, IHDR 180×180, 8-bit truecolor RGB, 589 bytes; visual check via
  image inspection shows the paper "U" glyph on ink with the orange accent square, no clipping or artifacts.
- `git status --short` clean; `dist/`, `node_modules/`, and `.mlai/` are ignored/untracked; `.mlai/` was not modified.
- No `LICENSE`, `.commandcode`, or temporary AI config files created.

## 9. Owner Decision Memo (ready to approve)

### F-01 — Palette ratification

No palette changes were made. The shipped palette remains ink `#111111`, paper `#F0EEE8`, signal `#FF5100`
(`foundation.css`, `artwork.ts`, `favicon.svg`, `theme-color`, `AGENTS.md` untouched). The new `<noscript>`
fallback and `apple-touch-icon.png` use only those three hexes; zero pure-black tokens exist in active code.
**Decision requested:** ratify the current Signal / Form palette as final, or send amendments for a separate
approved task.

### F-03 — Test dependencies

`npm run verify:release` now provides a zero-dependency static gate (12 checks + size metrics) and the preview
probe can be repeated with the already-installed Edge binary. **Decision requested:** either keep the zero-dependency
gate as the release standard, or approve adding devDependencies for automated cross-browser/a11y runs
(e.g. Playwright + axe-core). Nothing was installed on this branch.

### F-05 — V1 / unused-font pruning list (read-only inventory)

Unreachable V1 source files under `src/` (44 files, **202,171 bytes** ≈ 197.4 KiB), computed by following imports
from `src/main.tsx`:

| File | Bytes |
| --- | ---: |
| `src/App.css` | 1,063 |
| `src/components/capabilities/Capabilities.tsx` | 5,810 |
| `src/components/capabilities/capabilities.css` | 5,054 |
| `src/components/closing/Closing.tsx` | 4,533 |
| `src/components/closing/closing.css` | 3,518 |
| `src/components/hero/Hero.tsx` | 3,662 |
| `src/components/hero/OpticalField.tsx` | 2,578 |
| `src/components/hero/hero.css` | 9,336 |
| `src/components/hero/heroMotion.ts` | 2,471 |
| `src/components/hero/useHeroMotion.ts` | 7,254 |
| `src/components/in-motion/InMotion.tsx` | 3,897 |
| `src/components/in-motion/in-motion.css` | 9,407 |
| `src/components/in-motion/motionGeometry.ts` | 4,506 |
| `src/components/in-motion/useInMotionChoreography.ts` | 13,408 |
| `src/components/manifesto/StudioManifesto.tsx` | 3,568 |
| `src/components/manifesto/manifesto.css` | 3,664 |
| `src/components/marquee/KineticMarquee.tsx` | 5,742 |
| `src/components/marquee/marquee.css` | 2,374 |
| `src/components/navigation/SiteHeader.tsx` | 6,214 |
| `src/components/navigation/headerOffset.ts` | 1,482 |
| `src/components/navigation/site-header.css` | 5,620 |
| `src/components/work/ProjectArtwork.tsx` | 7,830 |
| `src/components/work/SelectedWork.tsx` | 10,609 |
| `src/components/work/artwork.css` | 1,457 |
| `src/components/work/selected-work.css` | 8,254 |
| `src/content/projects.ts` | 3,244 |
| `src/motion/revealOnEntry.ts` | 721 |
| `src/pages/HomePage.tsx` | 1,373 |
| `src/pages/NotFoundPage.tsx` | 1,040 |
| `src/pages/ProjectPage.tsx` | 3,002 |
| `src/pages/WorkIndexPage.tsx` | 430 |
| `src/pages/pages.css` | 4,805 |
| `src/router/Link.tsx` | 1,446 |
| `src/router/anchor.ts` | 2,545 |
| `src/router/navigate.ts` | 7,333 |
| `src/router/routes.ts` | 3,440 |
| `src/router/useAnchorScroll.ts` | 3,661 |
| `src/router/useRoute.ts` | 658 |
| `src/router/useRouteTransition.ts` | 5,915 |
| `src/styles/fonts.css` | 5,867 |
| `src/styles/global.css` | 1,543 |
| `src/styles/layout.css` | 3,766 |
| `src/styles/primitives.css` | 11,822 |
| `src/styles/tokens.css` | 6,249 |
| **Total (44 files)** | **202,171** |

`public/fonts/` — 9 WOFF2 files; only `archivo-black-latin.woff2` (18,604 bytes) is referenced by active code
(`src/signal-form/foundation.css`). **8 unused WOFF2 files = 185,420 bytes** (≈ 181.1 KiB):

| File | Bytes |
| --- | ---: |
| `public/fonts/archivo-black-latin-ext.woff2` | 14,332 |
| `public/fonts/archivo-italic-var-latin-ext.woff2` | 35,016 |
| `public/fonts/archivo-italic-var-latin.woff2` | 39,156 |
| `public/fonts/archivo-var-latin-ext.woff2` | 32,608 |
| `public/fonts/archivo-var-latin.woff2` | 34,928 |
| `public/fonts/plex-mono-400-latin-ext.woff2` | 13,356 |
| `public/fonts/plex-mono-400-latin.woff2` | 14,648 |
| `public/fonts/plex-mono-400-symbols.woff2` | 1,376 |
| **Total (8 files)** | **185,420** |

Note on the brief's "7 unused fonts / ~183.9 KB": the verified count is 8 unused WOFF2 files, 185,420 bytes.
Excluding `plex-mono-400-symbols.woff2` (1,376 bytes) gives 7 files / 184,044 bytes, which is likely the origin
of that figure; the symbols subset is also unreferenced by active code.

Also related to F-05:

- `public/fonts/ArchivoBlack-OFL.txt` (4,492 bytes) should stay with the retained Archivo Black face.
  `Archivo-OFL.txt` (4,388) and `IBMPlexMono-OFL.txt` (4,456) cover removed families.
  `public/fonts/README.md` (2,438) documents all 9 files and would need updating.
- V1 `src/styles/fonts.css` references the extra faces, so pruning fonts should be done together with
  archiving/removing the unreachable V1 source (otherwise V1 dev pages break).
- Outside the 44-file count: `dev/` (26 files, 312,340 bytes, including unshipped Space Grotesk and Plex Mono 500
  files) and the four root dev HTML files (`motion-dev.html`, `typography-dev.html`, `foundation-dev.html`,
  `unform-v4.1-dev.html`; 25,497 bytes) are also development-only and not part of `dist/`.

### F-06 — Proposed `vercel.json` (not created on this branch)

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ],
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }]
    },
    {
      "source": "/fonts/(.*)",
      "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }]
    }
  ]
}
```

Notes: Vercel serves existing files from `dist/` before applying rewrites, so static assets, icons, `robots.txt`,
and `sitemap.xml` stay directly addressable; confirm on a preview deployment. Signal / Form is a single page with no
client-side routes, so if strict 404s for unknown paths are preferred, drop the `rewrites` block and keep only the
cache `headers`. `vercel.json` was **not** created on this branch.

## 10. Out-of-scope items left untouched

- F-01 palette overhaul, F-03 test dependencies, F-05 deletion/archival, F-06 `vercel.json`,
  F-10 `MotionSetting` `aria-disabled` redesign.
- No choreography edits to `useArtwork.ts`, `InMotion.tsx`, or `useEditorialMotion.ts`.
- No `LICENSE`, `.commandcode`, or temporary AI config files; empty `.mlai/` untouched.
- No commit/merge/push to `main`, no branch push, no deploy, no force-push.

## 11. Remaining limitations / not verified in this pass

- No Safari, Firefox, physical iOS/Android device, or screen-reader pass.
- No Lighthouse rerun, CPU/profile measurement, or frame-rate claim.
- CDP checks ran in headless Edge 159 on one Windows machine; motion/reduced-motion checks covered state and toggle
  behavior, not visual performance.
- The `dist/` folder ships all `public/fonts/` files today (Vite copies `public/` verbatim); pruning is pending F-05.
