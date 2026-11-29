# UNFORM Prototype Reference

| Field | Value |
| --- | --- |
| Project | UNFORM, fictional independent digital and creative studio |
| Checkpoint | UNF-002R, Approved Prototype Reconciliation & Hero Specification |
| Document status | Source-derived reference record, 2026-11-29 |
| Authority | Owner decisions override this document; this document overrides generic skill advice |
| Related | [`HERO-SPEC.md`](HERO-SPEC.md), [`DESIGN.md`](DESIGN.md), [`MOTION.md`](MOTION.md), [`ARCHITECTURE.md`](ARCHITECTURE.md) |

This document records what the two approved prototype files actually contain. It separates source inspection from browser observation, and it does not claim that the production site has been built or that visual fidelity has been matched.

---

## 1. Reference hierarchy

1. Explicit owner-approved requirements.
2. `references/UNFORM-v1.1-plus-hero.html` for the revised hero composition, artwork, and hero motion.
3. `references/UNFORM-prototype-v1.1.html` for every other homepage section and its interactions.
4. The production architecture in `docs/ARCHITECTURE.md` and the specifications in `docs/DESIGN.md` and `docs/MOTION.md`.
5. Unapproved proposals, including earlier adaptive navigation colors and a fullscreen mobile menu.

The prototypes are visual and behavioral references, not production architecture. Their inline CSS, vanilla JavaScript, generated SVG, and single-page scroll container are evidence of intent, not an implementation plan.

Do not edit either reference file. Do not regenerate the artwork from a written description. Do not use Google Stitch.

---

## 2. Reference inventory

| File | Bytes | SHA-256 | Git state at checkpoint start |
| --- | --- | --- | --- |
| `references/UNFORM-prototype-v1.1.html` | 21,437 | `D55E4986CD489CB2EEBD9B14B0E4DF20FD195C8F6631063176B3E24416EE240A` | Untracked |
| `references/UNFORM-v1.1-plus-hero.html` | 26,044 | `5F06A808F8F66CD9E53DEE1DFF990B0672F1FEB2EA54678B85314BA474FE5E2F` | Untracked |

Both files are standalone HTML documents with inline CSS, inline SVG, and inline JavaScript. They load no external fonts, images, scripts, or network resources. The V1.1+ document identifies itself as "V1.1+ / Extended Optical Field". The original identifies itself as "Creative Direction V1.1".

The files were verified present, read in full, and checksummed before this document was written. No file in `references/` was modified.

---

## 3. Shared system extracted from source

These values are identical in both files unless stated otherwise.

### 3.1 Palette

| Role | Value | Use in prototypes |
| --- | --- | --- |
| Royal Blue | `#191970` | Page background, hero, navigation, campaign, services, modal |
| Nitro Orange | `#FB5607` | Marquee, closing section, CTA circles, accent strokes, wordmark period |
| Whiteout | `#E9ECEF` | Wordmark, body text, manifesto and work fields, inverse text |

Opacity variants appear as `#e9ecef55`, `#e9ecef60`, `#e9ecef88`, and `#191970` rules. These remain variants of the three base colors. No fourth color is present.

### 3.2 Typography declarations

- Body family: `Arial, Helvetica, sans-serif`.
- Body size: browser default 16px; line height remains `normal` unless a component sets it.
- Micro labels: `10px/1.5 monospace`, letter spacing `0.04em`.
- Navigation buttons: `10px monospace`.
- Logo: `22px`, `font-weight: 1000`, letter spacing `-1.8px`, line height `0.8`.
- Wordmark: `font-weight: 1000`, letter spacing `-0.095em`, line height `0.76`, `white-space: nowrap`.
- No web font is loaded. In the tested Chromium/Windows environment the declared weight 1000 resolves to a face whose metrics strongly match Arial Black (metric-derived identification through canvas measurement and weight-resolution evidence, not confirmed by direct CDP platform-font inspection; platform-specific results are not universal). The prototypes are not evidence for a production font family, but they establish the visual target the approved production system reproduces.

### 3.3 Layout and scroll

