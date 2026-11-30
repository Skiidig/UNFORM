# UNFORM Signature Hero Specification

| Field | Value |
| --- | --- |
| Project | UNFORM |
| Checkpoint | UNF-002R, approved reference reconciliation |
| Hero status | Verified. Static composition (UNF-005A), choreography (UNF-005B), and final verification (UNF-005V) complete pending owner approval |
| Authority | Owner decisions override this document |
| Reference | `references/UNFORM-v1.1-plus-hero.html` |
| Related | [`PROTOTYPE-REFERENCE.md`](PROTOTYPE-REFERENCE.md), [`DESIGN.md`](DESIGN.md), [`MOTION.md`](MOTION.md), [`HERO-VERIFICATION.md`](HERO-VERIFICATION.md) |

This document specifies the approved revised hero for UNF-005. It extracts values from the V1.1+ source. It does not authorize implementation during UNF-002R.

---

## 1. Approved direction

**Integrated Optical Field. Full Rectilinear. Extended Vertical Presence.**

The revised hero fixes a specific failure in the original V1.1: the optical artwork read as a separate decorative object sitting to the right of the wordmark. In V1.1+ the artwork is a large field that passes behind the right side of the wordmark and continues into the lower-right hero area. The wordmark, field, supporting copy, CTA, and metadata read as one composition.

The approved characteristics:

- Royal Blue field.
- Monumental Whiteout `UNFORM` wordmark with a Nitro Orange period.
- Original tagline, supporting copy, metadata, CTA, scroll invitation, and divider.
- A rectilinear optical field of nested frames.
- Sharp corners on every frame.
- Strong optical depth from layered geometry.
- A clear hierarchy between four heavy Nitro Orange frames and fifteen lighter Whiteout frames.
- Intentional cropping at the right edge, with the field anchored to the top and right of the hero.
- Extended vertical presence toward the lower-right hero area, reaching the CTA row.
- No horizontal mask that cuts the field midway through the hero.
- The wordmark remains the primary visual element.
- The static resolved composition is strong without motion.

The approved composition must not be redesigned by adding blobs, particles, gradients, glow, rounded cards, 3D perspective, or an isolated decorative object.

---

## 2. What changed from V1.1

| Item | V1.1 | V1.1+ |
| --- | --- | --- |
| Artwork container | `55%` wide, `390px` tall, `right: 5%`, `top: 40px` | `77%` wide, `right: -8%`, `top: 0`, `bottom: 49px` |
| SVG viewBox | `0 0 300 380` | `0 0 720 650`, `xMaxYMid meet` |
| Frames | 22 rounded squares | 19 sharp rectangles |
| Frame size | `198 × 198` | `535 - 14i` by `324 - 8i` |
| Corner radius | `rx = i * 2` | none |
| Rotation | `i * 9deg` | `-19 + 7.2i` degrees |
| Accent | Every fourth frame, 4px | Every sixth frame, 5.5px |
| Wordmark | `clamp(50px, 21cqw, 160px)` | `clamp(50px, 21cqw, 440px)` |
| Opening | None | 1.3s field, glyph, and copy sequence |
| Scroll | Artwork rotates and scales; title translates and skews | Field translates, scales, and differentially rotates; title translates |

Everything outside the hero is unchanged. The full comparison is in `PROTOTYPE-REFERENCE.md` section 6.

---

## 3. Composition and stacking order

From back to front:

| Layer | Element | Position |
| --- | --- | --- |
| 1 | Royal Blue hero field | Full hero |
| 2 | Optical field SVG | Absolute, `z-index: -1`, behind the wordmark but above the hero background |
| 3 | Top metadata | Relative, `z-index: 3` |
| 4 | Wordmark | Relative, `z-index: 4` |
| 5 | Tagline, body copy, CTA | Relative, `z-index: 5` |
| 6 | Hero footer metadata and rule | Relative, `z-index: 5` |
| 7 | Sticky navigation | `z-index: 30` |

The hero uses `isolation: isolate` and `overflow: hidden`, so the negative-z artwork stays inside the hero's stacking context and is clipped by the section boundary.

Layout:

