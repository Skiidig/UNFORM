# UNFORM Design Specification

| Field | Value |
| --- | --- |
| Project | UNFORM, fictional independent digital and creative studio |
| Checkpoint | UNF-002, Project Initialization & Design Specification |
| Document status | Working specification for UNF-003 onward |
| Authority | Owner decisions override this document; this document overrides generic skill advice |
| Last updated | 2026-11-29 |

This document separates three kinds of statement:

- **Owner-approved**: fixed by the owner or the UNF-002 brief. Do not change without explicit approval.
- **Proposal**: an engineering or design recommendation that still needs visual validation or owner sign-off.
- **Blocked**: cannot be resolved until the UNF V1.1 prototype reference is available.

The UNF V1.1 prototype is the primary visual reference. It was not present in the workspace during UNF-002. Exact visual fidelity, glyph matching, spacing, and artwork composition therefore cannot be verified. Nothing in this document should be read as a claim that the prototype has been matched.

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

1. Owner decisions recorded in the UNF-002 brief.
2. The UNF V1.1 interactive prototype, once supplied. It is the primary visual reference.
3. This document.
4. Project-specific instructions in `AGENTS.md`.
5. Generic skill recommendations, which never override 1 through 4.

Google Stitch was evaluated and rejected. Do not use it, recreate the design through it, or substitute an unrelated direction.

**Blocked:** no V1.1 screenshots, source files, or prototype build exist in the repository. Visual fidelity claims are not permitted until the reference is supplied and compared.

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

| Role | Token | Value | Constraint |
| --- | --- | --- | --- |
| Default background | `--color-bg` | Whiteout | Body default |
| Inverse background | `--color-bg-inverse` | Royal Blue | Hero, capabilities, IN MOTION |
| Accent background | `--color-bg-accent` | Nitro Orange | Marquee, contact |
| Primary text on light | `--color-text` | Royal Blue | 12.52:1 |
| Primary text on dark | `--color-text-inverse` | Whiteout | 12.52:1 |
| Primary text on orange | `--color-text` | Royal Blue | 4.55:1, allowed |
| Muted text | `--color-text-muted` | Royal Blue at 72% | 5.78:1 on Whiteout |
| Disabled text | `--color-text-disabled` | Royal Blue at 40% | 2.37:1, disabled controls only |
| Accent graphic | `--color-accent` | Nitro Orange | Never the only indicator of meaning |
| Decorative border | `--color-border` | Royal Blue at 22% | 1.55:1, decoration only |
| Essential border | `--color-border-strong` | Royal Blue | 12.52:1 |
| Inverse decorative border | `--color-border-inverse` | Whiteout at 32% | Decoration only |
| Focus on light | `--color-focus` | Royal Blue | 12.52:1 |
| Focus on dark | `--color-focus-inverse` | Whiteout | 12.52:1 |
| Focus accent on dark | `--color-focus-accent` | Nitro Orange | 4.55:1 on Royal Blue |
| Selection background | `--color-selection-bg` | Royal Blue | Paired with Whiteout text |
| Selection text | `--color-selection-text` | Whiteout | 12.52:1 |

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
- **Disabled states** use 40% Royal Blue plus a non-color cue (`aria-disabled`, no pointer affordance). Disabled text is exempt from 1.4.3 but must remain identifiable.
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

**Blocked.** The candidate system below follows the owner's revision toward the original V1.1 Arial/Helvetica-style language. It has not been compared against the prototype because the prototype is unavailable. Treat every family, weight, size, and tracking value as provisional.

### 6.2 Candidate system

| Role | Family | Weight | License | Source |
| --- | --- | --- | --- | --- |
| Wordmark, monumental display | Archivo Black | 400 (intrinsic black) | OFL-1.1 | Google Fonts / Fontsource 5.3.0 |
| Editorial headings | Archivo | 800, 900 | OFL-1.1 | Google Fonts / Fontsource 5.3.0 |
| Selective kinetic italic | Archivo Italic | 900 italic | OFL-1.1 | Google Fonts / Fontsource 5.3.0 |
| Body copy | Space Grotesk | 400, 500 | OFL-1.1 | Google Fonts / Fontsource 5.3.0 |
| Navigation, indices, labels | IBM Plex Mono | 400, 500 | OFL-1.1 | Google Fonts / Fontsource 5.3.0 |

