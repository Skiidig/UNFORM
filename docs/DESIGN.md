# UNFORM Design Specification

| Field | Value |
| --- | --- |
| Project | UNFORM, fictional independent digital and creative studio |
| Checkpoint | UNF-006B, production kinetic choreography |
| Document status | Owner-approved design direction, implemented through IN MOTION |
| Authority | Owner decisions override this document; this document overrides generic skill advice |
| Last updated | 2026-11-30 |

This document separates three kinds of statement:

- **Owner-approved**: fixed by the owner, the checkpoint brief, or the approved reference. Do not change without explicit approval.
- **Proposal**: an engineering or design recommendation that still needs visual validation or owner sign-off.
- **Pending**: cannot be resolved without evidence or an owner decision.

The existing production hero and V1.1+ HTML govern the hero. The V4 full-bleed reference governs IN MOTION geometry. The approved V4.1-R2 prototype governs final homepage composition, typography, choreography, and interactions outside the hero. Original V1.1 governs content and identity where later approved decisions do not supersede it. This prototype approval does not claim production implementation. See `PROTOTYPE-REFERENCE.md` and `PROTOTYPE-V41-VERIFICATION.md`.

---

## 1. Creative Direction

**Owner-approved.**

UNFORM is a fictional independent digital and creative studio. Its public work is a set of self-initiated concept projects. The site is a premium, immersive, motion-first studio site with real navigable functionality, not an animation demo reel.

Direction: **Kinetic Brutalism × Swiss Editorial × Digital Avant-Garde**.

- Kinetic Brutalism supplies weight, blunt edges, oversized type, and physical presence.
- Swiss Editorial supplies the grid, hierarchy, restraint, and typographic discipline.
- Digital Avant-Garde supplies optical artwork, interruption, and controlled formal risk.

Tagline: **Form is temporary.**

Signature experience: **IN MOTION**.

Motion is a storytelling medium. It carries brand expression, editorial rhythm, and spatial continuity. It is not ambient decoration and not a collection of disconnected effects.

The site must not read as a SaaS dashboard, a generic agency template, an animation laboratory, or a motion tutorial.

---

## 2. Brand Identity

**Owner-approved.**

UNFORM behaves like a studio with a point of view: form is provisional, structure is deliberate, and the work keeps moving. The identity is carried by four things:

1. A monumental wordmark with broad, heavy letterforms.
2. A strict three-color system led by Royal Blue.
3. Sharp, asymmetric editorial composition on a visible grid.
4. Motion that reveals structure rather than decorating it.

The wordmark is the primary brand asset. It must remain recognizable at large scale and must not depend on condensed or artificially bolded letterforms.

---

## 3. Reference Hierarchy

1. Explicit owner decisions and the approved V4.1-R2 prototype for the final homepage outside the existing production hero.
2. The existing production hero and `references/UNFORM-v1.1-plus-hero.html` govern the hero.
3. `references/UNFORM-v4-fullbleed-reference.html` governs exact IN MOTION geometry.
4. Original V1.1 supplies content and identity where later approved decisions do not supersede it.
5. This document and the production architecture in `docs/ARCHITECTURE.md` govern visual and technical proposals.
6. Generic skill recommendations never override 1 through 5.

The reference files are recorded with checksums and extracted specifications in [`PROTOTYPE-REFERENCE.md`](PROTOTYPE-REFERENCE.md). The hero is specified in [`HERO-SPEC.md`](HERO-SPEC.md). The prototypes are visual and behavioral evidence, not production architecture. They must not be edited.

Google Stitch was evaluated and rejected. Do not use it, recreate the design through it, or substitute an unrelated direction.

**Pending:** production visual fidelity remains unverified because the approved homepage sections have not been implemented in production. Prototype geometry and typography comparisons are recorded in `PROTOTYPE-V41-VERIFICATION.md`; the approved production type system is recorded below.

---

## 4. Approved Visual Principles

**Owner-approved.**

- Monumental oversized typography.
- Heavy, broad, non-condensed letterforms.
- Asymmetric editorial compositions.
- Precise Swiss grid alignment.
- Experimental graphic artwork.
- Sharp edges.
- Strong hierarchy.
- Immersive scrolling.
- Purposeful motion.
- Premium brutalist craft.

The approved revised hero adds a rectilinear optical field with sharp-corner frames. It sits behind the wordmark and extends into the lower-right hero area. The field is not a rounded or isolated decorative object. See `HERO-SPEC.md`.

**Prohibited:**

- Generic AI-generated aesthetics.
- SaaS dashboard patterns.
- Generic card grids.
- Glassmorphism.
- Excessive rounded corners.
- Decorative gradients.
- Unnecessary shadows.
- Random visual effects.
- Animation without narrative purpose.
- Repetitive procedural artwork.
- Condensed display typography.
- Unapproved visual redesigns.

**Proposal:** border radius is `0` everywhere except where a native control requires its own geometry. Elevation is expressed with color fields and rules, not shadows. Transparency is limited to interaction states and decorative rules, not glass surfaces.

---

## 5. Locked Color System

**Owner-approved. Exactly three base colors.**

| Name | Token | Value | Role |
| --- | --- | --- | --- |
| Royal Blue | `--unf-royal-blue` | `#191970` | Primary brand, inverse surfaces, primary text on light fields |
| Nitro Orange | `--unf-nitro-orange` | `#FB5607` | Selective impact accent, accent fields, punctuation |
| Whiteout | `--unf-whiteout` | `#E9ECEF` | Primary light field, inverse text, breathing room |