- Hero is a flex column with `margin-top: auto` on the copy block. This pins the copy, CTA, and footer to the lower part of the hero while the wordmark keeps its viewport-relative top margin.
- Hero padding: `30px 5% 25px`.
- Default minimum height: `max(590px, calc(100svh - 58px))`. The 58px accounts for the navigation height.
- The wordmark is a single line. It is not split into multiple visual rows.
- The right metadata block receives a Royal Blue background patch so it remains readable if the field reaches it.

---

## 4. Artwork construction

### 4.1 Container and coordinate system

```text
.hero .object {
  position: absolute;
  top: 0;
  right: -8%;
  bottom: 49px;
  width: 77%;
  height: auto;
  z-index: -1;
  pointer-events: none;
}
```

The SVG:

```text
viewBox="0 0 720 650"
preserveAspectRatio="xMaxYMid meet"
aria-hidden="true"
focusable="false"
overflow: visible
```

The group origin is `translate(475 300)` in viewBox coordinates. At rest the group has no scale. `preserveAspectRatio="xMaxYMid meet"` anchors the visible drawing to the right edge and centers it vertically inside the container. The `right: -8%` offset and the hero `overflow: hidden` produce the right-edge crop.

### 4.2 Frame formula

For `i = 0 … 18`:

```text
width  = 535 - 14i
height = 324 - 8i
angle  = -19 + 7.2i
x      = -width / 2
y      = -height / 2
accent = (i % 6 === 0)
stroke = accent ? #FB5607 : #E9ECEF
stroke-width = accent ? 5.5 : 1.7
opacity = accent ? 1 : 0.86
fill = none
```

Each frame is a `<rect>` with no `rx`. All four corners are 90 degrees. The frame class uses `transform-box: fill-box; transform-origin: center`.

### 4.3 Frame table

| Index | Width | Height | Angle | Accent | Stroke |
| --- | --- | --- | --- | --- | --- |
| 0 | 535 | 324 | -19.0° | Yes | 5.5 |
| 1 | 521 | 316 | -11.8° | No | 1.7 |
| 2 | 507 | 308 | -4.6° | No | 1.7 |
| 3 | 493 | 300 | 2.6° | No | 1.7 |
| 4 | 479 | 292 | 9.8° | No | 1.7 |
| 5 | 465 | 284 | 17.0° | No | 1.7 |
| 6 | 451 | 276 | 24.2° | Yes | 5.5 |
| 7 | 437 | 268 | 31.4° | No | 1.7 |
| 8 | 423 | 260 | 38.6° | No | 1.7 |
| 9 | 409 | 252 | 45.8° | No | 1.7 |
| 10 | 395 | 244 | 53.0° | No | 1.7 |
| 11 | 381 | 236 | 60.2° | No | 1.7 |
| 12 | 367 | 228 | 67.4° | Yes | 5.5 |
| 13 | 353 | 220 | 74.6° | No | 1.7 |
| 14 | 339 | 212 | 81.8° | No | 1.7 |
| 15 | 325 | 204 | 89.0° | No | 1.7 |
| 16 | 311 | 196 | 96.2° | No | 1.7 |
| 17 | 297 | 188 | 103.4° | No | 1.7 |
| 18 | 283 | 180 | 110.6° | Yes | 5.5 |

Four accents is a deliberate hierarchy. The original used six accents across 22 frames, which flattened the distinction between accent and secondary geometry.

### 4.4 Resolved static state

At rest the field is:

```text
group:  translate(475 300) scale(1)
frame i: translate(0 0) rotate(angle) scale(1)
```

No frame is rotated by a continuous animation. No frame has a corner radius. The only motion is the opening reveal and the scroll-linked transformation.

---

## 5. Boundaries and clipping

### 5.1 Measured field bounds

These are browser measurements from the resolved static state, in page coordinates.

| Viewport | Hero height | Field box | Field right edge | Right crop | Gap below hero top | Gap above hero bottom |
| --- | --- | --- | --- | --- | --- | --- |
| 1440 × 900 | 842 | 745.8 × 586.2 | 1618.4 | 178.4 | 72.9 | 182.9 |
| 1024 × 768 | 710 | 621.7 × 488.7 | 1156.8 | 132.8 | 60.7 | 160.6 |
| 390 × 844 | 794 | 374.3 × 294.2 | 557.7 | 167.7 | 223.6 | 276.2 |
| 320 × 640 | 590 | 305.3 × 240.0 | 455.0 | 135.0 | 151.5 | 198.5 |