- `.site` is the scroll container: `height: 100dvh; overflow: auto; scroll-behavior: smooth; container-type: inline-size`.
- The document itself does not scroll. All navigation and reveal observers are scoped to `.site`.
- Navigation is `position: sticky; top: 0; z-index: 30`, solid Royal Blue, with a `1px solid #e9ecef55` bottom border and `15px 5%` padding.
- Section padding is generally `35px 5%`; the hero uses `30px 5% 25px`; the campaign uses `24px 5% 40px`.
- Breakpoints are container queries on `.site`: default, `max-width: 700px` (V1.1+ hero only), and `max-width: 420px` (shared).
- The V1.1+ hero relies on `cqw` units. One `cqw` is one percent of the `.site` inline size, so values track the content container rather than the viewport width.

### 3.4 Focus and motion reset

- Focus: `outline: 3px dashed currentColor; outline-offset: 4px` on buttons and links.
- Reduced motion: all animation and transition durations are removed, `scroll-behavior` becomes `auto`, and `.reveal.wait` is reset to visible.

---

## 4. Section specification

The section order and content are the same in both files. Values below are source-derived unless marked as measured.

### A. Navigation and hero

| Item | Value |
| --- | --- |
| Background | Royal Blue |
| Wordmark | Whiteout `UNFORM` plus Nitro Orange period |
| Tagline | `FORM IS / TEMPORARY.` |
| Supporting copy | `Independent creative practice at the intersection of design and digital expression.` |
| Metadata | `INDEPENDENT DIGITAL STUDIO / DESIGN / CULTURE / TECHNOLOGY` and `AVAILABLE FOR THE UNEXPECTED. / VOL. 001 — CONCEPT` |
| Footer metadata | `SCROLL TO EXPERIENCE` and `01 / ∞` |
| CTA | Circular Nitro Orange button with a Royal Blue arrow, label `Explore campaign` |
| Navigation | `WORK`, `STUDIO`, `IN MOTION`, `LET'S TALK ↗` |
| Hero artwork | See `HERO-SPEC.md` |

The V1.1+ hero is the approved revised hero. The original hero remains part of the V1.1 documentary record but is superseded for hero composition and motion.

### B. Marquee

- Nitro Orange field, Royal Blue text, 1px Royal Blue top and bottom rules.
- Copy: `NOTHING STANDS STILL ✳ BEYOND CONVENTION`, repeated twice inside one inline element.
- Type: `26px`, `font-weight: 1000`, letter spacing `-0.04em`.
- Motion: `animation: marquee 18s linear infinite`, translating the track by `-50%`.
- No pause or play control.
- Under reduced motion the animation stops, but the copy remains a single clipped line rather than a two-line static block.

### C. Studio manifesto

- Whiteout field, Royal Blue text.
- Section label `01 / THE STUDIO`, right label `OUR PERSPECTIVE`.
- Statement: `WE DON'T / FOLLOW FORM. / WE REDEFINE IT.` The third line is an `<em>` with normal style and a Nitro Orange underline.
- Display size: `clamp(32px, 9.3cqw, 80px)`, weight 1000, tracking `-0.075em`, line height `0.94`.
- Supporting copy sits in a two-column grid on desktop and one column at `max-width: 420px`.
- Reveal: `.reveal` starts at `opacity: 0; translateY(25px)` only after JavaScript adds `.wait`, then transitions over `0.65s` with `cubic-bezier(.2,.8,.2,1)` when an IntersectionObserver at threshold `0.12` reports intersection.

### D. IN MOTION campaign

- Royal Blue field; display `IN / MOTION.` with the second line in italic Nitro Orange.
- Display size: `clamp(50px, 15cqw, 115px)`, weight 1000, tracking `-0.09em`, line height `0.77`.
- Art stage: Nitro Orange, `height: 350px` (`285px` at `max-width: 420px`), inline SVG `viewBox="0 0 500 350"` with `preserveAspectRatio="xMidYMid slice"`.
- Artwork: 23 whiteout bars, `330 × 84`, corner radius `i * 1.5`, rotation `i * 8deg`, scale `1 - i * 0.012`, stroke width `2.1`.
- Campaign type inside the SVG: italic `NOTHING` and `STANDS STILL.` in Royal Blue.
- Caption row: `FORM / ENERGY / TRANSFORMATION` and `ENTER EXPERIENCE ↗`.
- Scroll response: the bar group rotates to `p * 170deg` and scales from `0.65` to `1.35`; the type group translates vertically by `(p - 0.5) * 55`. `p` is calculated from the art stage position against the `.site` viewport.
- `ENTER EXPERIENCE ↗` opens the experience modal. It is not a route in the prototype.