No Blackstone, no pure black (`#000000`), no pure white (`#FFFFFF`), no additional base colors, no additional base tokens. Opacity variants of the three colors are permitted for states and decorative rules. They must not become a second palette.

Relative luminance measured during UNF-002: Royal Blue `0.0207`, Nitro Orange `0.2718`, Whiteout `0.8355`.

### 5.1 Semantic roles

All tokens live in `src/styles/tokens.css`. Surface contexts in `src/styles/layout.css` remap them per background so text, focus, muted, disabled, and selection stay accessible on all three fields.

| Role | Token | Value | Constraint |
| --- | --- | --- | --- |
| Default background | `--color-bg` | Whiteout | Body default |
| Inverse background | `--color-bg-inverse` | Royal Blue | Hero, capabilities, IN MOTION |
| Accent background | `--color-bg-accent` | Nitro Orange | Marquee, contact |
| Primary text on light | `--color-text` | Royal Blue | 12.52:1 |
| Primary text on dark | `--color-text-inverse` | Whiteout | 12.52:1 |
| Primary text on orange | `--color-text` | Royal Blue | 4.55:1, allowed |
| Muted text | `--color-text-muted` | Royal Blue at 72% | 5.78:1 on Whiteout |
| Muted text on dark | `--color-text-muted-inverse` | Whiteout at 72% | 7.05:1 on Royal Blue |
| Muted text on orange | resolves to `--color-text` | Royal Blue | 72% Royal Blue composited over orange measures ~3.4:1, below 4.5:1 for normal text, so orange surfaces carry no muted text |
| Disabled text | `--color-text-disabled` | Royal Blue at 40% | 2.37:1, disabled controls only |
| Disabled text on dark | `--color-text-disabled-inverse` | Whiteout at 40% | Disabled controls only |
| Accent graphic | `--color-accent` | Nitro Orange | Never the only indicator of meaning |
| Decorative border | `--color-border` | Royal Blue at 22% | 1.55:1, decoration only |
| Essential border | `--color-border-strong` | Royal Blue | 12.52:1 |
| Inverse decorative border | `--color-border-inverse` | Whiteout at 32% | Decoration only; reference nav rule |
| Inverse decorative border, strong | `--color-border-inverse-strong` | Whiteout at 60% | Decoration only; reference hero footer rule |
| Focus on light | `--color-focus` | Royal Blue | 12.52:1 |
| Focus on dark | `--color-focus-inverse` | Whiteout | 12.52:1 |
| Focus accent on dark | `--color-focus-accent` | Nitro Orange | 4.55:1 on Royal Blue |
| Focus on orange | resolves to Royal Blue inside `.u-surface--orange` | 4.55:1 | Never Whiteout (2.75:1) or orange-on-orange |
| Selection background | `--color-selection-bg` | Royal Blue | Paired with Whiteout text |
| Selection text | `--color-selection-text` | Whiteout | 12.52:1 |
| Surface color for hover inversion | `--surface-bg` | the current surface background | Used by outlined buttons to flip text on hover |

### 5.2 Measured contrast

Ratios use the WCAG 2.x relative luminance formula.

| Foreground | Background | Ratio | Normal text (4.5:1) | Large text (3:1) | UI boundary (3:1) |
| --- | --- | --- | --- | --- | --- |
| Whiteout | Royal Blue | **12.52:1** | Pass | Pass | Pass |
| Royal Blue | Whiteout | **12.52:1** | Pass | Pass | Pass |
| Nitro Orange | Royal Blue | **4.55:1** | Pass, narrow margin | Pass | Pass |
| Royal Blue | Nitro Orange | **4.55:1** | Pass, narrow margin | Pass | Pass |
| Whiteout | Nitro Orange | **2.75:1** | Fail | Fail | Fail |
| Nitro Orange | Whiteout | **2.75:1** | Fail | Fail | Fail |

### 5.3 Color rules

- **Whiteout text on Nitro Orange is banned.** Section G and the marquee use Royal Blue text on orange.
- **Nitro Orange on Whiteout is banned for text and for essential UI boundaries.** At 2.75:1 it fails both 4.5:1 and 3:1. Use it for non-essential graphic accents only, never as the sole indicator of state, focus, or structure.
- **Nitro Orange on Royal Blue is allowed** at 4.55:1. Treat the margin as narrow: use it for display, labels at 16px or larger, rules, and graphic accents. Do not set long-form body copy in orange on blue.
- **Royal Blue on Nitro Orange is the required text pairing** for orange sections. 4.55:1 passes normal text, but small thin type still needs care.
- **Focus indicators never use orange on Whiteout.** Use Royal Blue on Whiteout, Whiteout on Royal Blue, or Royal Blue on Nitro Orange. All three clear 3:1.
- **Disabled states** use 40% Royal Blue plus a non-color cue (`aria-disabled`, no pointer affordance). Disabled text is exempt from 1.4.3 but must remain identifiable. `disabled` removes a control from the tab order; `aria-disabled` keeps it focusable so assistive technology can report the state, so the owning handler must ignore activation when the attribute is set. CSS alone does not block pointer or keyboard activation.
- **Selection** uses Royal Blue background with Whiteout text.
- **Hover** must not rely on color alone. Pair color with underline thickness, rule position, fill, or transform.
- **Borders that carry meaning** (input boundaries, active tab markers, dividers that separate interactive regions) use solid Royal Blue or Whiteout, not the 22% decorative token.

### 5.4 Interaction states

