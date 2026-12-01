# UNFORM

**Form is temporary.**
**Minimal in form. Infinite in motion.**

UNFORM is a fictional independent digital art studio. Its current production experience, **Signal / Form**, is a single-page digital artwork built around movement as a medium.

**Production:** [unform-six.vercel.app](https://unform-six.vercel.app/)<br />
**Release:** v1.0.0 · **Creative direction:** Signal / Form · **Source:** [github.com/Skiidig/UNFORM](https://github.com/Skiidig/UNFORM)

[![UNFORM — Signal / Form](public/og-image.png)](https://unform-six.vercel.app/)

[Release documentation](docs/SIGNAL-FORM.md) · [Historical V1 archive](https://github.com/Skiidig/UNFORM/tree/archive/v1)

> **Fictional studio notice:** UNFORM is not a real studio. All projects, capabilities, and narratives are self-initiated concept work. No clients, awards, testimonials, business metrics, or commercial results are claimed. Any similarity to an existing studio is coincidental.

---

## Signal / Form

Signal / Form is the production entry point of this repository. It is a single-page digital art experience based on the owner-approved R1 reference, retained in the historical V1 workspace. The earlier UNFORM studio site is preserved on the `archive/v1` branch at `d1b0019` and is outside the production entry point.

| Area | Release state |
| --- | --- |
| Production | Vercel at [unform-six.vercel.app](https://unform-six.vercel.app/). Static Vite build from `dist/`. |
| Release | v1.0.0. `main` carries the production experience; `experiment/signal-form` preserves the approved experimental checkpoint; `archive/v1` preserves the historical studio site. |
| Creative direction | Kinetic Brutalism × Swiss Editorial × Digital Avant-Garde. Ink `#111111`, paper `#F0EEE8`, and signal orange `#FF5100`; monumental display type, sharp edges, and procedural line artwork. |
| Stack | React 19.3.1, Vite 8.4.0, TypeScript 5.9.3, GSAP 3.15.1 with ScrollTrigger, Lenis 1.3.29, Canvas 2D, CSS, and the Web Animations API. npm only. |
| Experience | One page in six movements: Opening, Manifesto, IN MOTION, Experiments, Interlude, Epilogue, with a statement marquee between Opening and Manifesto. Desktop navigation, a keyboard-operable mobile modal menu, and hash anchors. |
| Artwork | Six procedural Canvas 2D systems: the opening waveform, the four-chapter IN MOTION stage (Formation, Interference, Flux, Reformation), the Signal, Interference, and Flux studies, and the Interlude line composition. |
| Motion architecture | One Lenis runtime on the GSAP ticker; one ScrollTrigger progress value scrubbed in both directions; scoped GSAP reveals; a 52 px/s Web Animations marquee; a single reduced-motion path. |
| Performance | Refined in SF-004B, SF-004B-R1, and SF-004B-FINAL: overlapping chapter windows, batched Canvas strokes, cached interference sprites, adaptive `2_800_000`-pixel backing buffers, header-aware visibility, and secondary-canvas frame alternation. Measurements are recorded in [`docs/SIGNAL-FORM.md`](docs/SIGNAL-FORM.md#motion--performance-verification-sf-004b--sf-004b-r1). |
| Rendering trade-offs | Canvas backing resolution is capped at a `2_800_000`-pixel budget (`0.75×`–`1.6×` DPR), curve step counts were reduced within a sub-pixel sagitta threshold, and peripheral canvases alternate frames while integrating full elapsed time. |
| Accessibility | Skip link, one `h1`, labelled regions and navigation, visible focus rings, native modal menu with focus wrapping and Escape, keyboard-operable marquee, and a static reduced-motion presentation with all four chapter descriptions. Contrast: paper/ink 16.28:1 and orange/ink 5.78:1. |
| Social preview | `public/og-image.png`, 1200 × 630, generated from the approved hero artwork and typography. Canonical URL, Open Graph, and `summary_large_image` Twitter metadata are set in `index.html`. |
| Release QA | The production build was verified locally in Chromium at 1440×900 and 390×844: all six sections, navigation, mobile menu, all four chapters in both directions, continuous artwork, marquee pause/resume, back-to-top, site and system reduced motion, no horizontal overflow, no broken resources, and no application console errors. Lighthouse reports Accessibility 1.0, Best Practices 1.0, and SEO 1.0. |
| Known limitations | Hosted on a free Vercel subdomain; no custom domain is configured. Comet shows a documented browser-specific stutter; physical mobile devices, Safari, and Firefox were not benchmarked. Arial Black is the primary display face on Windows with the self-hosted Archivo Black as fallback. |

### Local development and production build

```powershell
npm ci
npm run dev -- --host 127.0.0.1 --port 5187 --strictPort
```

```powershell
npm run build
npm run preview -- --host 127.0.0.1 --port 5188 --strictPort
```

Static validation: `npm run typecheck`, `npm run lint`, `npm run build`. The production build is the static contents of `dist/`; Vercel serves it from the repository root with no host-specific configuration file.

---

## Preserved V1 Baseline

The following status, environment, stack, and verification records describe the V1 studio site retained in this repository.

### Current Status

**UNF-009, release readiness: a production release candidate is prepared, verified on the production build, and committed locally. It is not deployed.** Metadata, `robots.txt`, the favicon, deep links, SPA fallback behavior, static-asset access, and the gallery/marquee label-in-name fixes were verified in Chromium at 1440×900 and 390×844. Lighthouse reports Accessibility 1.0, Best Practices 1.0, and SEO 1.0 with no failing audits on `/` and `/work`. The owner must still supply the production host, canonical domain, social preview image, and contact address; see [`docs/RELEASE-VERIFICATION.md`](docs/RELEASE-VERIFICATION.md).

**UNF-008 and UNF-008R cinematic motion refinement are implemented, owner-approved, and committed locally.** See the [current timing and easing](docs/MOTION.md#unf-008r-timing-and-easing) and [UNF-008 choreography record](docs/MOTION.md#unf-008-production-choreography).

**Checkpoint UNF-007V, functional verification and local closure (PASS).** UNF-007A and UNF-007B are complete: Selected Work with the `/work` and `/work/:slug` routes on the native History API, the THINK. / MAKE. MOVE. capability accordion, the closing contact stage, the production MENU disclosure below 700px, cross-route section anchors, and the measured sticky-header offset. UNF-007V verified the whole experience in Chromium at 1440×900, 1280×800, 390×844, and 320×640, and fixed six confirmed defects (Selected Work controls and end snap, same-path history restoration, the header arrow, project artwork width, the mobile project title break, and the `/work` heading order). Static validation passes. Evidence and remaining QA limitations are in [`docs/FUNCTIONAL-VERIFICATION.md`](docs/FUNCTIONAL-VERIFICATION.md). The owner-approved R2 reference remains development-only; see [`docs/PROTOTYPE-V41-VERIFICATION.md`](docs/PROTOTYPE-V41-VERIFICATION.md) for the reference lock.

Earlier checkpoints are complete: UNF-004A (typography direction, owner-approved), UNF-004B (production visual foundation), UNF-004V (final visual foundation verification, evidence in [`docs/VISUAL-VERIFICATION.md`](docs/VISUAL-VERIFICATION.md)), and UNF-005A/005B (static hero composition and choreography).

The preserved V1 baseline contains:

- A React, Vite, and TypeScript scaffold.
- The production visual foundation: approved `@font-face` declarations, design tokens, layout primitives, and interaction primitives.
- The UNF-005 hero: `src/components/hero/` (composition, optical field, choreography, timing math) and `src/components/navigation/` (navigation shell).
- Homepage choreography in `src/components/marquee/`, `src/components/manifesto/`, and `src/components/in-motion/`.
- The UNF-007A Selected Work section (`src/components/work/`) with declarative SVG covers, plus the typed project model in `src/content/projects.ts`.
- The UNF-007B capability accordion (`src/components/capabilities/`) and the closing contact stage and footer (`src/components/closing/`).
- The native-History router (`src/router/`) and the page components in `src/pages/` for `/`, `/work`, `/work/:slug`, and the not-found route, including the queued cross-route anchor hand-off (`src/router/anchor.ts`, `useAnchorScroll.ts`) and the measured header offset (`src/components/navigation/headerOffset.ts`).
- Nine self-hosted WOFF2 files with SIL OFL 1.1 license texts in `public/fonts/`.
- The three-color token foundation.
- `public/robots.txt` and `public/favicon.svg`, copied unchanged into the production build.
- The design, motion, and architecture specifications.
- The approved V1.1 and V1.1+ prototype references.
- Production motion modules under `src/motion/` for registration, scroll, motion preferences, lifecycle, and scoped editorial reveals.
- Development-only diagnostics: the motion harness at `/motion-dev.html`, the UNF-004A typography specimen at `/typography-dev.html`, and the UNF-004B visual foundation specimen at `/foundation-dev.html`.

The approved homepage reference is available at `/unform-v4.1-dev.html` on the Vite dev server. UNF-007A, UNF-007B, and UNF-007V complete and verify the remaining functional experience: Selected Work, project detail routes, the capability accordion, the mobile menu, the closing contact section, cross-route anchors, and scroll restoration are implemented and browser-tested. The contact address remains unconfirmed, and the closing contact block stays a non-interactive placeholder until it is supplied.

V1.1+ anchors the resolved hero and V4 anchors the initial and final IN MOTION geometry. V4.1-R2 records the approved homepage composition and earlier choreography. V1.1 supplies content where later decisions did not revise it. See [`docs/PROTOTYPE-REFERENCE.md`](docs/PROTOTYPE-REFERENCE.md) and [`docs/PROTOTYPE-V41-VERIFICATION.md`](docs/PROTOTYPE-V41-VERIFICATION.md).

---

## Verified Environment

| Requirement | Verified value |
| --- | --- |
| Workspace | Signal / Form worktree (V1 baseline preserved separately) |
| Operating system | Windows 11 Pro |
| Shell | Windows PowerShell 5.1 |
| Node.js | 26.13.1 |
| npm | 11.20.0 |
| Git | 2.56.0.windows.4 |
| Package manager | npm only |

Vite 8 requires Node.js `^20.19.0 || >=22.12.0`. Use npm. Do not introduce a second lockfile.

---

## Stack

| Layer | Version |
| --- | --- |
| React | 19.3.1 |
| React DOM | 19.3.1 |
| Vite | 8.4.0 |
| TypeScript | 5.9.3 |
| ESLint | 10.16.0 |
| typescript-eslint | 8.74.0 |
| GSAP | 3.15.1 (ScrollTrigger registered; SplitText and Flip deferred) |
| Lenis | 1.3.29 |
| Display type | Archivo Black 400, self-hosted WOFF2 |
| Editorial type | Archivo variable 100–900 (900/800 used, plus 900 italic), self-hosted WOFF2 |
| Body type | Arial, Helvetica, sans-serif (system stack, no webfont) |
| Mono type | IBM Plex Mono 400, self-hosted WOFF2 |

TypeScript is pinned to 5.9.3 because the current `typescript-eslint` release supports TypeScript below 6.1. See `docs/ARCHITECTURE.md`.

The Signal / Form entry uses Arial Black as the primary display face and the self-hosted Archivo Black as its fallback, and the system monospace stack for technical labels. The V1 font roles above remain part of the preserved baseline.

---

## Installation

From the repository root:

```bash
npm install
```

This installs only the dependencies declared in `package.json` and uses the existing `package-lock.json`.

---

## Development Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run typecheck` | Run the strict TypeScript project build |
| `npm run lint` | Run ESLint across the repository |
| `npm run build` | Type-check and create the production build |
| `npm run preview` | Preview the production build locally |

The development server defaults to `http://localhost:5173` and serves the Signal / Form page at `/`.

- `http://localhost:5173/` — the Signal / Form experience with the opening waveform, the six sections, and the motion runtime active.
- `http://localhost:5173/motion-dev.html` — the development-only V1 motion harness.
- `http://localhost:5173/motion-dev.html?reduced=1` — the harness opening in simulated reduced-motion mode.
- `http://localhost:5173/typography-dev.html` — the UNF-004A typography specimen (development only).
- `http://localhost:5173/foundation-dev.html` — the UNF-004B visual foundation specimen (development only).
- `http://localhost:5173/unform-v4.1-dev.html` — the approved V4.1-R2 homepage prototype (development only).

The diagnostics are development tooling. They are excluded from the production build and must not be treated as product pages.

The production build serves the single Signal / Form page at `/`; section navigation uses hash anchors. The V1 studio routes (`/work`, `/work/:slug`, and the V1 not-found page) remain in the preserved baseline source but are not part of this production entry point. The approved V4.1-R2 development prototype remains a reference; it is not part of the production build.

---

## Documentation

| Document | Contents |
| --- | --- |
| [`AGENTS.md`](AGENTS.md) | Persistent agent instructions, constraints, workflow, validation, and reporting |
| [`docs/SIGNAL-FORM.md`](docs/SIGNAL-FORM.md) | Signal / Form milestone status, approved reference, release summary, artwork and motion architecture, performance evidence, production adaptations |
| [`docs/DESIGN.md`](docs/DESIGN.md) | Creative direction, locked color system, typography validation, grid, homepage sections, art direction, accessibility |
| [`docs/MOTION.md`](docs/MOTION.md) | Motion philosophy, sequence specifications, GSAP and Lenis plans, reduced motion, lifecycle, performance |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Verified environment, stack, dependency boundaries, routes, content models, testing, risks |
| [`docs/PROTOTYPE-REFERENCE.md`](docs/PROTOTYPE-REFERENCE.md) | Reference hierarchy, checksums, section and interaction inventory, V1.1 versus V1.1+ comparison, prototype-to-production mapping, risks |
| [`docs/PROTOTYPE-V41-VERIFICATION.md`](docs/PROTOTYPE-V41-VERIFICATION.md) | Approved R2 reference lock, browser verification scope, checksums, and limitations |
| [`docs/HERO-SPEC.md`](docs/HERO-SPEC.md) | Approved revised hero composition, artwork geometry, opening and scroll choreography, reduced motion, production strategy, UNF-005 acceptance criteria |
| [`docs/VISUAL-VERIFICATION.md`](docs/VISUAL-VERIFICATION.md) | UNF-004V verification record: font payload, lockup measurements, responsive and accessibility results, production isolation |
| [`docs/HERO-VERIFICATION.md`](docs/HERO-VERIFICATION.md) | UNF-005V verification record: source review, opening and scroll measurements, lifecycle and failure tests, font loading, responsive comparison, build sizes, limitations |
| [`docs/MOTION-VERIFICATION.md`](docs/MOTION-VERIFICATION.md) | UNF-003V verification record: scenarios, resource counts, defects, production isolation, bundle sizes, NOT RUN checks |
| [`docs/IN-MOTION-VERIFICATION.md`](docs/IN-MOTION-VERIFICATION.md) | UNF-006V verification record: source review, executed geometry invariants, static validation results, NOT RUN browser checks, carried-forward QA gaps |
| [`docs/FUNCTIONAL-VERIFICATION.md`](docs/FUNCTIONAL-VERIFICATION.md) | UNF-007V verification record: browser viewports, functional integration results, confirmed defects and fixes, validation, remaining release-level QA limitations |
| [`docs/RELEASE-VERIFICATION.md`](docs/RELEASE-VERIFICATION.md) | UNF-009 release record: metadata and crawl files, deep links and SPA fallback, accessibility fixes, production-build measurements, deployment requirements, and NOT RUN checks |

Read `AGENTS.md` before making changes.

### Reference files

| File | Role | SHA-256 |
| --- | --- | --- |
| `references/UNFORM-prototype-v1.1.html` | Authoritative reference for the marquee, manifesto, IN MOTION campaign, selected work, capabilities, and closing | `D55E4986CD489CB2EEBD9B14B0E4DF20FD195C8F6631063176B3E24416EE240A` |
| `references/UNFORM-v1.1-plus-hero.html` | Authoritative reference for the revised hero | `5F06A808F8F66CD9E53DEE1DFF990B0672F1FEB2EA54678B85314BA474FE5E2F` |
| `references/UNFORM-v4-fullbleed-reference.html` | Authoritative IN MOTION geometry | `BEF4FA27A99CA52DACD1769FC2FF69708E8B349B602927DC9FC0DB164FE73AE0` |
| `unform-v4.1-dev.html` | Approved R2 homepage prototype | SHA-256 in `docs/PROTOTYPE-REFERENCE.md` |
| `dev/prototype-v41/prototype.css` | Approved R2 prototype styles | SHA-256 in `docs/PROTOTYPE-REFERENCE.md` |
| `dev/prototype-v41/prototype.js` | Approved R2 prototype behavior | SHA-256 in `docs/PROTOTYPE-REFERENCE.md` |

The reference files are visual and behavioral evidence. Do not edit them, and do not treat their inline JavaScript as production architecture.

---

## Checkpoint Roadmap

| Checkpoint | Scope | Status |
| --- | --- | --- |
| UNF-001 | Creative Direction | Conceptually complete |
| UNF-002 | Project Initialization & Design Specification | Complete |
| UNF-002R | Approved Prototype Reconciliation & Hero Specification | Complete |
| UNF-003 | Motion Foundation | Complete |
| UNF-004 | Visual Foundation | UNF-004A approved; UNF-004B implemented; UNF-004V approved |
| UNF-005 | Signature Hero | UNF-005A/005B implemented; UNF-005V approved |
| UNF-006P | Homepage prototype, including R1 and R2 | Approved |
| UNF-006A | Production Composition | Implemented |
| UNF-006B | Kinetic Choreography | Implemented |
| UNF-006V | Independent Verification | PASS: static validation and the UNF-006V-R1 browser smoke test recorded in `docs/IN-MOTION-VERIFICATION.md` |
| UNF-007A | Selected Work & Project Details | Implemented and browser-verified in UNF-007V |
| UNF-007B | Remaining Functional Experience | Implemented and browser-verified in UNF-007V |
| UNF-007V | Functional Experience Verification | PASS: browser checks, defect fixes, and static validation recorded in `docs/FUNCTIONAL-VERIFICATION.md` |
| UNF-008 | Motion & Art Direction | Owner-approved; UNF-008 and UNF-008R implemented and committed |
| UNF-009 | QA & Release | Release candidate prepared and verified on the production build; awaiting owner host/domain configuration and deployment authorization |

Do not begin a checkpoint without explicit owner approval.

---

## Workflow Notes

- Single-writer workflow. Do not delegate repository modifications to another agent.
- Read-only environment discovery comes before any modification.
- Do not commit, push, merge, tag, release, or deploy without explicit owner approval.
- Do not add runtime dependencies, colors, fonts, analytics, or backend services without approval.
- Do not weaken TypeScript, linting, or validation to make a check pass.
- Keep the three-color palette intact.
- Keep the design and motion documents consistent with installed versions and verified decisions.

---

## Validation

The current scaffold passes:

```text
npm run typecheck
npm run lint
npm run build
```

### SF-005 validation

SF-005 runs those commands plus `git diff --check` once on the release candidate; all pass. The production build emits 389.30 kB JS (129.86 kB gzip) and 13.43 kB CSS (3.75 kB gzip). The production bundle serves only `/`, with `robots.txt`, `favicon.svg`, and the self-hosted font files.

Focused Chromium QA on the production preview at 1440×900 and 390×844 confirmed:

- all six sections, the statement marquee, and every procedural canvas render and animate;
- the hero CTA and desktop navigation land each section at the 58 px desktop / 54 px mobile header offset, with the active navigation state updating;
- the mobile menu opens as a native modal, wraps Tab in both directions, closes on Escape with focus returned, and closes on navigation;
- all four IN MOTION chapters advance and restore in reverse scroll;
- the marquee runs at 52 px/s, pauses from its keyboard control, and resumes;
- the epilogue back-to-top control returns to the Opening;
- site and system reduced-motion preferences both switch to the static presentation with all four chapter descriptions, and the site setting persists across reloads;
- no horizontal overflow at five scroll positions per viewport, no failed requests or 4xx/5xx responses, and no application console errors or uncaught exceptions;
- keyboard traversal exposes the skip link, brand, navigation, and hero CTA with visible focus rings;
- document language, title, description, Open Graph and Twitter text, landmarks, single `h1`, and heading order are correct.

Lighthouse on the production preview reports Accessibility 1.0, Best Practices 1.0, and SEO 1.0 with no failing audits. These are lab results on one Windows machine; physical mobile, Safari, and Firefox were not tested in this checkpoint.

### SF-006-FINAL production identity

The v1.0.0 production identity adds the canonical URL, updated description, Open Graph and `summary_large_image` Twitter metadata, a 1200 × 630 social preview at `public/og-image.png`, `public/sitemap.xml`, and the robots sitemap declaration. The static production build is served by Vercel at `https://unform-six.vercel.app/`. The social preview was generated from the production hero artwork and display typography at a fixed waveform phase; it was checked at exactly 1200 × 630 with sampled colors `#111111`, `#F0EEE8`, and `#FF5100`.

### Preserved V1 validation

UNF-003V re-ran those commands and executed the motion harness twice on one document plus once after a reload: 19 PASS, 0 FAIL, 2 NOT RUN (manual keyboard checks, performed separately with real key input). UNF-004B re-ran the harness after the visual foundation changes: 19 PASS, 0 FAIL again; UNF-004V and UNF-005A re-ran it with the same result. UNF-005B and UNF-005V re-ran it with the hero choreography in place: **19 PASS, 0 FAIL, 2 NOT RUN**, matching the recorded baseline.

UNF-005V build: 364.55 kB JS (122.29 kB gzip) and 14.85 kB CSS (3.60 kB gzip) across 41 modules. The 0.38 kB JS growth over the UNF-005B baseline (364.17 kB / 122.18 kB gzip) is the deferred-start failure guard and the explicit style reset. The initial route still downloads four font files totaling 69,556 bytes (67.9 KiB), unchanged.

UNF-005V motion verification, measured in the browser on the application root:

- Opening: the pre-entrance state was already applied on the first recorded frame at 141.5ms, before FCP at 336ms (glyphs at `translateY(112%)`, copy at opacity 0, frames at `scale(0.52)` offset +55/−24, rotated 45° beyond resolved). The paused 1.31s timeline begins after font readiness; frame 0 resolved by about 1.0s and the copy finished by about 1.43s after navigation. One hero timeline and one ScrollTrigger were live during the entrance.
- Scroll: `p = scrollTop / (heroHeight × 0.85)`. At p = 1 the group reads `translate(409 260) scale(1.27)`, frame 0's scroll rotation is 27° (resolving to 8° with its approved −19°), frame 18's is 64.8° (175.4° resolved), and the title is at −42px. Reverse scrolling restored the exact values at 0.75, 0.5, 0.25, and 0. Resize recalculated the range from 716px to 604px at 1024 × 768.
- Interaction: scrolling to 150px during the opening applied the scroll transform immediately (no lock, no jump) and the entrance completed into the correct composed state. Wheel input through the real Lenis listener scrolled smoothly (188 → 400px), and `scrollToTarget()` reached every sampled position. No programmatic desynchronization was reproduced.
- Reduced motion: verified with browser media emulation — no timeline, no ScrollTrigger, no Lenis instance, no inline transforms, static composition preserved. Flipping to reduced mid-entrance reverted the hero in place and kept the scroll position; flipping back applied the scroll-linked state without replaying the entrance.
- Failure paths: a blocked display font left a readable fallback hero; a synchronous partial setup failure and a deferred font-ready failure now restore the complete static composition, clear direct styles, and leave no uncaught exception. The deferred case was the one P2 defect found and corrected.
- Wordmark clearance: 2.04% at 1920, 1440, 1024, 768, and 390, 2.02% at 320; 93.86% glyph run; no clipping and no horizontal overflow at any width.
- Performance: on the local production preview at 1440 × 900, FCP 148ms, LCP 932ms, CLS 0, and no long tasks during the opening or a full document scroll; a 4× CPU-throttled run measured FCP 100ms, LCP 956ms, CLS 0. These are lab measurements on one machine, not field data.

UNF-005V measured the hero in a hero-only document; the full homepage now exercises the complete scroll range, and the whole-document behavior is recorded in [`docs/IN-MOTION-VERIFICATION.md`](docs/IN-MOTION-VERIFICATION.md) and [`docs/FUNCTIONAL-VERIFICATION.md`](docs/FUNCTIONAL-VERIFICATION.md). Real keyboard traversal was exercised with CDP key events (skip link → logo → CTA), and focus outlines were measured. Whole-hero remount, real browser zoom, real-device rendering, and a physical OS reduced-motion change remain documented limitations.

UNF-009 ran Lighthouse on the production preview: `/` and `/work` each report Accessibility 1.0, Best Practices 1.0, and SEO 1.0 with no failing audits. `robots.txt` is served as `text/plain`, the text social metadata matches each route, and unknown paths render the in-app NOT FOUND route. UNF-009 browser measurements at 1440×900 and 390×844 are in [`docs/RELEASE-VERIFICATION.md`](docs/RELEASE-VERIFICATION.md). These are lab measurements on one machine, not performance or real-device claims.

---

## License and Assets

No license file is present, and project code and original artwork have not been released under a license. Production fonts (Archivo, Archivo Black, IBM Plex Mono) are third-party assets under the SIL Open Font License 1.1: their complete license texts ship in `public/fonts/`, and `public/fonts/README.md` records the source and download date. Space Grotesk and IBM Plex Mono 500 remain unselected development candidates in `dev/typography/fonts/` and are excluded from production builds. Third-party media will require recorded licenses and releases.

---

## Contact

UNFORM is fictional. There is no public contact address or inquiry channel. The production experience is live at [unform-six.vercel.app](https://unform-six.vercel.app/).