### E. Selected work

- Whiteout field, Royal Blue text.
- Heading `SELECTED / WORK.`
- Horizontal track: `display: flex`, `gap: 10px`, `overflow-x: auto`, `scroll-snap-type: x mandatory`.
- Project width: `flex: 0 0 75%`; `87%` at `max-width: 420px`. Each project snaps to start.
- Covers: 4:3 `aspect-ratio`, inline SVG. Hover scales the SVG to `1.07` over `0.5s` with `cubic-bezier(.2,.8,.2,1)`.
- Projects: `IN MOTION` (Digital Campaign / 001), `COUNTERFORM` (Visual Identity / 002), `NOISE` (Art Direction / 003).
- Cover artwork:
  - IN MOTION: Royal Blue field, orange diagonal plane, 15 whiteout diagonal lines at 40% opacity.
  - COUNTERFORM: Whiteout field, 14 concentric squares, every third Nitro Orange, stroke width 3, rotation step `13deg`, scale step `0.035`.
  - NOISE: Nitro Orange field, 22 Royal Blue bars `8 × 300` with `skewX(-12deg)` and sine-based opacity.
- Gallery navigation: previous and next buttons scroll by `75%` of the track width, smooth unless reduced motion is set.
- Project covers and arrow buttons open a modal with the project title, discipline, cover artwork, and a short concept description. There is no project route in the prototype.

### F. Capabilities

- Royal Blue field, Whiteout text.
- Heading `THINK. / MAKE. MOVE.`
- Three disclosure rows: Visual identity, Digital experiences, Motion direction.
- Trigger size: `clamp(20px, 5.5cqw, 40px)`, weight 800, tracking `-0.045em`, padding `18px 0`, full width, left aligned.
- The trigger is a real `<button>` with `aria-expanded`. Toggling adds `.open`, changes `aria-expanded`, and swaps `+` for `−`. The detail panel is a plain `div` switched between `display: none` and `display: block`. There is no `aria-controls`, no region role, and no height animation.
- The orange `+`/`−` marker is a secondary signal; the text and panel state also change.

### G. Contact and closing

- Nitro Orange field, Royal Blue text.
- Heading `LET'S / UNFORM / IT.`
- Button `START A CONVERSATION ↗` opens the inquiry modal.
- Footer: `UNFORM. / INDEPENDENT CREATIVE CONCEPT.` and `BACK TO TOP ↑`.
- Inquiry modal fields: name, email, idea. All are required. Submission is intercepted. The status line reads: "Inquiry validated. This concept does not send or store your information." The initial notice reads: "Prototype only. No data will be transmitted."
- No request is made. Browser network inspection after submitting the form showed only the document request.

### Interaction shell

- A 3px Nitro Orange progress bar is sticky at the bottom of `.site`. Its width is `scrollTop / (scrollHeight - clientHeight)`.
- The modal is a fixed, full-viewport Royal Blue `role="dialog"` with `aria-modal="true"` and `aria-label="UNFORM experience"`.
- Opening the modal stores the previously focused element, sets `#site.inert = true`, shows the modal, scrolls it to the top, and focuses the close button.
- Escape closes the modal. Tab is trapped between the first and last focusable elements. Closing restores focus to the stored element and clears `inert`.
- The modal label is reused for project details, inquiry, and the experience, so the accessible name does not describe the current content.

---

## 5. Interaction inventory

| ID | Interaction | Trigger | Observed behavior | Production owner |
| --- | --- | --- | --- | --- |
| I-01 | Section navigation | `WORK`, `STUDIO`, `IN MOTION` buttons | Scrolls `.site` to the target offset minus 55px, smooth unless reduced motion | UNF-004 / UNF-007 |
| I-02 | Contact | `LET'S TALK ↗`, `START A CONVERSATION ↗` | Opens the inquiry modal | UNF-007 |
| I-03 | Campaign CTA | Hero arrow, `ENTER EXPERIENCE ↗` | Scrolls to campaign; opens the experience modal | UNF-005 / UNF-006 |
| I-04 | Marquee | Time | 18s linear loop, no pause control | UNF-004 |
| I-05 | Editorial reveal | IntersectionObserver | `.reveal` elements transition from 25px below and transparent | UNF-004 |
| I-06 | Horizontal gallery | Scroll, previous, next | Native snap track; buttons move 75% of the visible width | UNF-007 |
| I-07 | Project details | Cover, arrow | Opens a project modal; no route or URL | UNF-007 |
| I-08 | Capability accordion | Click, Enter, Space | Instant disclosure, `aria-expanded` updated, `+`/`−` swapped | UNF-007 |
| I-09 | Concept inquiry | Submit | Local validation only; no transmission or storage | UNF-007 |
| I-10 | Experience sequence | `ENTER EXPERIENCE ↗` | 6.5s four-state sequence inside the modal, with replay | UNF-006 |
| I-11 | Experience replay | `REPLAY SEQUENCE` | Restarts the sequence; reduced motion shows the static final state | UNF-006 |
| I-12 | Modal close | Close button, Escape | Restores focus, removes `inert`, hides modal | UNF-005 / UNF-007 |
| I-13 | Progress | Scroll | Sticky 3px bar tracks document progress | UNF-004 |
| I-14 | Back to top | Footer control | Scrolls to the top of `.site` | UNF-004 |