| State | Light field | Dark field | Orange field |
| --- | --- | --- | --- |
| Default link | Royal Blue, 1px underline | Whiteout, 1px underline | Royal Blue, 1px underline |
| Hover | Royal Blue, 2px underline plus offset | Whiteout, 2px underline plus offset | Royal Blue, 2px underline plus offset |
| Active | Royal Blue fill, Whiteout text | Whiteout fill, Royal Blue text | Royal Blue fill, Whiteout text |
| Focus visible | 2px Royal Blue outline, 3px offset | 2px Whiteout outline, 3px offset | 2px Royal Blue outline, 3px offset |
| Disabled | 40% Royal Blue, no hover | 40% Whiteout, no hover | 40% Royal Blue, no hover |

Orange may appear inside hover and active treatments as a secondary accent, never as the only state signal.

---

## 6. Typography

### 6.1 Status

**Approved and implemented.** The owner reviewed the UNF-004A specimen and approved the recommended typography direction. UNF-004B implemented it: `src/styles/fonts.css` declares the production faces, `src/styles/tokens.css` carries the approved scale, and `src/styles/primitives.css` implements the roles. The specimens live at `/typography-dev.html` (UNF-004A, comparison evidence) and `/foundation-dev.html` (UNF-004B, production foundation).

Two measurement clarifications supersede earlier records:

- The previously documented **91.8%** figure describes the measured **h1 block-box** relationship in the reference, not the rendered glyph run. The measured reference **glyph run** is approximately **95.68% of the container** in the tested environment. The 91.8% value remains the correct description of the box measurement and of the calibration target recorded in the specimen data.
- The rendered reference font metrics strongly match **Arial Black** in the tested Chromium/Windows environment. This identification is **metric-derived** (canvas measurement and weight-resolution evidence); it was not confirmed through direct CDP platform-font inspection. Platform-specific measurements are not universal browser behavior.

### 6.2 Approved production system

| Role | Family | Weight | Status |
| --- | --- | --- | --- |
| Wordmark, monumental display | Archivo Black | 400 (intrinsic black) | Approved, shipped |
| Editorial headings | Archivo | 900 monumental, 800 secondary | Approved, shipped |
| Selective kinetic italic | Archivo Italic | 900 italic (true italic asset) | Approved, shipped; no consumer until UNF-005/006 |
| Body copy | Arial, Helvetica, sans-serif | 400 (system stack) | Approved, shipped |
| Navigation, indices, labels | IBM Plex Mono | 400 | Approved, shipped |
| Body strong candidate | Space Grotesk | 400–500 | **Not shipped.** Development candidate only |
| Mono 500 | IBM Plex Mono | 500 | **Not shipped.** No approved component requires it |

Rules in force:

- Archivo Black is used at its declared weight 400. Never apply synthetic bold.
- Never use a synthetic oblique; the kinetic accent is the true italic face.
- Do not use Barlow Condensed or any narrow display face.
- Do not introduce Space Grotesk into production.
- Font binaries live in `public/fonts/` with SIL OFL 1.1 texts; see `public/fonts/README.md`.

### 6.3 Implemented scale (approved reference baselines)

The tokens live in `src/styles/tokens.css`. The cqw terms resolve against the `.u-page` container.

| Role | Token group | Size | Weight | Tracking | Line height |
| --- | --- | --- | --- | --- | --- |
| Wordmark | `--type-wordmark-*` | `clamp(50px, 21cqw, 440px)` | 400 (Archivo Black) | −0.095em | 0.76 |
| Closing display | `--type-display-xl-*` | `clamp(54px, 16cqw, 115px)` | 900 | −0.09em | 0.79 |
| Selected work / capabilities | `--type-display-lg-*` | `clamp(37px, 10cqw, 74px)` | 900 | −0.08em | 0.85 |
| Manifesto | `--type-display-md-*` | `clamp(32px, 9.3cqw, 80px)` | 900 | −0.075em | 0.94 |
| Service heading | `--type-service-*` | `clamp(20px, 5.5cqw, 40px)` | 800 | −0.045em | default |
| Kinetic accent | `--type-kinetic-*` | `clamp(50px, 15cqw, 115px)` | 900 italic | −0.09em | 0.77 |
| Hero body | `--type-body-hero-*` | `clamp(12px, 1.2cqw, 17px)` | 400 (Arial) | 0 | 1.5, max-width 310px |
| Editorial support copy | `--type-body-copy-*` | 13px | 400 (Arial) | 0 | 1.65 |
| Micro label | `--type-micro-*` | 10px | 400 (Plex Mono) | 0.04em | 1.5 |

The declared reference values (weight 1000 in the prototypes) map to Archivo 900 in production; the brief-approved scales above carry weight 900 explicitly. The hero wordmark baseline is approved for UNF-005; the production hero does not exist yet.

**Word-spacing correction.** Archivo's space glyph measures 0.18em against Arial's 0.278em, so at display tracking the word gap rendered at roughly half the reference width (about 8px versus 16px at an 80px manifesto), and multi-word headings read as merged. Display roles carry `word-spacing: 0.1em`, which restores the reference's rendered word rhythm (measured 16.02px versus the Arial reference's ~16.2px at the tested manifesto size) without touching the approved size, weight, tracking, or line-height. The same correction will apply to the UNF-005 tagline role.

**Lockup-width direction.** The wordmark is governed by lockup width, not cap-height calibration. Archivo Black at the approved baseline measures a glyph run of **95.68% of the container at 1440, 1024, 768, 390, and 320 CSS pixels** in the tested environment — matching the reference glyph-run measurement exactly. Archivo Black renders caps approximately **4.35% shorter** than the measured reference face at the same size; this difference is documented and accepted, and no `scaleX`, glyph compression, or extreme tracking is used to compensate. The lockup carries the reference's −1% inline bleed and must not be clipped (UNF-005 acceptance).