The field always extends beyond the right edge of the hero. The right crop is intentional.

### 5.2 Top edge

The container is anchored at `top: 0`, but the outermost frame sits below the hero top at the tested static sizes: 61–73px at tablet and desktop, and 152–224px on mobile. The field crosses the top edge only as the scroll transformation expands and lifts it. During that state the group reaches `y = 260` with `scale = 1.27`, so the frame bounding box extends above the viewBox and is clipped by the hero.

The approved direction calls for cropping at the top and right. The right crop is literal in the source. The static top crop is not. UNF-005 must preserve the top-anchored, upward-bleeding composition and the right crop. If a stronger static top crop is required, that is an owner decision against this measurement, not a value to invent.

### 5.3 Bottom edge

The object container stops `49px` above the hero bottom. The frames end well above that in the static state; at 1440px the field bottom is 724px while the hero bottom is 907px. The field reaches the CTA row (704–800px) but not the footer rule (854px). The hero's `overflow: hidden` clips at the section boundary, not through the middle of the artwork.

Do not add a horizontal mask, a fade, or a hard cut through the field. Do not shorten the object box in a way that decapitates the lower frames.

### 5.4 Text protection

- Wordmark: `z-index: 4`, in front of the field. At 1440px the field starts at x = 872.6, so the first four letters sit on clear blue and the field passes behind the last two letters and the period.
- Top metadata: `z-index: 3`. The right block has a solid Royal Blue background and is aligned to the start, so it remains readable if the field moves under it.
- Copy and CTA: `z-index: 5`. At 1440px and 1024px the field and copy occupy separate columns. At 390px there is a 62px vertical gap. At 320px the field overlaps the top-right corner of the tagline by about 16px vertically and 44px horizontally; the text is in front and remains legible, but the corner is crowded.
- Footer metadata: no overlap at tested sizes.

---

## 6. Wordmark and typography hierarchy

### 6.1 Wordmark proportions

The wordmark uses:

```text
font-size: clamp(50px, 21cqw, 440px)
font-weight: 1000
letter-spacing: -0.095em
line-height: 0.76
white-space: nowrap
margin: clamp(95px, 17vh, 190px) -1% 30px
```

Two different proportions were measured against the reference, and both are recorded because they are different quantities:

| Viewport | Font size | h1 block box | Site width | Block-box ratio | Glyph-run ratio (measured) |
| --- | --- | --- | --- | --- | --- |
| 1440 | 302.4px | 1312.7px | 1430px | 91.8% | ~95.68% |
| 1024 | 215.0px | 930.9px | 1014px | 91.8% | ~95.68% |
| 390 | 81.9px | 348.8px | 380px | 91.8% | ~95.68% |
| 320 | 67.2px | 284.6px | 310px | 91.8% | ~95.68% |

The **91.8%** figure describes the measured **h1 block box** (the element's border box, which is also the basis of the specimen's width-calibration target). The **rendered glyph run** — the actual text advance — is approximately **95.68% of the container** in the tested Chromium/Windows environment. Earlier documents that cited 91.8% as the rendered wordmark proportion were describing the block box. Both measurements are environment-specific, not universal browser behavior.

The `-1%` side margins let the lockup bleed slightly outside the 5% text padding. The orange period is part of the lockup and is included in the width. The approved production direction is the **lockup-width direction**: the glyph-run proportion is the visual target, and Archivo Black at the approved baseline reproduces the 95.68% glyph-run ratio at 1440, 1024, 768, 390, and 320 CSS pixels in the tested environment (measured in UNF-004B through the production token set).

**Implementation note (UNF-005A).** In the reference source the `.wordmask` block is sized to the h1 box (about 91.8%) with `overflow: hidden`, so it clips the trailing period: at 1440 the period span spans 1364.4–1436.4 and the mask ends at 1371.4. Production sizes the mask to the lockup instead, which preserves the vertical clip boundary the opening needs, restores the 95.68% run, and keeps the period visible as required by acceptance criterion 1. See `DESIGN.md` section 9A.