### 5.1 Experience sequence detail

The experience modal creates 24 whiteout/orange frames inside a `400 × 350` viewBox. It runs for 6500ms and divides progress into four equal states:

| Progress | Text | Field | Text color |
| --- | --- | --- | --- |
| 0–25% | `FORM.` | Royal Blue | Whiteout |
| 25–50% | `SHIFT.` | Whiteout | Royal Blue |
| 50–75% | `MOVE.` | Nitro Orange | Royal Blue |
| 75–100% | `UNFORM.` | Royal Blue | Whiteout |

The frame group rotates through `360deg` and scales with `0.65 + 0.55 * sin(p * PI)`. The status line reads `01 / FORM` through `04 / UNFORM` with a percentage. The status label for the third state uses `MOTION` while the display text uses `MOVE.`. That mismatch exists in both reference files.

These four visual states are not the production experience narrative. The production narrative has three chapters: **Nothing Stands Still**, **Break the Frame**, and **Beyond Form**. The four prototype states can inform kinetic motifs inside those chapters. Final choreography belongs to UNF-006.

---

## 6. Original V1.1 versus V1.1+

A word-level diff confirms that all changes are confined to the document title, the hero CSS block, the hero markup, the hero JavaScript, and the hero portion of the scroll handler. The marquee, manifesto, campaign, work, services, closing, modal, inquiry, experience sequence, and reduced-motion reset are otherwise identical.

| Area | V1.1 | V1.1+ |
| --- | --- | --- |
| Title | `UNFORM — Creative Direction V1.1` | `UNFORM — V1.1+ / Extended Optical Field` |
| Hero minimum height | `490px`; `440px` at 420px | `max(590px, 100svh - 58px)`; `max(510px, ...)` at 700px; `max(470px, 100svh - 50px)` at 420px |
| Hero layout | Block flow | Flex column with `margin-top: auto` on the copy block |
| Artwork viewBox | `0 0 300 380` | `0 0 720 650`, `xMaxYMid meet` |
| Artwork container | `55%` wide, `390px` tall, `right: 5%`, `top: 40px` | `77%` wide, `right: -8%`, `top: 0`, `bottom: 49px` |
| Frame count | 22 | 19 |
| Frame geometry | `198 × 198`, `rx = i * 2` | Widths `535 - 14i`, heights `324 - 8i`, no `rx` |
| Frame rotation | `i * 9deg` | `-19 + 7.2i` degrees |
| Frame scale | `1 - i * 0.025` | `1` in the resolved state; opening starts at `0.52` |
| Accent rule | Every fourth frame, 4px | Every sixth frame, 5.5px |
| Secondary stroke | 1.4px | 1.7px |
| Wordmark size | `clamp(50px, 21cqw, 160px)` | `clamp(50px, 21cqw, 440px)` |
| Wordmark markup | Plain text plus accent span | `wordmask` plus seven `glyph` spans, `aria-label="UNFORM."`, glyphs `aria-hidden` |
| Opening | None | 1.3s frame field, staggered glyphs, delayed copy |
| Scroll response | Artwork rotates and scales; wordmark translates and skews | Field translates, scales, and differentially rotates; wordmark translates only |
| Hero copy width | No wrapper limit | `max-width: 54%` default, `62%` at 700px, `64%` at 420px |
| Tagline size | `clamp(20px, 5.2cqw, 40px)` | `clamp(24px, 4.5cqw, 66px)`; `27px` at 420px |
| Body copy | `12px`, `max-width: 235px` | `clamp(12px, 1.2cqw, 17px)`, `max-width: 310px` |
| CTA size | `65 × 65px`, `38px` glyph | `clamp(65px, 7.5cqw, 96px)`, `clamp(38px, 4.4cqw, 57px)` |
| Hero footer | `margin-top: 40px`, 1px 60% rule | `margin-top: clamp(32px, 6vh, 64px)`, 1px 60% rule |
| Metadata protection | None | Right metadata gets a Royal Blue background patch and `align-self: flex-start` |