Known accessibility constraint: the hero body baseline floors at 12px, below the 16px body-text guidance. It is a reference-derived owner-approved baseline; keep long-form reading copy at larger sizes and revisit with the owner if the hero copy proves hard to read on small devices.

### 6.4 Validation record

The section 6.4 procedure from the UNF-002R specification was executed in UNF-004A through the isolated specimen (`/typography-dev.html`) against both approved references, at 1440, 1024, 768, 390, and 320 CSS pixels, with live canvas and DOM measurement of the rendered reference. The owner approved the recommended direction afterward. UNF-004V then re-measured the implemented production foundation at the same five widths and checked font loading in browser network logs; the results are in [`VISUAL-VERIFICATION.md`](VISUAL-VERIFICATION.md). Loading behavior on a production network profile, real browser-zoom reflow of the hero, and real-device rendering remain evidence gates for UNF-005.

### 6.5 Loading, licensing, and sourcing — implemented

- Self-hosted WOFF2 in `public/fonts/`, served same-origin. No runtime font CDN, no npm font packages.
- Source: official Google Fonts WOFF2 distributions (`fonts.gstatic.com`), fetched 2026-11-29 in UNF-004A and verified in the specimen. No mirrors, no unverified binaries.
- Licensing: SIL OFL 1.1. `Archivo-OFL.txt`, `ArchivoBlack-OFL.txt`, and `IBMPlexMono-OFL.txt` ship beside the files; `public/fonts/README.md` records the source, date, and file roles.
- Every face is `unicode-range`-gated: a file is fetched only when rendered text needs it. Latin-ext subsets and the italic faces are declared but never requested by the current routes.
- Only `archivo-black-latin.woff2` (the primary display face) is preloaded from `index.html`.
- `font-display: block` for the display faces (a monumental-lockup FOUT would reflow severely); `swap` for the 10px mono labels where the fallback shift is negligible; body copy is system Arial and never waits.
- Measured initial-route payload: three files, 66.6 KB (archivo-black-latin 18,604 B + plex-mono-400-latin 14,648 B + archivo-var-latin 34,928 B). The symbol subset (1,376 B) joins only when ↗ or ∞ renders. Total stored production assets (9 files, ~223 KB) are distinct from the initial-route network payload.
- Punctuation and symbols: ↗ (U+2197) and ∞ (U+221E) ship in a 1.4 KB Plex Mono subset. ↑ (U+2191) is not covered and renders through the platform mono fallback until a shipped component needs it.
- Metric-compatible `size-adjust` fallbacks are a deferred refinement; with `font-display: block` the display fallback renders only on failure, and CLS is to be measured in UNF-005 rather than assumed.
- `font-display: block` deliberately trades an invisible-text window (up to ~3s, short on the tested local origin) for no FOUT reflow of the monumental lockup. The editorial Archivo face is not preloaded; if UNF-005 shows a visible blank on a slow connection, preloading it or revisiting the policy is an UNF-005 decision.
- UNF-004V verified the loading behavior in browser network logs: the initial route requests exactly the three latin files above; the italic faces and every latin-ext subset stay unloaded until rendered text needs them; the symbol subset joins only for ↗/∞. The foundation specimen renders the kinetic italic and therefore requests the italic latin file, which the production entry does not.
- UNF-004V correction: the mono button primitive declared `font-weight: 700` while only IBM Plex Mono 400 ships, so the browser synthesised a bold face (measured 40% more ink at identical advance widths). `primitives.css` now uses the approved 400 and carries emphasis through the filled surface, 10px size, and tracking. No other role requests a weight the shipped faces cannot provide.
- Full verification evidence, including the 95.68% glyph-run measurement, the 68,180-byte initial payload, and the checks that could not be run, is recorded in [`VISUAL-VERIFICATION.md`](VISUAL-VERIFICATION.md).

---

## 7. Grid, Spacing, and Composition

**Implemented as a foundation in UNF-004B; column counts remain a proposal.**

Implemented in `src/styles/layout.css` and `src/styles/tokens.css`:

- Site gutter: `--gutter: 5%`, the reference outer padding. `.u-section` applies it with 36px block padding (35px where the reference specifies it for `.work`/`.services`).
- Editorial divider and index row: `.u-sectiontop` (strong rule, facing micro labels).
- Responsive typography container: `.u-page` (`container-type: inline-size`). cqw tokens resolve against it; with a classic scrollbar the page width already excludes the scrollbar, so cqw tracks the visible width.
- Breakpoints: content-driven container queries at 700px and 420px, matching the approved references.
- Sticky-header offset: `--nav-height: 58px` plus `scroll-padding-top` on `html`.
- Clipping boundary: `.u-clip` (overflow hidden with isolation) for sections whose artwork bleeds past an edge. Never used to conceal layout defects, and never applied as a global `overflow-x: hidden`.
- Document scrolling only; the prototype's `100dvh` inner scroll container is not reproduced.

Proposal, pending section-level validation: 12 columns desktop / 8 tablet / 4 mobile, the 8px baseline spacing scale, and asymmetric column spans such as 7/5, 8/4, 9/3. The references do not implement a 12-column grid, and no production section exists yet; introduce columns when the first real section needs them. The references use 5% outer padding, a 10px gallery gap, 4:3 covers, and content-driven container queries at 700px and 420px.

Composition rules unchanged: full-bleed color fields with an inner grid, no centered card wrapper, text on the grid with deliberate artwork bleed, sharp edges, 1px rules, and structural negative space.

---

## 8. Responsive Strategy

**Proposal.**