Archivo Black declares a single heavy weight. Use `font-weight: 400` and never apply synthetic bold. Archivo Black has no italic; kinetic italic uses Archivo 900 Italic, not an oblique transform of Archivo Black.

Do not use Barlow Condensed or any narrow display face. Do not substitute a condensed face to fit a line.

### 6.3 Provisional roles

Sizes below are strategies, not locked values. Final values require the validation procedure in 6.4.

| Role | Family and weight | Provisional size strategy | Tracking | Line height |
| --- | --- | --- | --- | --- |
| Wordmark | Archivo Black 400 | `clamp(4rem, 18vw, 20rem)` | -0.02em to -0.04em | 0.8 to 0.9 |
| Section display | Archivo 900 | `clamp(2.75rem, 10vw, 10rem)` | -0.02em to -0.03em | 0.9 to 1.0 |
| Editorial heading | Archivo 800 | `clamp(1.75rem, 5vw, 4rem)` | -0.01em to -0.02em | 1.0 to 1.1 |
| Body | Space Grotesk 400 | 1rem to 1.25rem | 0 | 1.55 to 1.7 |
| Body strong | Space Grotesk 500 | Inherit body | 0 | Inherit |
| Navigation | IBM Plex Mono 500 | 0.8125rem to 0.875rem | 0.06em to 0.1em | 1.2 |
| Index and label | IBM Plex Mono 400 | 0.75rem to 0.8125rem | 0.08em to 0.12em | 1.2 |
| Kinetic italic | Archivo 900 Italic | Display scale only | -0.01em to -0.02em | 0.95 |

Body measure: 55 to 72 characters. Display type may exceed the measure but must not create horizontal scrolling at 320px.

### 6.4 Validation procedure

Run this before any typography is described as approved.

1. **Acquire the reference.** Obtain V1.1 screenshots or source at 1440, 1024, and 390 CSS pixels. Record the viewport, zoom, and font rendering environment.
2. **Build a specimen, not a page.** Create an isolated route or static specimen with the candidate stack and an Arial/Helvetica control. Do not change production layout during validation.
3. **Match cap height.** Render the wordmark at the same cap height as the reference, then compare width-to-height ratio, stem width, counter area, and sidebearings.
4. **Compare glyph proportions.** Check `U`, `N`, `F`, `O`, `R`, `M`, and the numerals at 1:1. Record differences in counters, terminals, aperture, and stroke contrast.
5. **Test tracking.** Compare -0.01em, -0.02em, -0.03em, and -0.04em at display size. Select per role, not globally.
6. **Check baseline alignment.** Mix display, body, and mono on one baseline. Confirm optical size relationships and line-height behavior.
7. **Test oversized behavior.** Render from 120px to 400px. Check clipping, overflow, optical margin, and edge alignment.
8. **Test responsive line breaking.** Check 320, 375, 414, 768, 1024, 1280, 1440, and 1920 CSS pixels. Record orphans, widows, and awkward breaks. Do not force line breaks with `<br>` unless the copy is a fixed display lockup.
9. **Test italic behavior.** Confirm Archivo 900 Italic slant, overhang, and spacing. Reject synthetic oblique.
10. **Measure loading behavior.** Record font transfer size, first contentful paint, and layout shift with the production loading strategy in 6.5.
11. **Check legibility and accessibility.** Verify 200% zoom, text spacing overrides, contrast, and small mono labels. Confirm the type remains readable with system fallbacks.
12. **Owner sign-off.** Record the result in this document. Until then, status stays **Blocked**.

Acceptance gates: glyph match, metric match, layout stability, loading stability, accessibility. A pass requires evidence from the reference, not preference.

### 6.5 Loading, licensing, and sourcing

**Proposal.**

- Self-host WOFF2 files. Do not depend on a third-party font CDN at runtime.
- Prefer Fontsource packages or direct downloads from the official Google Fonts repository. Verify the license file and package integrity.
- Subset to Latin and the punctuation actually used. Keep the total font payload at or below 120KB for the initial route.
- Preload only the critical display face. Do not preload four families.
- Use `font-display: swap` with a metric-compatible fallback and `size-adjust`, `ascent-override`, `descent-override`, and `line-gap-override` to reduce layout shift. Measure CLS rather than assuming it.
- Keep OFL license texts with the shipped assets and record the source URL, version, and download date.
- Do not download font binaries from unverified mirrors. Do not fabricate availability or claim visual validation without evidence.