**Implementation note (UNF-005B, owner-approved).** The owner asked for more breathing room between the period and the right edge. The hero therefore renders at `clamp(50px, 20.6cqw, 440px)`, a 1.9% reduction that produces about 2% clearance (29.1px at 1440, 6.2px at 320) while the glyph run settles at 93.86% of the page. The `--type-wordmark-size` token keeps the 21cqw reference baseline for the foundation specimens. Family, weight, tracking, leading, and the −1% bleed are untouched, and the mask clipping correction above still applies.

### 6.2 Supporting hierarchy

| Role | V1.1+ declaration | Measured at 1440 |
| --- | --- | --- |
| Tagline | `clamp(24px, 4.5cqw, 66px)`, weight 900, tracking `-0.05em`, line height `0.91` | 64.8px |
| Body copy | `clamp(12px, 1.2cqw, 17px)`, line height 1.5, max width 310px | 17px |
| Top metadata | `10px/1.5 monospace`, tracking `0.04em` | 10px |
| Nav labels | `10px monospace` | 10px |
| Logo | `22px`, weight 1000, tracking `-1.8px`, line height 0.8 | 22px |
| Footer metadata | `10px/1.5 monospace` | 10px |

The tagline breaks into two lines: `FORM IS` and `TEMPORARY.` The body copy holds a measure of roughly 30–40 characters at desktop and narrows on mobile.

### 6.3 Typography status

**Approved and implemented.** The prototype's "1000" weight is not a real Arial weight; in the tested Chromium/Windows environment the rendered metrics strongly match Arial Black, a metric-derived identification not confirmed through direct CDP platform-font inspection.

The owner approved the typography direction in UNF-004A and UNF-004B implemented it: Archivo Black 400 for the wordmark and monumental display, Archivo 900/800 for editorial headings, Archivo 900 Italic (true italic) for the kinetic accent, Arial/Helvetica for body copy, and IBM Plex Mono 400 for navigation and metadata. The wordmark is judged by the lockup-width direction: Archivo Black at the approved baseline reproduces the reference glyph-run proportion (about 95.68% of the container) at the tested widths, and its caps render approximately 4.35% shorter than the measured reference face at the same size — a documented, accepted difference with no `scaleX`, glyph compression, or extreme tracking compensation. Display roles carry a 0.1em word-spacing correction restoring the reference's rendered word gap (Archivo's space glyph is 0.18em versus Arial's 0.278em). See `DESIGN.md` section 6 for the full record.

Do not use Barlow Condensed, a narrow display face, synthetic bold, or a horizontally scaled wordmark to imitate the prototype.

---

## 7. Navigation and CTA

### 7.1 Navigation

- Solid Royal Blue, sticky, `z-index: 30`.
- `padding: 15px 5%`, `border-bottom: 1px solid #e9ecef55`.
- Logo `UNFORM.` at 22px with an orange period.
- Links: `WORK`, `STUDIO`, `IN MOTION`, `LET'S TALK ↗`.
- `LET'S TALK ↗` is a filled Nitro Orange control with Royal Blue text and `10px` padding.
- The navigation is usable from the first frame of the opening. No loader blocks it.
- The approved reference does not include adaptive section-based colors. Do not add them without approval.
- The V4.1-R2 homepage reference adds a mobile navigation disclosure with section links, an expanded state, and Escape-to-close behavior. Preserve this approved navigation treatment when production navigation is integrated; it does not change the hero composition or choreography.

### 7.2 CTA

- Circular Nitro Orange button, bottom right of the copy row.
- Size `clamp(65px, 7.5cqw, 96px)`; glyph `clamp(38px, 4.4cqw, 57px)`.
- Royal Blue arrow on Nitro Orange.
- Hover: `rotate(35deg) scale(1.08)` over `0.25s`. Hover is an enhancement; the button is fully usable without it.
- Accessible name: `Explore campaign`.
- The circle is the only rounded element. It is a control, not a decorative card.

### 7.3 Footer

- `SCROLL TO EXPERIENCE` and `01 / ∞`.
- `margin-top: clamp(32px, 6vh, 64px)`, `padding-top: 12px`, `border-top: 1px solid #e9ecef60`.
- The footer rule closes the hero without masking the field.

---

## 8. Responsive behavior

The hero uses container queries on `.site`, not viewport media queries. Production should preserve the relative composition. Do not copy viewport-specific pixel values literally.