- Mobile-first CSS. Breakpoints are content-driven. The prototypes use container queries at 700px and 420px; production breakpoints remain provisional at 480, 768, 1024, 1280, and 1600 CSS pixels.
- Fluid type uses `clamp()` with a minimum that never drops below 16px for body copy.
- Avoid viewport-width-only sizing. Pair `vw` with a minimum and maximum. The hero uses container-relative `cqw`; production preserves the reference lockup proportion through the `.u-page` container rather than copying a viewport unit blindly.
- Use `dvh` for full-viewport sections with a `vh` fallback. Do not reproduce the prototype's `100dvh` inner scroll container; production uses document scroll.
- Horizontal galleries become vertical editorial lists or a native scroll region with visible controls on small screens.
- Pinned sequences are disabled or shortened on mobile. No scroll hijacking at any width.
- Respect safe-area insets on notched devices.
- Support 320px reflow and 400% zoom without loss of content or function. The hero wordmark uses `white-space: nowrap`; test it explicitly at high zoom.
- Test on a mid-range Android device, not only a desktop browser at mobile width.

---

## 9. Approved Homepage Sequence

**Owner-approved order and content.** Layout details are proposals unless noted.

### A. Navigation and Hero

**Owner-approved reference: V1.1+.** The composition is specified in [`HERO-SPEC.md`](HERO-SPEC.md).

**Implemented.** UNF-005A shipped the static composition; UNF-005B added the approved opening sequence and the FORM / DEFORM / REFORM scroll transformation.

- Royal Blue background.
- Monumental Whiteout `UNFORM` wordmark with a Nitro Orange period.
- Integrated rectilinear optical field: 19 sharp-corner frames, four Nitro Orange accents, fifteen Whiteout secondary strokes. The field passes behind the right side of the wordmark and extends into the lower-right hero area. It is not an isolated decorative object.
- Tagline: **FORM IS TEMPORARY.**
- Supporting copy: **Independent creative practice at the intersection of design and digital expression.**
- Editorial metadata: **INDEPENDENT DIGITAL STUDIO / DESIGN / CULTURE / TECHNOLOGY** and **AVAILABLE FOR THE UNEXPECTED. / VOL. 001 — CONCEPT.**
- Circular Nitro Orange campaign CTA with a Royal Blue arrow.
- Scroll invitation and lower editorial divider: **SCROLL TO EXPERIENCE** and **01 / ∞.**
- Solid Royal Blue navigation with the reference labels **WORK**, **STUDIO**, **IN MOTION**, and **LET'S TALK ↗**.

Header destinations are implemented. WORK opens the `/work` route; STUDIO, IN MOTION, and LET'S TALK resolve to `#studio`, `#in-motion`, and `#contact` through the router, from any route. Project detail destinations are `/work/:slug` pages.

**Wordmark mask correction (UNF-005A).** The reference wraps the wordmark in `.wordmask` with `overflow: hidden` for the opening reveal, and sizes that block to the h1 box (about 91.8% of the page) while the glyph run measures about 95.68%. The consequence in the reference source is that the trailing Nitro Orange period is clipped: at 1440 the period span occupies 1364.4–1436.4 and the mask ends at 1371.4, so roughly 7 px of a 72 px advance is painted. Production sizes the mask to the lockup (`width: max-content`), which keeps the vertical clip boundary that UNF-005B needs, restores the approved 95.68% run, and makes the period visible at every tested width — the property UNF-004V verified and HERO-SPEC acceptance criterion 1 requires. The run still ends inside the page edge (3.1 px at 1440, 0.6 px at 320), so the composition is otherwise unchanged.

The approved R2 prototype includes a mobile navigation disclosure with section links, an expanded state, and Escape-to-close behavior. UNF-007B integrates it: below 700px the section labels collapse into a MENU control whose `aria-expanded`/`aria-controls` describe the panel, Escape closes it and returns focus to the toggle, activating a destination closes it, and crossing back above the breakpoint closes it. The panel repeats the same four destinations with their index. All four header destinations are live: WORK is the `/work` route link; STUDIO, IN MOTION and LET'S TALK are `/#section` links resolved by the router (see `ARCHITECTURE.md` §6.8).

The header height is measured, not assumed. A ResizeObserver on the header writes the rendered height to `--header-offset`, which drives `scroll-padding-top` and every anchor offset; `--nav-height` (58px) stays the approved hero/closing baseline and is not overwritten.

**Wordmark clearance refinement (owner-approved, UNF-005B).** The lockup now renders at `clamp(50px, 20.6cqw, 440px)` in the hero — a 1.9% reduction from the reference's 21cqw that moves the Nitro Orange period from about 0.2% to about 2% clearance at the right edge. Measured: 38.9px at 1920, 29.1px at 1440, 20.6px at 1024, 15.4px at 768, 7.6px at 390, 6.2px at 320. The glyph run holds 93.86% of the page at every width, the mask still clips nothing horizontally, and no width produces document overflow. Family, weight, tracking, leading, left alignment, and the −1% inline bleed are unchanged, as are the artwork geometry, navigation, and supporting layout. The `--type-wordmark-size` token keeps the 21cqw reference baseline so the foundation specimens continue to document the measured reference.

**Hero choreography (UNF-005B).** The resolved composition remains the CSS default; the opening and the scroll transformation are enhancements owned by the hero's scoped GSAP context. Opening: field master 1.3s, per-frame 0.92s at 14ms stagger, glyphs 0.70s at 62ms stagger from 130ms, copy 0.46s from 850ms, total 1.31s. Scroll: `p = scrollTop / (heroHeight * 0.85)`, reversible, unpinned, no idle motion. Reduced motion renders the static composition with no timeline, no trigger, and no Lenis instance. Detail and measurement records live in `MOTION.md` M-01/M-02.