### 6.1 Unexplained or flagged differences

- The owner description calls for intentional cropping at the top and right edges. The right edge is cropped at every tested width. In the resolved static state the field begins 61–224px below the hero's top edge, depending on viewport; it crosses the top edge only during the scroll transformation. This is recorded as an observation, not silently approved as a top crop.
- The wordmark in V1.1+ is 1.89× larger at 1440px, but identical at 390px because the `21cqw` term is the same and the V1.1 maximum does not bind. The larger desktop wordmark is the intended revision.
- The hero's artwork is injected at runtime by JavaScript in both files. With JavaScript disabled, the artwork is absent. This is a prototype limitation, not an approved production behavior.
- The experience status label `MOTION` versus display `MOVE.` is a source inconsistency carried by both files. It is not a V1.1+ regression.

---

## 7. Responsive behavior and measured output

Browser validation used Chromium in the OpenCode desktop browser on 2026-11-29. Each reference was loaded in a same-origin iframe with its own `1440 × 900`, `1024 × 768`, `390 × 844`, or `320 × 640` viewport, so container queries and `dvh` resolved against the intended size. Windows Arial rendering applies. This is a rendering observation, not a cross-platform or performance claim.

### 7.1 Measured hero values

| Viewport | Hero height | Wordmark font | Wordmark width | Field bounding box | Right crop | Gap below hero top |
| --- | --- | --- | --- | --- | --- | --- |
| 1440 × 900 | 842 | 302.4px | 1312.7px | 745.8 × 586.2 | 178.4px | 72.9px |
| 1024 × 768 | 710 | 215.0px | 930.9px | 621.7 × 488.7 | 132.8px | 60.7px |
| 390 × 844 | 794 | 81.9px | 348.8px | 374.3 × 294.2 | 167.7px | 223.6px |
| 320 × 640 | 590 | 67.2px | 284.6px | 305.3 × 240.0 | 135.0px | 151.5px |

The wordmark's **h1 block box** occupies 91.8% of the visible `.site` width at every tested size, while its **rendered glyph run** measures approximately 95.68% of the container in the tested environment (both are environment-specific). The lockup is width-driven, not pixel-driven.

### 7.2 Breakpoint rules

| Condition | Hero changes |
| --- | --- |
| Default | `21cqw` wordmark; `clamp(95px, 17vh, 190px)` top margin; object `77%` wide, `right: -8%`, `top: 0`, `bottom: 49px`; copy `54%`; CTA up to 96px |
| `max-width: 700px` | Minimum height `510px`; object `94%`, `right: -18%`, `top: 22px`, `bottom: 54px`; wordmark `21cqw`; top margin `clamp(120px, 21vh, 190px)`; copy `62%`; body copy max `185px` |
| `max-width: 420px` | Minimum height `470px`; object `116%`, `right: -37%`, `top: 42px`, `bottom: 64px`; wordmark `21cqw`; top margin `clamp(110px, 20vh, 165px)`; copy `64%`; tagline `27px`; body copy max `155px`; CTA `58px`; non-contact navigation links hidden |

The original V1.1 also hides non-contact navigation links at `max-width: 420px`, changes the hero minimum height to `440px`, shrinks the artwork to `75%` wide and `300px` tall, and reduces the art stage to `285px`.

### 7.3 Observed layout risks

- At 320px the field's bounding box overlaps the top-right corner of the tagline by about 16px vertically and 44px horizontally. The tagline is above the field in stacking order and remains legible, but the corner is visually crowded.
- At 390px the field ends 62px above the tagline, so there is no collision.
- At 1024px and 1440px the field and copy occupy separate columns.
- The hero wordmark uses `white-space: nowrap`. At the supported 320px minimum it fits with 13px to spare. At 200% zoom or 400% reflow the effective layout width can fall below 320px and the wordmark may overflow. This needs explicit testing in UNF-005.
- Non-contact navigation disappears at 420px or less with no replacement menu. Content remains scrollable, but `WORK`, `STUDIO`, and `IN MOTION` are unreachable from the header on small screens.

