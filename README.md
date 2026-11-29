# UNFORM

UNFORM is a fictional independent digital and creative studio. The site is a premium, motion-first editorial experience built around one idea: **Form is temporary.**

Signature experience: **IN MOTION**.

Creative direction: Kinetic Brutalism × Swiss Editorial × Digital Avant-Garde.

> **Fictional studio notice:** UNFORM is not a real studio. All projects, capabilities, and narratives are self-initiated concept work. No clients, awards, testimonials, business metrics, or commercial results are claimed. Any similarity to an existing studio is coincidental.

---

## Current Status

**Checkpoint UNF-003, Motion Foundation.** Implemented and verified locally, pending owner approval of the checkpoint commit. UNF-004 has not started.

The repository currently contains:

- A minimal React, Vite, and TypeScript scaffold.
- A neutral development checkpoint screen (visually unchanged from UNF-002).
- The three-color token foundation.
- The design, motion, and architecture specifications.
- The approved V1.1 and V1.1+ prototype references.
- A source-derived prototype record and a dedicated signature hero specification.
- Seven production motion modules under `src/motion/` (GSAP registration, scroll runtime, motion preferences, scroll abstraction, and two lifecycle hooks).
- A development-only motion harness at `/motion-dev.html`.

The production website is **not** implemented. There is no hero, marquee, gallery, manifesto, artwork, accordion, immersive experience, inquiry flow, or production route tree. The motion foundation is connected to the checkpoint screen only.

The V1.1+ prototype is the authoritative hero reference. The original V1.1 remains authoritative for the other homepage sections. Production visual fidelity and typography have not been validated. See [`docs/PROTOTYPE-REFERENCE.md`](docs/PROTOTYPE-REFERENCE.md), [`docs/HERO-SPEC.md`](docs/HERO-SPEC.md), and [`docs/MOTION-VERIFICATION.md`](docs/MOTION-VERIFICATION.md).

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

- `http://localhost:5173/` — the UNF-002 checkpoint screen with the motion runtime active.
- `http://localhost:5173/motion-dev.html` — the development-only motion harness.
- `http://localhost:5173/motion-dev.html?reduced=1` — the harness opening in simulated reduced-motion mode.

The harness is diagnostic tooling. It is excluded from the production build and must not be treated as a product page.

The current screen is a checkpoint verification page, not a homepage prototype. It still shows the UNF-002 label because the visual layer is unchanged; UNF-003 added motion infrastructure beneath it.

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
| UNF-004 | Visual Foundation | Not started |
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

UNF-003V re-ran those commands and executed the motion harness twice on one document plus once after a reload: 19 PASS, 0 FAIL, 2 NOT RUN (manual keyboard checks, performed separately with real key input). The production build remained 357.69 kB JS (119.82 kB gzip), 3.77 kB CSS (1.32 kB gzip), across 30 modules. Full evidence is in [`docs/MOTION-VERIFICATION.md`](docs/MOTION-VERIFICATION.md).

Browser validation during UNF-002 rendered the checkpoint screen at 1440×900, 1024×768, 390×844, and 320×640. UNF-003V re-checked the checkpoint screen at 1440, 768, 390, and 320 CSS pixels in same-origin iframes with no horizontal overflow, and compared full-motion and reduced-motion rendering of the production build pixel for pixel. These are not performance, real-device, or screen-reader claims.

No automated test framework is installed. No Lighthouse or Core Web Vitals measurement has been produced.

---

## License and Assets

No license file is present, and project code and original artwork have not been released under a license. Fonts are planned under the SIL Open Font License 1.1. Third-party media will require recorded licenses and releases. No production assets exist yet.

---

## Contact

UNFORM is fictional. There is no public contact address, deployment URL, or live inquiry channel.