The checkpoint scaffold currently loads no web fonts. It uses the declared fallback stacks so the environment can be verified without a font dependency.

---

## 7. Grid, Spacing, and Composition

**Proposal, pending visual validation.**

- Desktop: 12 columns. Tablet: 8 columns. Mobile: 4 columns.
- Gutters: 24px desktop, 20px tablet, 16px mobile.
- Outer margins: `clamp(1rem, 4vw, 4rem)`.
- Baseline unit: 8px. Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192px.
- Full-bleed color fields with an inner grid. Do not wrap the whole site in a centered card.
- Asymmetry comes from column spans such as 7/5, 8/4, and 9/3, not from arbitrary offsets.
- Text aligns to the grid. Artwork may bleed off-grid deliberately, but must not cause horizontal scroll.
- Sharp edges. No radius, no shadow, no gradient, no glass.
- Rules are 1px solid. Heavy rules are reserved for section breaks and active states.
- Negative space is structural. It should separate ideas, not merely fill viewports.

Final column counts, gutters, and margins require comparison with V1.1.

---

## 8. Responsive Strategy

**Proposal.**

- Mobile-first CSS. Breakpoints are content-driven, provisional at 480, 768, 1024, 1280, and 1600 CSS pixels.
- Fluid type uses `clamp()` with a minimum that never drops below 16px for body copy.
- Avoid viewport-width-only sizing. Pair `vw` with a minimum and maximum.
- Use `dvh` for full-viewport sections with a `vh` fallback.
- Horizontal galleries become vertical editorial lists or a native scroll region with visible controls on small screens.
- Pinned sequences are disabled or shortened on mobile. No scroll hijacking at any width.
- Respect safe-area insets on notched devices.
- Support 320px reflow and 400% zoom without loss of content or function.
- Test on a mid-range Android device, not only a desktop browser at mobile width.

---

## 9. Approved Homepage Sequence

**Owner-approved order and content.** Layout details are proposals unless noted.

### A. Navigation and Hero

- Royal Blue background.
- Monumental Whiteout UNFORM wordmark.
- Nitro Orange punctuation.
- Abstract optical geometric artwork.
- Tagline: **Form is temporary.**
- Clear navigation.
- Scroll invitation.

Proposal: navigation labels are Work, Capabilities, Contact, plus a highlighted IN MOTION link. Confirm labels with the owner. The scroll invitation is a short mono label with a rule, not an endlessly bouncing arrow.

### B. Marquee

- Nitro Orange background.
- Copy: **Nothing stands still.** and **Beyond convention.**
- Text must be Royal Blue. Whiteout on orange fails contrast.
- Provide a visible pause control for the moving text. A continuously moving marquee that runs longer than five seconds triggers WCAG 2.2.2.
- Under reduced motion, present both phrases as a static typographic block.

### C. Studio Manifesto

- Whiteout background.
- Royal Blue typography.
- Copy: **We don't follow form. We redefine it.**
- Treat the statement as an editorial composition with deliberate line breaks and scale contrast.

### D. IN MOTION

- Signature immersive digital campaign.
- Royal Blue and Nitro Orange composition.
- Copy: **Nothing stands still.**
- Interaction: **Enter Experience.**
- Dedicated route: `/experience/in-motion`.
- Orange may be a field or a large graphic. Any text on orange is Royal Blue.
- The section must be complete and legible before entering the experience. It is a doorway, not a loading screen.

### E. Selected Work

- Whiteout background.
- Editorial horizontal project gallery.
- Projects and disciplines:
  - **IN MOTION** — Digital Campaign.
  - **COUNTERFORM** — Visual Identity.
  - **NOISE** — Art Direction.
- Individual case study routes at `/work/:slug`.
- Provide previous and next controls, keyboard access, and a non-horizontal fallback.

### F. Capabilities

- Royal Blue background.
- Items: **Visual Identity**, **Digital Experiences**, **Motion Direction**.
- Accessible interactive accordion with `aria-expanded`, a labelled region, and full keyboard support.
- Whiteout text. Orange may mark the active item but cannot be the only state signal.

### G. Contact and Closing

- Nitro Orange background.
- Royal Blue typography.
- Copy: **Let's unform it.**
- Conceptual project inquiry flow.
- The flow must not transmit, store, persist, or collect personal information beyond transient local interaction. No analytics, no external form provider, no hidden network submission.
- Whiteout text on orange is prohibited.

