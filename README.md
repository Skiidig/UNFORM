# UNFORM

UNFORM is a fictional independent digital and creative studio. The site is a premium, motion-first editorial experience built around one idea: **Form is temporary.**

Signature experience: **IN MOTION**.

Creative direction: Kinetic Brutalism × Swiss Editorial × Digital Avant-Garde.

> **Fictional studio notice:** UNFORM is not a real studio. All projects, capabilities, and narratives are self-initiated concept work. No clients, awards, testimonials, business metrics, or commercial results are claimed. Any similarity to an existing studio is coincidental.

---

## Current Status

**Checkpoint UNF-004B, Production Visual Foundation & Design System.** Implemented and verified locally. UNF-004A (Typography Direction and Specimen Validation) is complete and the owner approved the recommended typography direction. UNF-004V (Final Visual Foundation Verification) is complete pending owner approval; its evidence is recorded in [`docs/VISUAL-VERIFICATION.md`](docs/VISUAL-VERIFICATION.md).

The repository currently contains:

- A minimal React, Vite, and TypeScript scaffold.
- The UNF-004B production visual foundation: approved `@font-face` declarations, design tokens, layout primitives, and interaction primitives, consumed by the development checkpoint screen.
- Nine self-hosted WOFF2 files with SIL OFL 1.1 license texts in `public/fonts/`.
- The three-color token foundation.
- The design, motion, and architecture specifications.
- The approved V1.1 and V1.1+ prototype references.
- Seven production motion modules under `src/motion/` (GSAP registration, scroll runtime, motion preferences, scroll abstraction, and two lifecycle hooks).
- Development-only diagnostics: the motion harness at `/motion-dev.html`, the UNF-004A typography specimen at `/typography-dev.html`, and the UNF-004B visual foundation specimen at `/foundation-dev.html`.

The production website is **not** implemented. There is no hero, marquee, gallery, manifesto, artwork, accordion, immersive experience, inquiry flow, or production route tree. The checkpoint screen is the only page the app renders.

The V1.1+ prototype is the authoritative hero reference. The original V1.1 remains authoritative for the other homepage sections. Production visual fidelity to the references has not been demonstrated beyond the foundation itself; UNF-005 owns the hero comparison. See [`docs/PROTOTYPE-REFERENCE.md`](docs/PROTOTYPE-REFERENCE.md), [`docs/HERO-SPEC.md`](docs/HERO-SPEC.md), and [`docs/DESIGN.md`](docs/DESIGN.md).

---

## Verified Environment

| Requirement | Verified value |
| --- | --- |
| Workspace | `D:\GitHub\UNFORM` |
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

The development server defaults to `http://localhost:5173`.

- `http://localhost:5173/` — the UNF-004B checkpoint screen on the approved visual foundation, with the motion runtime active.
- `http://localhost:5173/motion-dev.html` — the development-only motion harness.
- `http://localhost:5173/motion-dev.html?reduced=1` — the harness opening in simulated reduced-motion mode.
- `http://localhost:5173/typography-dev.html` — the UNF-004A typography specimen (development only).
- `http://localhost:5173/foundation-dev.html` — the UNF-004B visual foundation specimen (development only).

The diagnostics are development tooling. They are excluded from the production build and must not be treated as product pages.

The current screen is a checkpoint verification page, not a homepage prototype. It shows the UNF-004B label because the visual layer is the checkpoint's scope; no production section exists.

---

## Documentation

| Document | Contents |
| --- | --- |
| [`AGENTS.md`](AGENTS.md) | Persistent agent instructions, constraints, workflow, validation, and reporting |
| [`docs/DESIGN.md`](docs/DESIGN.md) | Creative direction, locked color system, typography validation, grid, homepage sections, art direction, accessibility |
| [`docs/MOTION.md`](docs/MOTION.md) | Motion philosophy, sequence specifications, GSAP and Lenis plans, reduced motion, lifecycle, performance |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Verified environment, stack, dependency boundaries, routes, content models, testing, risks |
| [`docs/PROTOTYPE-REFERENCE.md`](docs/PROTOTYPE-REFERENCE.md) | Reference hierarchy, checksums, section and interaction inventory, V1.1 versus V1.1+ comparison, prototype-to-production mapping, risks |
| [`docs/HERO-SPEC.md`](docs/HERO-SPEC.md) | Approved revised hero composition, artwork geometry, opening and scroll choreography, reduced motion, production strategy, UNF-005 acceptance criteria |
| [`docs/MOTION-VERIFICATION.md`](docs/MOTION-VERIFICATION.md) | UNF-003V verification record: scenarios, resource counts, defects, production isolation, bundle sizes, NOT RUN checks |