**Verified (UNF-005V).** The resolved composition, glyph run (93.86%), right clearance (2.02–2.04%), visible period, opening order, scroll mapping, reverse restoration, reduced-motion transitions, controlled failure recovery, and responsive composition at 1920, 1440, 1024, 768, 390, and 320 were measured in the browser. Evidence and remaining limitations are in [`HERO-VERIFICATION.md`](HERO-VERIFICATION.md). The resolved hero did not change during verification; the only correction was the deferred-start failure guard recorded there.

The artwork, opening, scroll transformation, reduced-motion composition, and acceptance criteria are in `HERO-SPEC.md`. This document does not duplicate them.

### B. Marquee

- Nitro Orange background.
- Copy: **NOTHING STANDS STILL ✳ BEYOND CONVENTION**, repeated for a seamless loop.
- Text must be Royal Blue. Whiteout on orange fails contrast.
- The prototype uses a `26px`, weight 1000 line at `-0.04em` tracking, animated over 18 seconds with a linear `translateX(-50%)` loop.
- R2 records the earlier scroll-driven treatment. UNF-008 uses a constant-speed autonomous loop, with pause and resume integrated into the strip. See [`MOTION.md`](MOTION.md).
- Under reduced motion, present both phrases as static, readable text.

### C. Studio Manifesto

- Whiteout background.
- Royal Blue typography.
- Copy: **WE DON'T FOLLOW FORM. WE REDEFINE IT.** with an editorial line break and a Nitro Orange underline on the third line.
- Treat the statement as an editorial composition with deliberate line breaks and scale contrast.
- The prototype reveals the statement from 25px below with a 0.65s opacity and transform transition when it enters view.

### D. IN MOTION

- Signature immersive digital campaign.
- Royal Blue and Nitro Orange composition.
- Display: **IN / MOTION.** with the second line in italic Nitro Orange.
- Campaign copy: **NOTHING STANDS STILL.** plus the caption **FORM / ENERGY / TRANSFORMATION.**
- Orange may be a field or a large graphic. Any text on orange is Royal Blue.
- A single continuous full-bleed canvas is the experience. No entry control, separate Focus Mode, or playback route exists.
- The V4 reference governs 24 persistent rectangles and their responsive nested formation, expansion, horizontal fragmentation, and ordered 6×4 reconstruction. Palette plates share geometry. Preserve sharp diagonal wipes and monumental kinetic typography.
- Scroll travel is 225svh desktop, 200svh at widths ≤700px, and 180svh at widths ≤480px, subject to production usability verification. Pointer response is subtle and scroll choreography reversible.
- Desktop type cropping is intentional; responsive protections prevent document overflow. Production uses existing motion infrastructure.

### E. Selected Work

- Whiteout background.
- Editorial horizontal project gallery.
- Projects and disciplines:
  - **IN MOTION** — Digital Campaign / 001.
  - **COUNTERFORM** — Visual Identity / 002.
  - **NOISE** — Art Direction / 003.
- Individual case study routes at `/work/:slug`.
- The prototype uses a native horizontal snap track, `75%` project widths (`87%` at 420px), 4:3 covers, and previous/next buttons that move `75%` of the visible width. It opens project details in a modal.
- Production provides real links, previous and next controls, keyboard access, visible progress, and a non-horizontal fallback.

### F. Capabilities

- Royal Blue background.
- Heading: **THINK. / MAKE. MOVE.** with the third line in Nitro Orange.
- Items (R2): **Creative Direction**, **Digital Experiences**, **Visual Identity**, **Motion & Interaction**.
- Item 01 is open on load; opening another closes it, and clicking the open item closes every panel (R2 behavior).
- Accessible interactive accordion with `aria-expanded`, `aria-controls`, a labelled region, and native button activation.
- Whiteout text. Orange marks the active affordance (name on hover, trigger sign, discipline list) but is never the only state signal: `aria-expanded`, the panel's visibility and the sign's rotation all carry the state.
- The production panel uses the R2 `grid-template-rows: 0fr → 1fr` transition (320ms); the global reduced-motion reset makes it an instant state change. Panel content is real text in the DOM at all times.

### G. Contact and Closing

- Nitro Orange background.
- Royal Blue typography.
- Copy: **LET'S UNFORM IT.** with R2 line breaks; supporting copy **Have something in mind? Let's give it a different form.**
- The section is a full-viewport stage under the sticky header (`calc(100svh - var(--nav-height))`) with the title centered in the stage.
- The contact block is the approved non-interactive placeholder, reproduced exactly: `role="note"`, **GET IN TOUCH ↗** over **CONTACT ADDRESS TO BE CONFIRMED**. It is not a link, has no handler, and is not a button. No email address is invented; no form, submission, validation, collection, or simulated success state may be added.
- Header LET'S TALK navigates to this section from any route.
- Footer: **UNFORM.** wordmark, **INDEPENDENT CREATIVE CONCEPT.**, and a **BACK TO TOP** action that uses the shared scroll runtime with a native fallback and jumps instantly under reduced motion.
- Whiteout text on orange is prohibited. The orange surface remaps text and borders to Royal Blue, so focus rings and the placeholder border stay at 4.55:1.

---

## 10. Project Art Direction

**Owner-approved direction. Covers are implemented as declarative SVG in UNF-007A (`src/components/work/ProjectArtwork.tsx`); photography and motion assets are not produced.**