| Condition | Values |
| --- | --- |
| Default | Hero `min-height: max(590px, calc(100svh - 58px))`; object `77%`, `right: -8%`, `top: 0`, `bottom: 49px`; wordmark `21cqw`, top margin `clamp(95px, 17vh, 190px)`, bottom margin `30px`; copy `54%`; tagline `clamp(24px, 4.5cqw, 66px)`; body `clamp(12px, 1.2cqw, 17px)`, max `310px`; CTA `clamp(65px, 7.5cqw, 96px)`; footer margin `clamp(32px, 6vh, 64px)` |
| `max-width: 700px` | Hero `min-height: max(510px, calc(100svh - 58px))`; object `94%`, `right: -18%`, `top: 22px`, `bottom: 54px`; wordmark `21cqw`, top margin `clamp(120px, 21vh, 190px)`, bottom `24px`; copy `62%`; tagline `clamp(24px, 5.2cqw, 40px)`; body max `185px`; footer margin `35px` |
| `max-width: 420px` | Hero `min-height: max(470px, calc(100svh - 50px))`, `padding-top: 24px`; object `116%`, `right: -37%`, `top: 42px`, `bottom: 64px`; wordmark `21cqw`, top margin `clamp(110px, 20vh, 165px)`; copy `64%`; tagline `27px`; body max `155px`; CTA `58px`; footer margin `28px`; non-contact nav links hidden |

The wordmark scales continuously at 21% of the container width. It reaches the 440px maximum at a container width of about 2095px. At 320px it is 67.2px and still fits.

The field's height is driven by the hero, not a fixed 390px. This is what gives the composition its extended vertical presence on tall viewports.

---

## 9. Opening choreography

### 9.1 Sequence

| Time | Event |
| --- | --- |
| 0ms | The 19-frame field begins its reveal from a smaller, offset, extra-rotated state |
| 130ms | The first glyph (`U`) begins rising from below its mask |
| 192–502ms | Remaining glyphs begin at 62ms intervals |
| 850ms | Supporting copy begins fading and rising |
| 920–1172ms | Frames settle at their final angle and scale |
| 1202ms | Last glyph (`period`) finishes |
| 1310ms | Copy finishes; the resolved composition holds |

Total opening: approximately 1.31s. There is no loader and no intentional delay. Navigation and links are usable from the first frame.

### 9.2 Frame reveal

The frame reveal is driven by a master progress value that runs from 0 to 1 over 1300ms. For frame `i`:

```text
v = easeOut((opening * 1300 - i * 14) / 920)
easeOut(x) = 1 - (1 - x)^3
x = clamp(0, 1, x)

translateX = (i - 9) * p * 3 + (1 - v) * 55
translateY = (i - 9) * p * 1.4 - (1 - v) * 24
rotate     = angle + p * (27 + 2.1i) + (1 - v) * 45
scale      = 0.52 + 0.48v
opacity    = baseOpacity * v
```

During the opening `p` is 0, so the reveal is:

- Start at scale 0.52.
- Start 55 user units to the right and 24 user units above the final position.
- Start 45° beyond the final rotation.
- Fade from 0 to the frame's base opacity.

The per-frame delay is 14ms. The reveal duration per frame is 920ms. The easing is cubic ease-out. The frame field resolves from the outside in, with later frames still moving as the first frames settle.

### 9.3 Wordmark reveal

- Seven spans: `U`, `N`, `F`, `O`, `R`, `M`, and the orange period.
- Each span starts at `translateY(112%)` and ends at `0`.
- Duration 700ms, delay `130 + 62i` ms.
- Easing `cubic-bezier(0.2, 0.8, 0.2, 1)`.
- The wordmark sits inside `.wordmask` with `overflow: hidden`, `padding-bottom: 0.14em`, and `margin-bottom: -0.14em`. The padding protects the period and descender area from being clipped while the mask still hides the incoming glyph.
- The h1 carries `aria-label="UNFORM."`; the visual glyph spans are `aria-hidden="true"`. A screen reader reads the wordmark once.

### 9.4 Copy reveal

- `opacity: 0 → 1`, `translateY(16px) → 0`.
- Duration 460ms, delay 850ms.
- Same cubic-bezier easing.
- The CTA and footer metadata are not separately animated; they are part of the copy block's reveal or already visible.

