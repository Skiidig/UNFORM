# UNFORM

UNFORM is a fictional independent digital and creative studio. The site is a premium, motion-first editorial experience built around one idea: **Form is temporary.**

Signature experience: **IN MOTION**.

Creative direction: Kinetic Brutalism × Swiss Editorial × Digital Avant-Garde.

> **Fictional studio notice:** UNFORM is not a real studio. All projects, capabilities, and narratives are self-initiated concept work. No clients, awards, testimonials, business metrics, or commercial results are claimed. Any similarity to an existing studio is coincidental.

---

## Current Status

**Checkpoint UNF-002, Project Initialization & Design Specification.**

The repository currently contains:

- A minimal React, Vite, and TypeScript scaffold.
- A neutral development checkpoint screen.
- The three-color token foundation.
- The complete design, motion, and architecture specifications.

The production website is **not** implemented. There is no hero, marquee, gallery, manifesto, artwork, accordion, immersive experience, inquiry flow, or production route tree. GSAP and Lenis are not installed.

The UNF V1.1 prototype was not available during UNF-002. Visual fidelity and typography have not been validated against it.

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

The current screen is a checkpoint verification page, not a homepage prototype.

---

## Documentation

| Document | Contents |
| --- | --- |
| [`AGENTS.md`](AGENTS.md) | Persistent agent instructions, constraints, workflow, validation, and reporting |
| [`docs/DESIGN.md`](docs/DESIGN.md) | Creative direction, locked color system, typography validation, grid, homepage sections, art direction, accessibility |
| [`docs/MOTION.md`](docs/MOTION.md) | Motion philosophy, sequence specifications, GSAP and Lenis plans, reduced motion, lifecycle, performance |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Verified environment, stack, dependency boundaries, routes, content models, testing, risks |

Read `AGENTS.md` before making changes.

---

## Checkpoint Roadmap

| Checkpoint | Scope | Status |
| --- | --- | --- |
| UNF-001 | Creative Direction | Conceptually complete |
| UNF-002 | Project Initialization & Design Specification | Current |
| UNF-003 | Motion Foundation | Not started |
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

Browser validation was performed during UNF-002 against the local development server: the checkpoint screen rendered, the document title resolved, and the console contained no application errors. This is not a performance or production-readiness claim.

No automated test framework is installed. No Lighthouse or Core Web Vitals measurement has been produced.

---

## License and Assets

No license file is present, and project code and original artwork have not been released under a license. Fonts are planned under the SIL Open Font License 1.1. Third-party media will require recorded licenses and releases. No production assets exist yet.

---

## Contact

UNFORM is fictional. There is no public contact address, deployment URL, or live inquiry channel.