Each project needs a distinct visual identity inside the UNFORM system. Do not reuse the same procedural geometry across sections.

### 10.1 UNFORM

- Abstract optical geometry.
- The signature hero field is a rectilinear optical stack: 19 nested sharp-corner frames, four Nitro Orange accents, fifteen Whiteout secondary strokes. See `HERO-SPEC.md`.
- A signature graphic form with spatial tension.
- Editorial composition and brand-level consistency.
- Royal Blue and Whiteout dominate. Nitro Orange appears as punctuation or a registration mark.
- Avoid generic blobs, random particles, generative wallpaper, and rounded frame stacks.

### 10.2 IN MOTION

- Human movement.
- Duotone photography.
- Motion blur.
- Kinetic typography.
- Directional energy.
- Duotone uses Royal Blue and Nitro Orange. Human imagery requires model releases and clear licensing.
- Avoid fabricated athletes, events, clients, or campaign results.

### 10.3 COUNTERFORM

- Negative space.
- Modular grids.
- Graphic identity.
- Figure-ground relationships.
- Deliberate structural contrast.
- Build from type, cutouts, and grid systems rather than photography.
- Avoid the same optical circles used by UNFORM.

### 10.4 NOISE

- Typographic interference.
- Halftone.
- Distortion.
- Controlled visual chaos.
- Experimental editorial compositions.
- Density must be composed, not randomly generated.
- Avoid flicker or rapid high-contrast alternation that could trigger photosensitive reactions. Keep any flashing below three flashes per second and provide a static alternative.

### 10.5 Distinctness check

| Project | Primary material | Signature move | Must not reuse |
| --- | --- | --- | --- |
| UNFORM | Rectilinear optical field | Nested sharp-corner frames | Halftone noise fields, duotone bodies |
| IN MOTION | Duotone human photography | Motion blur and directional type | Modular negative-space grids |
| COUNTERFORM | Negative space and grid | Figure-ground cutouts | Photographic blur, halftone interference |
| NOISE | Typographic interference | Halftone and distortion | Clean optical geometry, quiet negative space |

---

## 11. Asset Production and Optimization

**Proposal.** No production assets are created in UNF-002R.

| Category | Format | Target | Licensing |
| --- | --- | --- | --- |
| Vector artwork | SVG, optimized with SVGO | Under 50KB per composition | Original work |
| Photography | AVIF and WebP, JPEG fallback | Hero under 250KB at 2x | Licensed or commissioned, with releases |
| Video | MP4 H.264 and WebM VP9/AV1 | Under 6MB per loop | Licensed or commissioned, with releases |
| Poster frames | AVIF/WebP | Under 150KB | Same as source video |
| Fonts | WOFF2 | 120KB total initial | OFL-1.1 |
| Open Graph images | PNG or JPEG, 1200×630 | Under 300KB | Derived from original artwork |
| Icons | Inline SVG | Under 2KB each | Original or properly licensed |

Rules:

- Never fabricate clients, awards, testimonials, business statistics, or commercial results. All projects are concept works.
- Record source, license, author, date, and restrictions for every third-party asset.
- Optimize SVG by hand or with SVGO. Remove metadata, hidden layers, and embedded raster images.
- Serve responsive images with `srcset` and `sizes`. Reserve width and height to prevent layout shift.
- Preload only the LCP image. Lazy-load below-the-fold media.
- Use `preload="none"` and a poster for video. Do not autoplay with sound.
- Keep a single source of truth for asset paths in the content modules.

Production workflow: brief, reference review, sketch, vector or photo production, internal critique, license record, export, optimization, integration, accessibility and performance QA.

---

## 12. Interaction Design

**Proposal.**

- Links are real anchors. Buttons are real buttons. Do not attach click handlers to `div` elements. R2 uses anchors for section navigation and buttons for disclosures; production routes and anchors must retain meaningful URLs.
- Hover is never the only way to discover or operate something.
- Focus is always visible and never obscured by sticky navigation, overlays, or pinned sections. Use `scroll-padding-top` equal to the header height.
- Mobile navigation: the approved R2 prototype provides a disclosure menu for section links. Production must preserve its destinations, expanded state, and Escape-to-close behavior.
- Accordion: one trigger per capability, `aria-expanded`, `aria-controls`, a region labelled by the trigger. Enter and Space toggle. Arrow keys are optional; if implemented, follow the disclosure pattern.
- Gallery: native horizontal scrolling with visible previous and next buttons, keyboard arrow support, and a progress indicator. Dragging is optional and never the only method. Provide a vertical fallback under reduced motion or narrow viewports.
- Marquee: one constant-speed loop over the measured repeat, with the whole strip as a keyboard-operable pause/resume toggle. It suspends while offscreen or hidden. Reduced motion shows static readable text.
- Project details: name each dialog from its heading, move focus in on open, close on Escape, and restore focus. Preserve their independent accessibility behavior.
- IN MOTION: continuous homepage canvas with static reduced-motion equivalent. No Focus Mode or playback controls.
- Contact: no form, inquiry modal, submission, or data collection. The closing CTA is the contact surface; the address remains unconfirmed.
- Custom cursors, sound, and theme switching are not approved.
- Route transitions never block access to content. If motion fails, navigation still works.

The full prototype interaction inventory is in [`PROTOTYPE-REFERENCE.md`](PROTOTYPE-REFERENCE.md) section 5.

---

## 13. Accessibility Requirements

Target **WCAG 2.2 AA** where applicable.

### Structure and semantics