### 9.5 Perceptual behavior to reproduce

The production opening should feel like the field resolving and the wordmark locking into place, then the copy arriving. The order matters:

1. Field geometry resolves.
2. Wordmark rises through its mask.
3. Supporting copy arrives last.

Do not add bounce, elastic, overshoot, blur, particles, or a loading screen. Do not delay navigation. Do not animate the hero on every route return.

### 9.6 Fallback

The final composition is the default state. If JavaScript or motion fails, the field, wordmark, copy, CTA, and footer are visible and usable. The opening is an enhancement, not a gate.

The prototype injects frames with JavaScript, so the artwork is absent when scripting is disabled. Production must render the frames in markup.

**Verified recovery (UNF-005V).** The entrance start is deferred until the display faces are ready or the 700ms bound expires. If that deferred start throws, production kills the paused timeline, restores the static field, clears the opening inline styles, and logs a controlled error, so the wordmark and copy are not left hidden. A partial setup failure restores the attribute state and lets the scoped GSAP context revert its resources. Evidence is in [`HERO-VERIFICATION.md`](HERO-VERIFICATION.md).

---

## 10. Scroll transformation: FORM / DEFORM / REFORM

### 10.1 Progress mapping

```text
p = clamp(0, 1, scrollTop / (heroHeight * 0.85))
```

- At `p = 0`, the hero is resolved: **FORM**.
- Between 0 and 1, the field deforms: **DEFORM**.
- As the hero leaves and the manifesto arrives, the composition releases: **REFORM**.
- The transformation is reversible. Scrolling back restores the exact initial state.

There is no pin. The hero scrolls normally. The field transformation is tied to native scroll progress, not time.

### 10.2 Transforms

Group:

```text
translate(475 - 66p, 300 - 40p)
scale(1 + 0.27p)
```

Frame `i`:

```text
translateX = (i - 9) * 3p
translateY = (i - 9) * 1.4p
rotate     = angle + p * (27 + 2.1i)
scale      = 1
```

Title:

```text
translateY(-42p px)
```

The outer frames rotate less than the inner frames. The center of the field rotates furthest, which opens the geometry rather than spinning it as a rigid object. The whole field shifts left and up while expanding. The wordmark moves up more slowly than the field.

### 10.3 Sampled states

| p | Group transform | Frame 0 angle | Frame 18 angle | Title offset |
| --- | --- | --- | --- | --- |
| 0 | `translate(475 300) scale(1)` | -19.0° | 110.6° | 0 |
| 0.25 | `translate(458.53 290.02) scale(1.0674)` | -12.26° | 126.77° | -10.48px |
| 0.50 | `translate(441.99 280.0) scale(1.135)` | -5.50° | 143.01° | -21.0px |
| 1 | `translate(409 260) scale(1.27)` | 8.0° | 175.4° | -42px |

At 1440 × 900 the hero is 842px tall, so the transformation completes after about 716px of scroll. At 390 × 844 the hero is 794px tall, so it completes after about 675px.

### 10.4 Reversibility evidence

The scroll state was sampled at 0, 25%, 50%, and 100%, then returned to 0. The group returned to `translate(475 300) scale(1)`, frame 0 returned to `-19°`, frame 18 returned to `110.6°`, and the title returned to `translateY(0)`. No state accumulated.

### 10.5 Prohibited motion

- No continuous idle rotation.
- No unrelated morphing.
- No bounce, spring, or elastic easing.
- No particles.
- No generic 3D tilt or perspective.
- No scroll hijacking.
- No mandatory pinning.
- No change to the sharp-corner geometry.

The field must remain rectilinear throughout the transformation. Rotating a rectangle is allowed; rounding its corners is not.

---

## 11. Reduced motion

The static composition is the reduced-motion composition.

- All frames visible at their final angles and scale 1.
- Group at `translate(475 300) scale(1)`.
- Wordmark at `translateY(0)` with no glyph animation.
- Copy visible at full opacity.
- CTA and navigation visible and usable.
- No scroll-linked transformation. The hero scrolls normally.
- No marquee-like ambient motion in the hero.

Source behavior:

- CSS sets `.hero .glyph { transform: none !important }` and `.hero .object { opacity: 1 !important }`.
- The global reduced-motion reset removes animation and transition durations and sets `scroll-behavior: auto`.
- The hero media query is checked at runtime. A change listener cancels the opening animation frame, cancels the glyph and copy animations, sets the opening to its final value, and redraws.
- The rest of the prototype's JavaScript captures the reduced-motion preference once at load. It does not re-evaluate nav, gallery, or campaign behavior after a change; CSS media queries still handle animation and transition durations.

Production requirements:

- Use `gsap.matchMedia()` for `(prefers-reduced-motion: reduce)` and a no-preference branch.
- On a runtime change to reduce: kill the opening timeline and scroll trigger, clear inline transforms, and show the final state.
- On a runtime change back: either keep the final state and enable scroll, or replay only if the owner approves. Do not replay automatically on every preference flip.
- Remove the media query listener on unmount.
- Do not hide content behind an animation that may not run.

---

## 12. Production implementation strategy

### 12.1 Component ownership

- The hero is one section component with one root ref.
- It owns its opening timeline and its ScrollTrigger.
- The app shell owns the single Lenis instance and the ScrollTrigger integration.
- No global selectors, no module-level timelines, no React state on animation frames.

### 12.2 Static markup

Render the field as inline SVG in React:

- A typed array of 19 frame records.
- `<rect>` elements with `x`, `y`, `width`, `height`, `fill="none"`, `stroke`, `strokeWidth`, `opacity`, and a class or data attribute for accents.
- No `rx`.
- `aria-hidden="true"` and `focusable="false"` on the SVG.
- The wordmark as seven spans inside a mask, or as a single text node if the opening is implemented with SplitText. Prefer explicit spans: they preserve the accessible label and avoid SplitText wrappers on a 300px display face.
- The CTA is a real `<button>` or `<a>` with an accessible name.
- The final composition is the CSS default. Use `gsap.from()` so a failed script leaves the final state.

### 12.3 Opening

One timeline, built in `useLayoutEffect` inside a `gsap.context()`:

- Frames: set each frame's final rotation to `angle`, then animate `from` `scale: 0.52`, `x: 55`, `y: -24`, `rotation: angle + 45`, `autoAlpha: 0`; duration 0.92s, stagger 0.014s, `power3.out`.
- Glyphs: duration 0.7s, stagger 0.062s, delay 0.13s, from `yPercent: 112`, `power3.out` or the equivalent cubic-bezier.
- Copy: duration 0.46s, delay 0.85s, from `y: 16`, `autoAlpha: 0`.
- Total 1.31s. Do not add a loader.
- If the timeline is interrupted, the final state must still be reachable.

SVG transforms use user units. If the production code uses GSAP `x`/`y`/`rotation` on SVG elements, set `svgOrigin` or `transformOrigin` deliberately. If it writes `transform` attributes from a progress object, use `quickSetter` and keep the math identical to section 9.2.

### 12.4 Scroll

- One ScrollTrigger tied to the hero root.
- Map progress to the formulas in section 10.2. The prototype completes at 85% of the hero height; reproduce that mapping, not a generic full-hero range.
- Use `scrub: true`. Do not add a second smoothing layer on top of Lenis.
- Animate only `transform` and `opacity`.
- No pin. No `position: fixed` hero.
- No layout reads inside the scroll callback. ScrollTrigger supplies progress.
- `invalidateOnRefresh: true` so the 0.85 range recalculates after resize and font load.
- Kill the trigger on unmount and before a route change.

### 12.5 Lenis

- One instance at the app shell.
- `lenis.on('scroll', ScrollTrigger.update)`.
- Drive Lenis from the GSAP ticker.
- Keep native scroll as the source of truth.
- Disable smoothing under reduced motion.
- If Lenis fails, the hero still scrolls and the static composition remains.

### 12.6 Accessibility

- The SVG is decorative and hidden from assistive technology.
- The h1 exposes `UNFORM.` once.
- The CTA has a real accessible name.
- No autofocus on the wordmark.
- Navigation and skip link are usable from the first frame.
- Focus is never covered by the field or the sticky header. Use `scroll-padding-top` equal to the nav height.
- Do not use Nitro Orange focus indicators on Whiteout. Use Royal Blue on light fields and Whiteout on Royal Blue.
- The field is `pointer-events: none`.
- The hero must remain readable at 200% zoom and 400% reflow.