---

## 8. Typography validation status

**Resolved in UNF-004A/UNF-004B. Owner-approved.**

The prototypes declare Arial/Helvetica at weight 1000 for the wordmark and 900/800 for display and section headings. In the tested Chromium/Windows environment the rendered face's metrics strongly match Arial Black; this identification is metric-derived (canvas advance and cap-height measurement plus weight-resolution evidence), not confirmed through direct CDP platform-font inspection, and platform-specific measurements are not universal browser behavior. The prototypes support the owner's preference for heavy, broad, tightly tracked letterforms.

The production system is now approved and implemented:

| Role | Family | Declared weight | Status |
| --- | --- | --- | --- |
| Wordmark and monumental display | Archivo Black | 400, intrinsic black | **Approved, shipped** |
| Editorial headings | Archivo | 900 monumental, 800 secondary | **Approved, shipped** |
| Kinetic italic | Archivo Italic | 900 italic, true italic | **Approved, shipped** |
| Body | Arial, Helvetica, sans-serif | 400, system stack | **Approved, shipped** |
| Navigation, indices, labels | IBM Plex Mono | 400 | **Approved, shipped** |
| Body candidate | Space Grotesk | 400–500 | **Not shipped**; development candidate only |
| Mono candidate | IBM Plex Mono | 500 | **Not shipped**; no approved component requires it |

Validation evidence and measured results: the UNF-004A specimen (`/typography-dev.html`, comparison against both references) and the UNF-004B foundation specimen (`/foundation-dev.html`, production token set). The approved lockup-width direction is confirmed by proportion: Archivo Black at the approved baseline measures a glyph run of 95.68% of the container at 1440, 1024, 768, 390, and 320 CSS pixels in the tested environment, matching the reference glyph-run measurement; the reference h1 block box measures 91.8% at the same widths. Archivo Black's caps render approximately 4.35% shorter than the measured reference face at the same size — documented and accepted, with no scaleX, glyph compression, or extreme tracking compensation. See `DESIGN.md` section 6 for the implemented parameters, loading strategy, and licensing record.

Reference type values worth matching by proportion, not by copying pixels:

- Wordmark glyph run is about 95.68% of the visible site width at every tested viewport (block box 91.8%).
- Wordmark tracking is `-0.095em`; line height is `0.76`.
- Tagline tracking is `-0.05em`; line height is `0.95` in V1.1 and `0.91` in V1.1+.
- Micro labels use a monospace face at 10px with `0.04em` tracking.
- Section headings use negative tracking between `-0.075em` and `-0.09em`.

Declared values, computed values, and visually measured proportions are different evidence. This document records declared and computed values; the specimen recorded the visual comparison against the production faces.

---

## 9. Prototype-to-production mapping

| Prototype mechanism | Production equivalent | Constraints |
| --- | --- | --- |
| `.site` internal scroll container at `100dvh` | Document scroll with a sticky header | Native scroll must work; no 100dvh inner scroller; preserve scroll position on back |
| `site.onscroll` writing SVG attributes and inline styles | Scoped ScrollTrigger with `scrub` and `quickSetter` | No per-frame React state; no synchronous layout reads in the scroll handler |
| Vanilla WAAPI opening | One GSAP timeline in `useLayoutEffect` with a scoped context | Idempotent under StrictMode; revert on unmount |
| Runtime-generated SVG frames | React-rendered inline SVG from a typed frame array | Artwork visible without JavaScript; no duplicate IDs |
| `cqw` sizing on `.site` | A named container or a documented viewport-relative scale | Preserve the reference lockup proportion (glyph run ~95.68%, block box 91.8%) and the breakpoint ratios |
| IntersectionObserver reveals | ScrollTrigger `once` plus SplitText or explicit spans | Revert wrappers; no hidden content if the trigger fails |
| Native horizontal snap gallery | Native scroll with visible controls, keyboard support, vertical fallback | No pinned horizontal track on narrow or reduced-motion paths |
| Project modal | `/work/:slug` route with optional Flip transition | Real links, direct URLs, focus restoration, abort in-flight Flip |
| Accordion `display` toggle | Disclosure with `aria-expanded`, `aria-controls`, labelled region, measured height tween | Instant under reduced motion; content reflows at 200% zoom |
| Inquiry modal | Conceptual local form | No network, storage, cookies, analytics, or third-party provider |
| Experience modal and 6.5s sequence | `/experience/in-motion` with three chapters | Exit, skip, static chapters, pause control, no trap |
| Sticky progress bar | Route-level progress indicator | Decorative, not focusable, does not cover content |
| Modal focus trap | Native `<dialog>` or a managed dialog | Correct accessible name per content, focus return, background inert |