- One `main` landmark per page. Header, navigation, main, and footer landmarks are labelled where repeated.
- Heading hierarchy follows document structure. Do not choose heading levels for visual size.
- Every page has a unique, descriptive `title`.
- A skip link precedes repeated navigation.
- Lists, definition lists, and tables are marked up as such.

### Keyboard and focus

- Every interactive element is reachable and operable by keyboard in visual order.
- Focus indicators meet 3:1 against adjacent colors and are at least 2 CSS pixels thick.
- Focus is not fully obscured by sticky or pinned content (2.4.11).
- Target size is at least 24×24 CSS pixels, with 44×44 preferred for primary controls (2.5.8).
- Any drag interaction has a single-pointer alternative (2.5.7).
- Route changes move focus to the new page heading or main region and announce the change politely.
- The approved R2 mobile header exposes section destinations through a disclosure menu. Production must retain its accessible toggle and Escape-to-close behavior.

### Motion and media

- `prefers-reduced-motion: reduce` removes non-essential motion and provides static equivalents.
- No content or functionality depends on animation completing.
- No autonomous long-running motion beyond the pausable marquee loop, which suspends itself offscreen and when the document is hidden.
- No content flashes more than three times per second (2.3.1).
- IN MOTION stays on the homepage and has a static reduced-motion presentation.

### Text and reflow

- Body text is at least 16px at default zoom.
- Text survives 200% zoom and 400% reflow at 320px without loss of content.
- Text spacing overrides do not clip content (1.4.12).
- Line length stays within a readable measure.
- Color is never the only carrier of meaning.
- The hero wordmark is a fixed `nowrap` lockup. Test it at 200% zoom and 400% reflow; provide a documented fallback if it cannot fit.

### Known constraints

- Nitro Orange on Whiteout fails contrast and is limited to non-essential graphics.
- Whiteout on Nitro Orange fails contrast and is prohibited for text.
- Royal Blue on Nitro Orange passes at 4.55:1 with little margin, so small text on orange needs generous size and weight.
- Live reduced/full-motion preference switching is a mandatory production regression check in UNF-006B and UNF-006V.
- A Whiteout focus ring around a Royal Blue control on the Nitro Orange closing field falls to 2.75:1. Use Royal Blue for focus on orange fields.
- The hero's decorative SVG must be hidden from assistive technology; the h1 must expose `UNFORM.` once.
- The hero field can overlap the tagline corner at 320px. The text is stacked above the field, but the corner needs a visual check in UNF-005.

---

## 14. Design Anti-Patterns

- Condensed display type or artificially bolded Archivo Black.
- Pure black or pure white.
- Additional brand colors, including tints that read as a new palette.
- Glass panels, blur, or translucent cards.
- Rounded card grids.
- Drop shadows used as decoration.
- Gradient washes or glow effects.
- Stock SaaS hero layouts.
- Autoplaying video with sound.
- Scroll hijacking or wheel interception.
- Loading screens that delay access to content.
- Repeated entrance animations on every section.
- Decorative motion with no narrative job.
- Hover-only controls.
- Removing focus outlines.
- Whiteout text on Nitro Orange.
- Orange text on Whiteout.
- Fabricated clients, awards, testimonials, or metrics.

---

## 15. Decisions Requiring Validation or Approval

| Decision | Status | Needed |
| --- | --- | --- |
| V1.1 and V1.1+ reference files | Resolved | Present in `references/`; checksums in `PROTOTYPE-REFERENCE.md` |
| Revised hero composition | Approved and implemented | Existing production hero and V1.1+; unchanged by UNF-006P |
| Non-hero composition, geometry, choreography, and interactions | Owner-approved prototype reference | Implemented through the closing section (UNF-006B, UNF-007A, UNF-007B) and browser-verified in UNF-007V (`FUNCTIONAL-VERIFICATION.md`) |
| Final font families and weights | **Resolved in UNF-004A/004B** | Owner-approved specimen; implemented in `fonts.css` |
| Display sizes, tracking, line heights | **Resolved in UNF-004B** | Approved baselines implemented as tokens in `tokens.css` |
| Word-spacing correction on display roles | Implemented, owner review available | 0.1em; compensates Archivo's narrower space glyph against the reference rendering |
| Grid columns, gutters, margins | Gutter and section container implemented; column counts still proposal | Layout comparison when the first sections ship |
| Navigation labels and order | Recorded from V1.1+ | Implemented: WORK is the `/work` route, STUDIO, IN MOTION, and the closing contact section are section anchors |
| Production mobile navigation integration | Implemented in UNF-007B | MENU disclosure below 700px with `aria-expanded`/`aria-controls`, Escape close, focus return, and close-on-activate; browser-verified in UNF-007V |
| Marquee interaction | Owner-approved in UNF-008/008R | 50 px/s seamless loop with an integrated keyboard pause/resume toggle |
| Gallery interaction model | Implemented in UNF-007A | Native snap with prev/next, live index, Arrow/Home/End keys while the track is focused, and a vertical fallback that disables snap; browser-verified in UNF-007V |
| Motion durations and easings | Partially extracted | Hero opening and scroll are specified; other sequences await UNF-003 |
| Hero pinning | Not approved | Current direction is unpinned |
| IN MOTION homepage geometry and choreography | Approved reference implemented in UNF-006B | Independent verification in UNF-006V |
| Photography sourcing and licensing | Pending | Budget, releases, usage rights |
| Contact surface | Owner-approved | No form or data collection; minimal closing CTA; address remains unconfirmed |
| Router dependency | Resolved: none added | Native History API router in `src/router/` per `ARCHITECTURE.md` §6 |
| Deployment target and URL | Pending | Owner decision |

No pending item may be presented as resolved in a later checkpoint without evidence.