### 12.7 StrictMode and cleanup

- Build the context in `useLayoutEffect`; revert it in cleanup.
- Remove the media query listener.
- Cancel any `requestAnimationFrame` handle.
- Clear inline transforms and `will-change`.
- Register teardown before the entrance is built. A partial setup failure must restore direct attribute writes before being reported; a deferred start failure must restore the static composition and release the paused timeline.
- Do not create ScrollTriggers at module scope.
- Verify that a double mount does not create a second timeline or a second trigger.

---

## 13. Performance constraints

- 19 rectangles, four accent strokes, 15 secondary strokes. This is a light SVG.
- Animate the group and the 19 frame transforms, not individual paths or filters.
- No blur, shadow, gradient, blend mode, or backdrop filter.
- No per-frame React state.
- No synchronous `getBoundingClientRect` in a scroll handler.
- Promote only the field group and the title with `will-change` during the opening; remove it after.
- Keep the hero in the initial route bundle. It is not a reason to load the experience engine.
- Measure long tasks during the opening and during scroll on a mid-range device.
- Do not claim 60fps or Core Web Vitals results without measurement.

---

## 14. Visual acceptance criteria for UNF-005

The hero passes only when all of these hold:

1. The wordmark's rendered glyph run occupies about 95.68% of the visible site width at 1440, 1024, 390, and 320 CSS pixels (the h1 block box measures about 91.8% at the same widths; both are environment-specific measurements), and no glyph or the period is clipped.
2. The h1 exposes `UNFORM.` once to assistive technology; the decorative field is hidden.
3. The field has exactly 19 sharp-corner rectangles with the widths, heights, and angles in the frame table.
4. Exactly four frames use the 5.5px Nitro Orange stroke; the other fifteen use the 1.7px Whiteout stroke at 86% opacity.
5. No frame has a corner radius. No frame is rounded to avoid clipping.
6. The field is anchored to the top and right, cropped at the right edge by roughly 133–178px at the tested desktop and tablet widths, and extends into the lower-right hero area alongside the CTA.
7. There is no horizontal mask, fade, or cut through the middle of the field.
8. The wordmark remains the dominant element; the field does not reduce the legibility of the tagline, body copy, navigation, or footer.
9. The static composition is complete and usable with JavaScript disabled and with reduced motion enabled.
10. The opening follows the field, glyph, copy order and completes in about 1.31s without blocking navigation.
11. Scrolling deforms the field and moves the title as specified, with no pin, no idle rotation, no bounce, and no 3D effect.
12. Scrolling back to the top restores the exact initial transform.
13. Reduced-motion users get the static composition, all copy, the CTA, and the navigation.
14. Runtime reduced-motion changes do not leave a partial animation state.
15. The navigation remains solid Royal Blue. No adaptive section colors or unapproved mobile menu appear.
16. No unauthorized color, font, dependency, or decorative effect is introduced.
17. The hero has no long task over 50ms during the opening or scroll on the reference mid-range device.
18. StrictMode produces no duplicate timeline or ScrollTrigger.
19. No timeline, trigger, listener, or animation frame survives unmount.
20. No production implementation is claimed until UNF-005 is authorized and verified.

---

## 15. Open questions

1. Does the owner require a stronger static top crop than the source produces? The right crop is literal; the top crop currently appears only during scroll.
2. Should the 320px tagline/field overlap be resolved by narrowing the copy, moving the field, or accepting the overlap because the text is in front?
3. Does the hero opening replay after returning from `/work/:slug` or `/experience/in-motion`? The current documents say no repeated entrance animations.
4. Should the production wordmark use explicit glyph spans or SplitText? Explicit spans preserve the approved mask and accessibility; SplitText adds wrappers and cleanup cost.
5. ~~Which typographic candidate matches the prototype's Arial Bold cap height and stem width without synthetic bold?~~ Resolved in UNF-004A/004B: Archivo Black at the approved baseline matches the reference glyph-run proportion; the ~4.35% cap-height difference is documented and accepted.
6. ~~Does the mobile header need a full navigation treatment before UNF-007?~~ Resolved in the approved V4.1-R2 prototype: preserve its mobile disclosure menu and keyboard behavior when production navigation is integrated.