---

## 10. Project Art Direction

**Owner-approved direction. Specific artwork is not yet produced.**

Each project needs a distinct visual identity inside the UNFORM system. Do not reuse the same procedural geometry across sections.

### 10.1 UNFORM

- Abstract optical geometry.
- A signature graphic form with spatial tension.
- Editorial composition and brand-level consistency.
- Royal Blue and Whiteout dominate. Nitro Orange appears as punctuation or a registration mark.
- Avoid generic blobs, random particles, and generative wallpaper.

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
| UNFORM | Optical geometry | Concentric or offset registration forms | Halftone noise fields, duotone bodies |
| IN MOTION | Duotone human photography | Motion blur and directional type | Modular negative-space grids |
| COUNTERFORM | Negative space and grid | Figure-ground cutouts | Photographic blur, halftone interference |
| NOISE | Typographic interference | Halftone and distortion | Clean optical geometry, quiet negative space |

---

## 11. Asset Production and Optimization

**Proposal.** No production assets are created in UNF-002.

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

- Links are real anchors. Buttons are real buttons. Do not attach click handlers to `div` elements.
- Hover is never the only way to discover or operate something.
- Focus is always visible and never obscured by sticky navigation, overlays, or pinned sections. Use `scroll-padding-top` equal to the header height.
- Accordion: one trigger per capability, `aria-expanded`, `aria-controls`, a region labelled by the trigger. Enter and Space toggle. Arrow keys are optional; if implemented, follow the disclosure pattern.
- Gallery: native horizontal scrolling with visible previous and next buttons, keyboard arrow support, and a progress indicator. Dragging is optional and never the only method. Provide a vertical fallback under reduced motion or narrow viewports.
- Marquee: visible pause and play control. Pause on hover and focus as an additional courtesy, not a replacement for the control.
- Inquiry flow: transient local state only. A clear notice states that nothing is sent or stored. Submission shows a local confirmation and discards the values. No `localStorage`, no cookies, no network request, no analytics, no third-party form service.
- Custom cursors, sound, and theme switching are not approved.
- Route transitions never block access to content. If motion fails, navigation still works.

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

### Motion and media

- `prefers-reduced-motion: reduce` removes non-essential motion and provides static equivalents.
- No content or functionality depends on animation completing.
- Auto-playing motion longer than five seconds has a pause, stop, or hide control (2.2.2).
- No content flashes more than three times per second (2.3.1).
- The IN MOTION experience offers an exit, a skip, and a reduced-motion path with all narrative text available.

### Text and reflow

- Body text is at least 16px at default zoom.
- Text survives 200% zoom and 400% reflow at 320px without loss of content.
- Text spacing overrides do not clip content (1.4.12).
- Line length stays within a readable measure.
- Color is never the only carrier of meaning.

### Forms

- Every field has a persistent visible label.
- Errors appear next to the field and are announced.
- The conceptual inquiry form explains its non-transmitting behavior before the user types.
- Autocomplete tokens are used only where they help; nothing is persisted.

### Known constraints

- Nitro Orange on Whiteout fails contrast and is limited to non-essential graphics.
- Whiteout on Nitro Orange fails contrast and is prohibited for text.
- Royal Blue on Nitro Orange passes at 4.55:1 with little margin, so small text on orange needs generous size and weight.
- The marquee requires a pause control, not just a reduced-motion alternative.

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
| V1.1 visual reference | Blocked | Screenshots or source at agreed viewports |
| Final font families and weights | Blocked | Side-by-side specimen against V1.1 |
| Display sizes, tracking, line heights | Proposal | Validation procedure 6.4 |
| Grid columns, gutters, margins | Proposal | Layout comparison with V1.1 |
| Navigation labels and order | Proposal | Owner confirmation |
| Hero artwork and signature form | Proposal | Original art direction pass |
| Marquee speed, direction, pause UI | Proposal | Motion validation and a11y review |
| Gallery interaction model | Proposal | Motion prototype and keyboard test |
| Motion durations and easings | Proposal | UNF-003 prototypes |
| Photography sourcing and licensing | Blocked | Budget, releases, usage rights |
| Inquiry fields and confirmation copy | Proposal | Owner approval |
| Router dependency | Proposal | Justification in UNF-004 |
| Deployment target and URL | Blocked | Owner decision |

No item marked Blocked may be presented as resolved in a later checkpoint without evidence.
