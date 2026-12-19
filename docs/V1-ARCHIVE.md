# UNFORM V1 archive

The earlier UNFORM studio site is preserved, not production. It lives on the
`archive/v1` branch at `d1b0019` and is outside the production entry point on
`main`, which serves Signal / Form (see the [release documentation](SIGNAL-FORM.md)).
The approved experimental checkpoint is preserved on `experiment/signal-form`.

This page records the V1 status that used to sit in the README. Detail lives in
the linked verification documents; checkpoints still need owner approval before
new work starts (see [AGENTS.md](../AGENTS.md)).

## V1 status at preservation

- **UNF-009, release readiness:** a production release candidate was prepared and
  verified on the production build, and committed locally. It was not deployed.
  Metadata, `robots.txt`, favicon, deep links, SPA fallback, static-asset access,
  and the gallery/marquee label-in-name fixes were verified in Chromium at
  1440×900 and 390×844. Lighthouse reported Accessibility 1.0, Best Practices
  1.0, and SEO 1.0 on `/` and `/work`. The owner still had to supply the
  production host, canonical domain, social preview image, and contact address.
  Evidence: [RELEASE-VERIFICATION.md](RELEASE-VERIFICATION.md).
- **UNF-008 / UNF-008R:** cinematic motion refinement, owner-approved and
  committed locally. Timing and easing: [MOTION.md](MOTION.md#unf-008r-timing-and-easing).
- **UNF-007V (PASS):** Selected Work with `/work` and `/work/:slug` routes on the
  native History API, the THINK. / MAKE. MOVE. capability accordion, the closing
  contact stage, the production MENU disclosure below 700px, cross-route section
  anchors, and the measured sticky-header offset. Six defects found in
  verification were fixed and re-verified. Evidence:
  [FUNCTIONAL-VERIFICATION.md](FUNCTIONAL-VERIFICATION.md).
- Earlier checkpoints: UNF-004A typography direction, UNF-004B production visual
  foundation, UNF-004V verification ([VISUAL-VERIFICATION.md](VISUAL-VERIFICATION.md)),
  and UNF-005A/005B signature hero ([HERO-SPEC.md](HERO-SPEC.md),
  [HERO-VERIFICATION.md](HERO-VERIFICATION.md)).

The V1 baseline source (`src/components/`, `src/pages/`, `src/router/`,
`src/content/`, `src/motion/`, `src/styles/`) remains in the repository. It is
not part of the production entry point, and the `/work` routes above do not
exist on `main`.

## Checkpoint roadmap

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
| UNF-006V | Independent Verification | PASS: static validation and the UNF-006V-R1 browser smoke test recorded in [IN-MOTION-VERIFICATION.md](IN-MOTION-VERIFICATION.md) |
| UNF-007A | Selected Work & Project Details | Implemented and browser-verified in UNF-007V |
| UNF-007B | Remaining Functional Experience | Implemented and browser-verified in UNF-007V |
| UNF-007V | Functional Experience Verification | PASS: browser checks, defect fixes, and static validation recorded in [FUNCTIONAL-VERIFICATION.md](FUNCTIONAL-VERIFICATION.md) |
| UNF-008 | Motion & Art Direction | Owner-approved; UNF-008 and UNF-008R implemented and committed |
| UNF-009 | QA & Release | Release candidate prepared and verified on the production build; awaiting owner host/domain configuration and deployment authorization |

## Verified environment (V1 baseline)

| Requirement | Verified value |
| --- | --- |
| Operating system | Windows 11 Pro |
| Shell | Windows PowerShell 5.1 |
| Node.js | 26.13.1 |
| npm | 11.20.0 |
| Git | 2.56.0.windows.4 |
| Package manager | npm only |

Vite 8 requires Node.js `^20.19.0 || >=22.12.0`. Use npm; do not introduce a
second lockfile.

## Reference prototypes

| File | Role | SHA-256 |
| --- | --- | --- |
| `references/UNFORM-prototype-v1.1.html` | Authoritative reference for the marquee, manifesto, IN MOTION campaign, selected work, capabilities, and closing | `D55E4986CD489CB2EEBD9B14B0E4DF20FD195C8F6631063176B3E24416EE240A` |
| `references/UNFORM-v1.1-plus-hero.html` | Authoritative reference for the revised hero | `5F06A808F8F66CD9E53DEE1DFF990B0672F1FEB2EA54678B85314BA474FE5E2F` |
| `references/UNFORM-v4-fullbleed-reference.html` | Authoritative IN MOTION geometry | `BEF4FA27A99CA52DACD1769FC2FF69708E8B349B602927DC9FC0DB164FE73AE0` |
| `unform-v4.1-dev.html` | Approved R2 homepage prototype | SHA-256 in [PROTOTYPE-REFERENCE.md](PROTOTYPE-REFERENCE.md) |
| `dev/prototype-v41/prototype.css` | Approved R2 prototype styles | SHA-256 in [PROTOTYPE-REFERENCE.md](PROTOTYPE-REFERENCE.md) |
| `dev/prototype-v41/prototype.js` | Approved R2 prototype behavior | SHA-256 in [PROTOTYPE-REFERENCE.md](PROTOTYPE-REFERENCE.md) |

Reference hierarchy, section inventory, and prototype-to-production mapping:
[PROTOTYPE-REFERENCE.md](PROTOTYPE-REFERENCE.md) and
[PROTOTYPE-V41-VERIFICATION.md](PROTOTYPE-V41-VERIFICATION.md). Do not edit the
reference files, and do not treat their inline JavaScript as production
architecture.

## Development-only harnesses

These serve from the Vite dev server only. They are excluded from the
production build and must not be treated as product pages:

- `/motion-dev.html` (add `?reduced=1` for simulated reduced motion)
- `/typography-dev.html` (UNF-004A specimen)
- `/foundation-dev.html` (UNF-004B specimen)
- `/unform-v4.1-dev.html` (approved V4.1-R2 prototype)

## Verification records

- UNF-003 motion foundation: [MOTION-VERIFICATION.md](MOTION-VERIFICATION.md)
- UNF-004 visual foundation: [VISUAL-VERIFICATION.md](VISUAL-VERIFICATION.md)
- UNF-005 signature hero: [HERO-VERIFICATION.md](HERO-VERIFICATION.md)
- UNF-006 IN MOTION: [IN-MOTION-VERIFICATION.md](IN-MOTION-VERIFICATION.md)
- UNF-007 functional experience: [FUNCTIONAL-VERIFICATION.md](FUNCTIONAL-VERIFICATION.md)
- UNF-009 release readiness: [RELEASE-VERIFICATION.md](RELEASE-VERIFICATION.md)
- Design system: [DESIGN.md](DESIGN.md) · Motion: [MOTION.md](MOTION.md) ·
  Architecture: [ARCHITECTURE.md](ARCHITECTURE.md)
