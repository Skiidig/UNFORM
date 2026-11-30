# V4.1-R2 Prototype Verification

| Field | Value |
| --- | --- |
| Checkpoint | UNF-006P-C, final prototype reference lock |
| Approval | UNF-006P, R1, and R2 owner-approved |
| Prototype | `/unform-v4.1-dev.html` (development-only) |
| Verified local URL | `http://127.0.0.1:5176/unform-v4.1-dev.html` (HTTP 200, 30 November 2026) |
| Verification browser | Chromium via Edge headless emulation and Codex in-app browser |

## Scope and provenance

UNF-006P established the homepage prototype, R1 refined it, and R2 corrected the IN MOTION geometry and removed Focus Mode and the marquee control. Historical UNF-006P and R1 verification details remain in their original records and source history. The browser results below are the R2 verification reported immediately before this reference-lock checkpoint. They were not rerun during UNF-006P-C.

## Reference and prototype integrity

| File | SHA-256 |
| --- | --- |
| `references/UNFORM-prototype-v1.1.html` | `D55E4986CD489CB2EEBD9B14B0E4DF20FD195C8F6631063176B3E24416EE240A` |
| `references/UNFORM-v1.1-plus-hero.html` | `5F06A808F8F66CD9E53DEE1DFF990B0672F1FEB2EA54678B85314BA474FE5E2F` |
| `references/UNFORM-v4-fullbleed-reference.html` | `BEF4FA27A99CA52DACD1769FC2FF69708E8B349B602927DC9FC0DB164FE73AE0` |
| `unform-v4.1-dev.html` | `7170CD3D089E49D0DEBF5C9A23630E6808006E5B723C41635BCDDDDF54E8E689` |
| `dev/prototype-v41/prototype.css` | `01B3E85306216E9E1944869D1F02725DE508DC5C0B13AB0FF51B216B938207EA` |
| `dev/prototype-v41/prototype.js` | `37B6F78C8A9B960DC6F5302303DC7A5A8E09CDB2AC33A852AB23C9AF15AE544F` |

The original V1.1 and V1.1+ HTML are immutable historical references. V4 full-bleed HTML is the geometry authority. The three R2 prototype files are frozen, owner-approved implementation references. The Vite production build consumes `index.html`; it does not include the prototype entry.

## R2 browser verification, reported results

- Nine progress positions, 0%, 23%, 25%, 50%, 61%, 69%, 75%, 91%, and 100%, matched the V4 reference renderer within floating-point precision. The 24 rectangle identities and coordinates remained consistent across all three synchronized palette plates.
- At desktop 1440 × 900 and mobile 390 × 844, 41 viewport samples found no uncovered blank region in the full-bleed canvas. Scroll reversal returned to the sampled positions.
- The R1 typography was unchanged in R2. Comparison covered monumental type, true italic MOTION, responsive safeguards, desktop crop, and diagonal wipe boundaries.
- Edge/Chromium console checks reported no application errors. The full-page sticky-region screenshot artifact was not a live blank-scroll defect.
- The project detail dialog remained independently keyboard-operable, and closing it restored focus to its trigger.
- The marquee followed bounded document-scroll movement and stayed still at rest. No Focus Mode, playback controls, pause button, form, or horizontal document overflow remained.
- Fresh-load reduced motion passed in Edge desktop and mobile emulation. Live switching from reduced motion back to full motion was intermittent under Edge mobile emulation. UNF-006B and UNF-006V must test live preference changes in both directions.

## Limitations

- Verification was Chromium-only. No physical device, Safari, Firefox, or screen-reader verification was performed.
- No formal performance trace or frame-rate claim was made.
- The contact address remains unconfirmed and must not be invented.
- The prototype is a visual and behavioral reference. Its implementation is not production architecture.
- Responsive scroll travel remains subject to production usability verification.

## Production checkpoints

| Checkpoint | Scope | Status |
| --- | --- | --- |
| UNF-006A | Integrate marquee, manifesto, and static IN MOTION composition using React and the existing design system | Awaiting explicit owner approval |
| UNF-006B | Implement scroll-linked choreography, geometry, typography, wipes, responsive behavior, and lifecycle using installed GSAP, ScrollTrigger, and Lenis | Awaiting explicit owner approval; must test live motion-preference switching |
| UNF-006V | Independently verify visual fidelity, scroll behavior, lifecycle, accessibility, live reduced-motion switching, and regression safety | Awaiting explicit owner approval; must test live motion-preference switching |
| UNF-007 | Selected Work, project details and routes, capabilities, closing, navigation, and remaining approved functionality; no forms or Focus Mode | Awaiting explicit owner approval |
| UNF-008 | Art Direction Polish | Not started |
| UNF-009 | QA & Release | Not started |