### 9.1 Production routes remain

- `/`
- `/work`
- `/work/:slug`
- `/experience/in-motion`

The prototype does not implement these routes. Project details and the experience are modals on a single page.

---

## 10. Technical limitations and risks

Priority: **P1** blocks acceptance or accessibility, **P2** needs a production decision or test, **P3** is a prototype inconsistency or polish item.

| Priority | Finding | Evidence | Production requirement |
| --- | --- | --- | --- |
| P1 | No mobile navigation at 420px or less | Non-contact links set to `display: none` | Provide an accessible mobile navigation; a fullscreen menu is not approved yet |
| P1 | Marquee has no pause control | 18s infinite CSS animation | Visible pause/play control and a static two-line reduced-motion state |
| P1 | Scroll handler reads layout and writes attributes on every event | `getBoundingClientRect` plus `setAttribute` in `onscroll` | Move to rAF/ScrollTrigger; batch reads and writes; measure long tasks |
| P1 | Artwork is generated at runtime | Both hero SVGs are empty until JavaScript runs | Render frames in markup so the static composition survives script failure |
| P1 | ~~Typography is unvalidated~~ Resolved in UNF-004A/004B | Arial Black metrics in the tested environment; approved system implemented | Closed: specimen validation, owner approval, production `fonts.css` |
| P1 | Focus ring can fail 3:1 on orange | `currentColor` whiteout outline on the closing section's orange field | Use Royal Blue focus on orange fields; never whiteout on orange |
| P1 | Experience auto-plays for 6.5s without a pause control | Modal sequence | Add pause, skip, exit, and static chapters in production |
| P2 | Accordion lacks `aria-controls` and a region | Plain `div` detail | Implement the disclosure pattern with labelled region |
| P2 | Gallery lacks arrow-key handling and a vertical fallback | Native track and buttons only | Keyboard support, visible progress, vertical fallback |
| P2 | SVG IDs are global | `heroobject`, `camshape`, `coverlines`, `fullshape` | Namespace or use refs; avoid duplicate IDs across routes |
| P2 | Modal accessible name is reused | `aria-label="UNFORM experience"` for all content | Name each dialog from its heading |
| P2 | Reduced-motion handling is partial at runtime | `red` is captured once; only the hero listens for changes | Use `gsap.matchMedia()` and re-evaluate all motion |
| P2 | 320px tagline/field overlap | Measured 15.6px vertical overlap | Adjust the field or copy in UNF-005; keep text above the field |
| P2 | Wordmark `nowrap` at high zoom | Fixed lockup | Test 200% zoom and 400% reflow; allow a documented fallback |
| P2 | Prototype uses an inner scroll container | `.site` at `100dvh` | Use document scroll; preserve sticky header and scroll restoration |
| P2 | No route or URL state | Buttons and modals only | Real routes, deep links, history, focus management |
| P2 | No skip link or route focus management | Single page | Skip link; move focus to the new heading |
| P3 | Experience label says `MOTION` while text says `MOVE.` | Inline state arrays | Correct in UNF-006 |
| P3 | Marquee copy is exposed twice to assistive technology | One track with two repetitions | Mark the duplicate `aria-hidden="true"` |
| P3 | Campaign SVG text may be announced twice | SVG `<text>` plus heading | Provide a deliberate accessible name or hide decorative text |
| P3 | Font weight 1000 is synthetic on Arial | System font stack | Use a real black weight; never synthesize bold |
| P3 | Fixed art-stage height crops at narrow widths | `350px` / `285px` | Validate the composition at each breakpoint |

Prototype limitations are not defects in the React scaffold. The scaffold is a checkpoint screen with no production sections, so these findings describe the reference implementation and future production work.

---

## 11. Approved versus provisional decisions