Read `AGENTS.md` before making changes.

### Reference files

| File | Role | SHA-256 |
| --- | --- | --- |
| `references/UNFORM-prototype-v1.1.html` | Authoritative reference for the marquee, manifesto, IN MOTION campaign, selected work, capabilities, and closing | `D55E4986CD489CB2EEBD9B14B0E4DF20FD195C8F6631063176B3E24416EE240A` |
| `references/UNFORM-v1.1-plus-hero.html` | Authoritative reference for the revised hero | `5F06A808F8F66CD9E53DEE1DFF990B0672F1FEB2EA54678B85314BA474FE5E2F` |

The reference files are visual and behavioral evidence. Do not edit them, and do not treat their inline JavaScript as production architecture.

---

## Checkpoint Roadmap

| Checkpoint | Scope | Status |
| --- | --- | --- |
| UNF-001 | Creative Direction | Conceptually complete |
| UNF-002 | Project Initialization & Design Specification | Complete |
| UNF-002R | Approved Prototype Reconciliation & Hero Specification | Complete pending owner approval |
| UNF-003 | Motion Foundation | Complete pending owner approval |
| UNF-004 | Visual Foundation | UNF-004A complete (typography approved); UNF-004B implemented; UNF-004V verification complete pending owner approval |
| UNF-005 | Signature Hero | Not started |
| UNF-006 | IN MOTION Experience | Not started |
| UNF-007 | Functional Experience | Not started |
| UNF-008 | Art Direction Polish | Not started |
| UNF-009 | QA & Release | Not started |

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

UNF-003V re-ran those commands and executed the motion harness twice on one document plus once after a reload: 19 PASS, 0 FAIL, 2 NOT RUN (manual keyboard checks, performed separately with real key input). UNF-004B re-ran the harness after the visual foundation changes: 19 PASS, 0 FAIL again; UNF-004V re-ran it on a fresh document with the same result: 19 PASS, 0 FAIL, 2 manual NOT RUN rows. The UNF-004B production build is 357.83 kB JS (119.90 kB gzip) and 12.48 kB CSS (3.03 kB gzip) across 33 modules; the CSS growth is the font declarations and layout/interaction primitives. The initial route downloads three font files totaling 68,180 bytes (66.6 KiB: Archivo Black latin, Archivo latin, IBM Plex Mono 400 latin) — within the 120 KB font budget.

Browser validation during UNF-002 rendered the checkpoint screen at 1440×900, 1024×768, 390×844, and 320×640. UNF-004B re-checked the checkpoint screen and the foundation specimen at 1440, 1024, 768, 390, and 320 CSS pixels in same-origin iframes with no horizontal overflow, verified the Archivo Black lockup at the approved baseline (glyph run 95.68% of the container at every width), and exercised keyboard focus with real key input. Lighthouse on the foundation specimen reports accessibility 1.0 and best practices 1.0. These are not performance, real-device, or screen-reader claims.

UNF-004V re-measured the same five widths (glyph run 95.67–95.68%, no horizontal overflow), confirmed the three-file initial font payload and on-demand italic/latin-ext loading in browser network logs, checked the surface focus tokens and the accessibility tree, and rebuilt the production bundle. Real browser keyboard traversal, 200%/400% zoom, and CLS could not be repeated in the verification session (the desktop browser window was not OS-focused and no zoom or field-timing tooling was available); those checks are recorded as NOT RUN in [`docs/VISUAL-VERIFICATION.md`](docs/VISUAL-VERIFICATION.md), which also lists the two minimal UNF-004V corrections.

No automated test framework is installed. No Lighthouse performance or Core Web Vitals measurement has been produced.

---

## License and Assets

No license file is present, and project code and original artwork have not been released under a license. Production fonts (Archivo, Archivo Black, IBM Plex Mono) are third-party assets under the SIL Open Font License 1.1: their complete license texts ship in `public/fonts/`, and `public/fonts/README.md` records the source and download date. Space Grotesk and IBM Plex Mono 500 remain unselected development candidates in `dev/typography/fonts/` and are excluded from production builds. Third-party media will require recorded licenses and releases.

---

## Contact

UNFORM is fictional. There is no public contact address, deployment URL, or live inquiry channel.