| Decision | Status | Basis |
| --- | --- | --- |
| Three-color palette | Owner-approved | Brief and both prototypes |
| Revised hero direction, Integrated Optical Field | Owner-approved | V1.1+ reference |
| 19 rectilinear frames, 4 orange accents | Approved reference detail | V1.1+ source |
| Right-edge artwork crop | Approved reference detail | V1.1+ source and browser measurement |
| Top-edge artwork crop | Direction approved; static behavior not literal | V1.1+ source shows a top gap at tested widths |
| Hero opening sequence, approximately 1.3s | Approved perceptual behavior | V1.1+ source and timing inspection |
| FORM / DEFORM / REFORM | Approved conceptual language | Brief and hero source |
| No hero pinning | Current direction | Brief; no pin in the source |
| Solid Royal Blue navigation | Approved reference treatment | Both prototypes |
| Adaptive section-based navigation colors | Not approved, future proposal | Not in either reference |
| Fullscreen mobile navigation | Not approved, future proposal | Not in either reference |
| Production font families | **Approved and shipped** | UNF-004A specimen validation and owner approval; implemented in UNF-004B |
| Grid measurements and breakpoints | Provisional | Extracted evidence, not production locks |
| Mobile navigation design | Pending | Gap in the reference |
| Three production experience chapters | Approved narrative | `MOTION.md`; not implemented |
| Four prototype experience states | Reference motif | Experience modal; not the final narrative |
| Project and experience routes | Proposed production architecture | `ARCHITECTURE.md` |
| Pinned horizontal gallery | Not approved | Native scroll is the current proposal |
| Inquiry flow transmits data | Rejected | Conceptual only; no transmission |

---

## 12. Open questions

1. The approved direction names a top-edge crop, but the resolved static source leaves a 61–224px gap below the hero top at the tested widths. UNF-005 needs an owner decision if a stronger static crop is required.
2. The mobile header hides `WORK`, `STUDIO`, and `IN MOTION`. What replaces them, and does the owner approve a fullscreen menu for UNF-007?
3. ~~The prototype's Arial Bold look is the visual target. UNF-004 must decide whether Archivo Black at 400 matches its cap height, stem width, and counters without synthetic bold.~~ Resolved in UNF-004A/004B: Archivo Black 400 is approved on the lockup-width direction; the ~4.35% cap-height difference from the measured reference face is documented and accepted.
4. Do the prototype navigation labels (`WORK`, `STUDIO`, `IN MOTION`, `LET'S TALK ↗`) remain the production labels, or do they map to the route set and section names?
5. Should the hero opening replay after returning from a project or the experience? The reference has no router; the production documents currently say no repeated entrance animations.
6. Should the four-state experience motif survive inside the three-chapter narrative, and in what form? UNF-006 owns this.
7. Should the 320px tagline/field overlap be resolved by changing the field box, the tagline width, or both?

---

## 13. Verification log

Source inspection:

- Both files read in full, including inline CSS, SVG, JavaScript, responsive rules, and event handlers.
- Word-level diff between the files. All differences are confined to the title, hero CSS, hero markup, hero JavaScript, and the hero section of the scroll handler.
- SHA-256 computed for both files.
- Palette, type declarations, spacing, breakpoints, geometry formulas, timings, and interaction handlers extracted directly from source.

Browser observation:

- Chromium in the OpenCode desktop browser.
- 1440 × 900, 1024 × 768, 390 × 844, and 320 × 640 viewports, each in its own iframe.
- Hero composition, wordmark fit, field bounds, right crop, top gap, copy positions, and navigation visibility measured from layout boxes.
- Opening animation durations, delays, and easing read from the running animations.
- Scroll transformation sampled at 0, 25, 50, and 100 percent, then returned to 0. The initial transform was restored exactly.
- Accordion, gallery next, inquiry modal, form submission, focus trap, Escape close, focus restoration, and experience sequence exercised.
- Network inspection after inquiry submission showed only the document request.
- Console errors: none from the reference pages.

Not performed:

- Cross-browser rendering (Firefox, Safari, iOS Safari).
- Real device testing.
- Screen reader testing.
- Reduced-motion rendering through an emulated media preference. The reduced-motion behavior recorded here is source-derived.
- Performance traces, frame-rate measurement, Lighthouse, or Core Web Vitals.
- Visual glyph comparison against the production candidates.
- Any production implementation.

No reference file was modified. No dependency was installed.
