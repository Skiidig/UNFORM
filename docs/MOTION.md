# UNFORM Motion Specification

| Field | Value |
| --- | --- |
| Project | UNFORM |
| Checkpoint | UNF-003V, motion foundation integration verification |
| Motion status | Foundation implemented and verified; production sequences not implemented |
| Installed runtime | GSAP 3.15.1 with ScrollTrigger; Lenis 1.3.29. SplitText and Flip deferred. |
| References | `references/UNFORM-v1.1-plus-hero.html` for the hero; `references/UNFORM-prototype-v1.1.html` for other sections |
| Authority | Owner decisions override this document |

The motion foundation exists in `src/motion/`: central plugin registration, one shell-owned Lenis runtime, a shared motion-preference store, a scoped context hook, and a scroll helper with a native fallback. M-01 (hero opening) and M-02 (hero scroll transformation) are implemented in `src/components/hero/` and verified in [`HERO-VERIFICATION.md`](HERO-VERIFICATION.md). Every other sequence in section 6 remains a provisional engineering proposal pending implementation and owner approval. The full reference record is in [`PROTOTYPE-REFERENCE.md`](PROTOTYPE-REFERENCE.md); the hero is specified in [`HERO-SPEC.md`](HERO-SPEC.md); foundation verification evidence is in [`MOTION-VERIFICATION.md`](MOTION-VERIFICATION.md).

---

## 1. Motion Philosophy

Motion exists to do four jobs:

1. **Narrate.** It carries the studio's argument that form is temporary and structure keeps moving.
2. **Orient.** It shows where a section begins, where it ends, and how one idea hands off to the next.
3. **Express.** It gives the brand weight, rhythm, and spatial character.
4. **Confirm.** It gives immediate feedback for interaction.

Motion that does none of these is removed.

The character is sharp, rhythmic, precise, and physical. Entrances resolve quickly. Scrubbed sequences track the scroll position without lag. Nothing floats, bounces, or drifts for atmosphere. There is no elastic easing, no spring overshoot, and no idle animation.

The opening must never wait on a fake loader. Content renders first; motion reveals it. If motion fails, the page still works.

---

## 2. Narrative Rhythm

The homepage alternates pressure and release:

| Phase | Section | Rhythm |
| --- | --- | --- |
| Arrival | Hero | Fast assembly, then stillness |
| Interruption | Marquee | Continuous lateral pressure |
| Statement | Manifesto | Slow, weighted reveals |
| Portal | IN MOTION | Build, then a deliberate threshold |
| Evidence | Selected Work | Lateral, browsing rhythm |
| Structure | Capabilities | Compact, functional disclosure |
| Release | Contact | Large, calm closing statement |

The IN MOTION experience is the climax. It gets the most spatial ambition and the strictest performance budget. Everything before it prepares the transition; everything after it returns to composure.

---

## 3. Motion Hierarchy

| Tier | Purpose | Examples | Budget |
| --- | --- | --- | --- |
| Narrative | Carries the signature story | IN MOTION chapters, opening assembly | Largest, still bounded |
| Orientation | Explains structure and location | Hero scroll, route transitions, gallery progress | Moderate |
| Editorial | Controls reading rhythm | Manifesto line reveals, closing statement | Small, repeated sparingly |
| Feedback | Confirms interaction | Links, accordion, buttons, focus | Immediate, under 200ms perceived |
| Ambient | Optional continuous motion | Marquee only | Requires pause control |

Ambient motion is limited to the marquee. No looping background animation, floating shapes, or perpetual cursor effects.

---

## 4. Global Engineering Rules

**Implemented foundation plus mandatory rules.**

- GSAP owns imperative animation. React owns structure and state. Do not drive animation through React state on every frame.
- One component owns the timeline for its own subtree. No global timeline that reaches into unrelated sections.
- Scope every selector with a root ref or `gsap.context()`. Use `useMotionContext`. Do not use bare document-wide selectors.
- The shared motion preference comes from `useMotionPreference`. Decorative setup is gated by `useMotionContext`; do not add a second media-query listener. `gsap.matchMedia()` remains available inside a setup function for responsive variants that need their own revert.
- Animate `transform`, `opacity`, and `clip-path` by default. Avoid `width`, `height`, `top`, `left`, `margin`, and `box-shadow` except for measured disclosure height.
- Use `gsap.quickTo()` or `quickSetter()` for pointer-driven values. Do not create a tween per pointer event.
- Do not use `will-change` as a permanent style. Add it during the animation and remove it after.
- Do not call `ScrollTrigger.refresh()` inside scroll or resize handlers without debouncing. Call the shell runtime's coalesced `refresh()` after fonts, critical images, and route layout settle.
- No scroll hijacking. Lenis smooths native scroll; it must not intercept and replace it.
- Content is visible by default. Reveal animations start from an already readable state or run immediately on mount. Never leave content hidden behind a trigger that may not fire.
- Every animated behavior has a no-motion equivalent.

---

## 5. Sequence Inventory

| ID | Sequence | Primary trigger | Mechanism | Tier |
| --- | --- | --- | --- | --- |
| M-01 | Opening assembly | First load | Timeline | Narrative |
| M-02 | Hero scroll transformation | Scroll | ScrollTrigger scrub | Orientation |
| M-03 | Marquee | Time | GSAP loop or CSS | Ambient |
| M-04 | Editorial reveals | Scroll into view | ScrollTrigger once | Editorial |
| M-05 | Horizontal work gallery | Scroll and controls | ScrollTrigger plus native scroll | Orientation |
| M-06 | Shared-element project transition | Navigation | Flip | Narrative |
| M-07 | IN MOTION chapters | Scroll and chapter controls | Pinned scrub sequence | Narrative |
| M-08 | Capability accordion | User action | Height and opacity tween | Feedback |
| M-09 | Closing sequence | Scroll into view | Masked type reveal | Editorial |
| M-10 | Route transitions | Navigation | Overlay or Flip | Orientation |

### 5.1 Reference coverage

| Sequence | Reference evidence |
| --- | --- |
| M-01 | V1.1+ has a 1.31s field, glyph, and copy opening |
| M-02 | V1.1+ maps 85% of the hero height to a reversible field and title transform |
| M-03 | V1.1 has an 18s linear CSS marquee with no pause control |
| M-04 | V1.1 reveals `.reveal` blocks from 25px below over 0.65s at threshold 0.12 |
| M-05 | V1.1 uses a native horizontal snap track with 75%/87% cards and 75% button steps |
| M-06 | No shared-element transition. Projects open in a modal |
| M-07 | A 6.5s four-state modal sequence: FORM, SHIFT, MOVE, UNFORM |
| M-08 | Instant `display` toggle with `aria-expanded`; no height tween |
| M-09 | Only the shared `.reveal` transition |
| M-10 | No route transitions. The prototype has one page and modals |

---

## 6. Sequence Specifications

### M-01 Opening Assembly

- **Narrative purpose:** Establish the optical field, the wordmark, and the studio's physical weight in one decisive entrance.
- **Trigger:** First mount of the homepage. Not a loader. Not a timer gate.
- **Interaction model:** Non-blocking. Navigation and links are operable during and after the sequence.
- **Approved reference behavior (V1.1+):** The 19-frame field begins immediately. The wordmark glyphs begin at 130ms and follow at 62ms intervals. The supporting copy begins at 850ms. The field settles by about 1172ms, the last glyph by 1202ms, and the copy by 1310ms. The navigation is not animated. There is no loader.
- **Mechanism:** A single GSAP timeline. Frame field first, then staggered masked glyphs, then supporting copy. The reference uses Web Animations for the glyphs and copy and a 1300ms progress loop for the frames. Production uses one GSAP timeline instead.
- **Animated properties:** `transform` and `opacity`. The glyph mask is an `overflow: hidden` wrapper, not a per-glyph `clip-path`.
- **Spatial behavior:** Frames start at `scale(0.52)`, offset 55 user units right and 24 up, rotated 45° beyond their final angle, and fade in. Glyphs rise from `translateY(112%)` inside their mask. Copy rises 16px and fades in. The composition resolves into the static hero.
- **Duration:** 1.31s total. Frame master 1.30s, per-frame reveal 0.92s with a 14ms stagger. Glyphs 0.70s with a 62ms stagger and 130ms lead-in. Copy 0.46s at 850ms.
- **Easing:** Glyphs and copy use `cubic-bezier(0.2, 0.8, 0.2, 1)`. The frame reveal uses cubic ease-out. Production may use `power3.out` or an equivalent; no overshoot, bounce, or elastic.
- **Desktop:** Full sequence at the approved scale.
- **Mobile:** The reference keeps the same frame count, glyph count, and 1.31s timing. Production may shorten travel distances if testing requires it, but must preserve the field → glyph → copy order and the resolved composition.
- **Reduced motion:** Render the final state immediately. No transform, no stagger, no scroll-linked opening.
- **Keyboard and focus:** Do not trap focus. The skip link and navigation are usable from the first frame. Do not autofocus the wordmark.
- **Lifecycle:** Build in `useLayoutEffect` with a scoped context. Revert on unmount. Kill the timeline before re-init. In StrictMode, the second mount must not stack a second timeline.
- **Performance risks:** SplitText wrappers on a very large wordmark, promoting every frame, and simultaneous layer promotion. Keep the wordmark as explicit spans or a single text node. Animate the field group and 19 frame transforms; do not add filters.
- **Fallback:** The static hero is the default state. If the timeline fails or JS is unavailable, the field, wordmark, copy, CTA, and navigation are visible and usable. Production must render the frames in markup because the prototype injects them with JavaScript.

**Implemented (UNF-005B).** `src/components/hero/useHeroMotion.ts` builds one paused GSAP timeline inside the hero's `useMotionContext` scope. The field is driven by a 1.3s progress tween that writes attribute transforms from the reference formula (`src/components/hero/heroMotion.ts`); the seven glyph spans and the copy block use GSAP property tweens with the approved `cubic-bezier(0.2, 0.8, 0.2, 1)` evaluated exactly, not approximated by `power3.out`. The pre-entrance states are applied with `gsap.set` at setup, because `from()` tweens positioned on a paused timeline are not rendered until the playhead reaches them. Playback waits for the `Archivo Black` 400 and `Archivo` 900 faces with a 700ms bound. The sequence runs once per document: a completed, interrupted, deep-scroll, or reduced-motion load all count as played, and the marker is set on the first rendered tick rather than at setup so StrictMode's setup/cleanup/setup cycle still plays it. Measured on the production page: glyph 6 settles at 1202ms, frame 0 at about 910ms, frame 18 at about 1172ms, copy at about 1308ms. UNF-005V confirmed one timeline and one ScrollTrigger during the entrance, the pre-entrance pose before first paint, and the same timing after the recovery guard was added. If the deferred start throws, the guard kills the paused timeline, restores the static composition, and logs a controlled error instead of leaving the wordmark masked and the copy invisible. See [`HERO-VERIFICATION.md`](HERO-VERIFICATION.md).

### M-02 Hero Scroll Transformation

- **Narrative purpose:** Turn the resolved poster into a passage. The field deforms and the wordmark lifts as the visitor moves into the manifesto.
- **Trigger:** Scroll through 85% of the hero height. The reference has no pin.
- **Interaction model:** Native scroll drives progress. No wheel interception.
- **Approved reference mapping:** `p = clamp(0, 1, scrollTop / (heroHeight * 0.85))`. At 1440 × 900 the hero is 842px tall, so the transform completes after about 716px. At 390 × 844 it completes after about 675px.
- **Mechanism:** ScrollTrigger with `scrub: true`. Map progress to a group transform and 19 frame transforms. Do not add a second smoothing layer on top of Lenis.
- **Animated properties:** SVG transforms, `translateY` on the title. No layout properties. No filters.
- **Spatial behavior:** The group moves from `(475, 300)` to `(409, 260)` and scales from 1 to 1.27. Each frame shifts laterally by `(i - 9) * 3p` and vertically by `(i - 9) * 1.4p`. Each frame adds `p * (27 + 2.1i)` degrees of rotation, so the inner frames rotate further than the outer frames. The title moves up 42px. The field opens, expands, and crops further at the right and top.
- **Duration:** Tied to scroll distance, not time. No independent duration.
- **Easing:** Linear mapping. The deformation is controlled by scroll position, and reversing the scroll reverses the state.
- **Desktop:** Full range.
- **Mobile:** The reference applies the same mapping at all widths. Production keeps it and verifies performance; if the range must be reduced, document the change and preserve FORM, DEFORM, and REFORM.
- **Reduced motion:** No scrub. The hero remains static and scrolls normally.
- **Keyboard and focus:** All hero links remain focusable. Focus must not be obscured by the transformed field. Test tabbing while the hero is mid-scroll.
- **Lifecycle:** Create in a context tied to the hero. Kill the trigger and revert transforms on unmount. `invalidateOnRefresh` after resize and font load.
- **Performance risks:** Writing 19 SVG transforms per scroll frame, layout reads in the scroll handler, and too many promoted layers. Use ScrollTrigger progress, not `getBoundingClientRect`, inside the callback. The reference writes attributes in `onscroll`; production must not.
- **Fallback:** Static hero with normal document flow. Scrolling back to the top restores the exact initial transform.

**Implemented (UNF-005B).** One ScrollTrigger with `start: 0` and `end: hero.offsetHeight * 0.85`, `invalidateOnRefresh: true`, writing attribute transforms from `onUpdate`/`onRefresh`. There is no scrub tween: the callback writes the value for the current progress in the same tick, which is the same 1:1 mapping `scrub: true` would produce without a second interpolation layer between Lenis and the DOM. Progress is read from ScrollTrigger, never from `getBoundingClientRect`, and the 19 writes happen only when the progress changes. Verified forward and backward at 0, 0.25, 0.5, 0.75, and 1: the group lands on `translate(409 260) scale(1.27)`, frame 0 resolves to 8°, frame 18 to 175.4°, and the title to −42px, with identical values on the way back. The scroll channel and the opening channel live on separate elements (`.hero__field-scroll` / `.hero__frame-motion` versus `.hero__frame-open`), so a reader who scrolls during the entrance gets both without either overwriting the other. UNF-005V re-measured the same mapping, reverse traversal, and resize recalculation (716px → 604px at 1024 × 768). The current production document is shorter than the range and reaches only `p ≈ 0.263`; the full range was exercised with a temporary runtime spacer and removed. See [`HERO-VERIFICATION.md`](HERO-VERIFICATION.md).

### M-03 Marquee

- **Narrative purpose:** Apply lateral pressure between the hero and the manifesto. The studio does not stand still.
- **Trigger:** Time-based, only while the marquee is in view.
- **Interaction model:** Continuous movement with a visible pause and play control. Pause on hover and focus as a courtesy. The prototype has no pause control; production must add one.
- **Mechanism:** CSS animation or a GSAP `xPercent` loop. Duplicate the track and mark the duplicate `aria-hidden="true"`. Pause with `animation-play-state` or timeline pause.
- **Animated properties:** `transform: translate3d()` only.
- **Spatial behavior:** One horizontal track, seamless wrap. No vertical drift.
- **Duration:** The reference runs 18 seconds per loop. Production may keep 18–28 seconds pending readability. The 18s reference speed is the current evidence, not a locked value.
- **Easing:** Linear.
- **Desktop:** Full-width track.
- **Mobile:** Same copy, slower loop, or static stack if width makes reading hostile.
- **Reduced motion:** Static block containing both phrases. No control needed because nothing moves.
- **Keyboard and focus:** Pause control is a real button with an accessible name and visible focus. It must not steal focus on load. Duplicated text is hidden from assistive technology.
- **Lifecycle:** Stop the loop when the section leaves the viewport. Remove listeners and kill the tween on unmount.
- **Performance risks:** Repainting a long text track, layout thrash from measuring width, and duplicate content read twice by screen readers.
- **Fallback:** Static two-line statement.

### M-04 Editorial Reveals

- **Narrative purpose:** Give the manifesto and other editorial statements a reading rhythm. The line is revealed as the idea lands.
- **Trigger:** Element enters the viewport, once.
- **Interaction model:** Passive. No interaction required.
- **Mechanism:** SplitText into lines, wrap each line in an overflow mask, animate `yPercent` from 100 to 0 with a stagger. Use ScrollTrigger `once: true`. The reference uses a single `.reveal` transition on the whole block, not line splitting; production may split for a stronger editorial rhythm.
- **Animated properties:** `transform` and `opacity`. Avoid animating `clip-path` on every line if the mask wrapper already clips.
- **Spatial behavior:** Lines rise into place from below their mask. No horizontal movement.
- **Duration:** The reference uses 0.65s from 25px below for the whole block. Production line reveals: 0.5 to 0.8 seconds per line, stagger 0.05 to 0.08s, total under 1.4 seconds for a statement.
- **Easing:** `power3.out`; the reference uses `cubic-bezier(0.2, 0.8, 0.2, 1)`.
- **Desktop:** Line-level reveals.
- **Mobile:** Fewer lines per group and a shorter stagger.
- **Reduced motion:** Text visible immediately. No splitting required.
- **Keyboard and focus:** Text remains selectable and readable. Do not leave `aria-hidden` wrappers or duplicated text in the accessibility tree.
- **Lifecycle:** Revert SplitText on unmount and on breakpoint changes. Debounce re-splitting. Kill the trigger after it fires.
- **Performance risks:** Splitting large paragraphs, re-splitting on every resize, and leaving wrapper nodes behind.
- **Fallback:** Plain visible text.

### M-05 Horizontal Work Gallery

- **Narrative purpose:** Present the three concept projects as an editorial sequence rather than a card grid.
- **Trigger:** Scroll progress through the gallery, plus explicit previous and next controls.
- **Interaction model:** Native horizontal scroll where possible. On desktop, a pinned horizontal translation may be used. Keyboard arrows, visible buttons, and direct links must all work.
- **Mechanism:** Prefer a native scroll container with `scroll-snap-type` and a ScrollTrigger only for progress. If pinning is approved, pin the section and translate the track with `xPercent`, with a clear end state. The reference uses a native snap track with 75% project widths (87% at 420px) and button steps of 75% of the visible width. It does not pin.
- **Animated properties:** `transform` on the track, `opacity` for inactive metadata.
- **Spatial behavior:** Cards move laterally at reading speed. No card scaling or 3D rotation.
- **Duration:** Tied to scroll distance. Button navigation uses 0.5 to 0.8 seconds, matching the reference's smooth `scrollBy`.
- **Easing:** `power2.inOut` for buttons. Linear for scroll mapping.
- **Desktop:** Horizontal editorial gallery with visible progress and controls.
- **Mobile:** Vertical stack or native horizontal swipe with snap. Never a pinned horizontal track on a narrow viewport.
- **Reduced motion:** Vertical list, all projects visible, no translation.
- **Keyboard and focus:** Each project is a real link. Arrow keys move between items only when the gallery has focus. Focused cards scroll into view without hiding focus under the header. Do not trap focus.
- **Lifecycle:** Kill the pin and trigger on unmount. Recalculate on resize and font load. Remove scroll listeners.
- **Performance risks:** Pinning a tall section, translating large images, and refreshing ScrollTrigger during scroll.
- **Fallback:** Standard vertical list of project links.

### M-06 Shared-Element Project Transition

- **Narrative purpose:** Carry the project's artwork and title from the gallery into the case study, so the work feels continuous rather than replaced.
- **Trigger:** Activating a project link.
- **Interaction model:** Standard navigation. The transition is an enhancement, not a gate.
- **Mechanism:** GSAP Flip between the gallery card's media/title and the case study hero. Capture state before navigation, render the destination, then `Flip.from()`. The reference opens project details in a modal and has no Flip transition. Flip remains a production proposal.
- **Animated properties:** `transform`, `opacity`, `clip-path`.
- **Spatial behavior:** The media frame expands into the case study hero. The title moves and rescales into the new hierarchy.
- **Duration:** 0.5 to 0.7 seconds.
- **Easing:** `power3.inOut`.
- **Desktop:** Full shared-element transition.
- **Mobile:** Shorter crossfade or instant navigation. Avoid long flights across a small viewport.
- **Reduced motion:** Instant navigation. Focus moves to the case study heading.
- **Keyboard and focus:** Navigation must not wait for the animation. Move focus after the destination is committed. Announce the route change politely.
- **Lifecycle:** Abort an in-flight Flip when a new navigation starts. Revert Flip state on unmount. Clear timers.
- **Performance risks:** Large image decode during the flight, layout reads at the wrong time, and route content mounting late.
- **Fallback:** Normal route change with no shared element.

### M-07 IN MOTION Chapters

- **Narrative purpose:** Deliver the signature experience as a three-part argument about instability, rupture, and form beyond form.
- **Reference versus production:** The prototype runs a 6.5s four-state sequence inside a modal: FORM, SHIFT, MOVE, UNFORM. It is not the production experience. Production uses three chapters: Nothing Stands Still, Break the Frame, and Beyond Form. The four prototype states may inform kinetic motifs inside those chapters. Final choreography belongs to UNF-006.
- **Trigger:** Entry from `/experience/in-motion`, then scroll and chapter navigation.
- **Interaction model:** Native scroll drives progress. Chapter controls jump between chapters. An exit is always available. No wheel interception.
- **Mechanism:** ScrollTrigger with pinned stages and scrubbed timelines. One master timeline per chapter, scoped to that chapter. Chapter transitions use a shared moving element or a color-field cut.
- **Animated properties:** `transform`, `opacity`, `clip-path`, and limited `filter` on small media. No layout properties.
- **Spatial behavior:** Full-viewport stages, type crossing frame edges, duotone imagery scaling and blurring, then resolving into negative space.
- **Duration:** Each chapter maps to roughly 120 to 180vh of scroll. Total experience provisional at 4 to 6 viewport heights. Validate before locking.
- **Easing:** Linear scroll mapping with `power2.out` accents. No bounce.
- **Desktop:** Full pinned sequence with chapter progress.
- **Mobile:** Shorter chapters, fewer pinned stages, reduced media resolution. If pinning is unstable, fall back to stacked full-viewport scenes.
- **Reduced motion:** Three static chapters with all narrative copy, key images, and chapter navigation. No scrub, no pin, no blur.
- **Keyboard and focus:** Chapter navigation is a set of real buttons or links with current state exposed. Focus moves into each chapter heading on navigation. Provide a skip-to-end control. Do not trap focus in the experience.
- **Lifecycle:** Build each chapter in its own context. Kill triggers on route exit. Pause continuous timelines when the tab is hidden. Cancel image preloads that are no longer needed.
- **Performance risks:** Multiple pinned sections, large duotone images, blur filters, and long scrubbed timelines. This is the highest-risk surface in the project.
- **Fallback:** Static chapter pages with the same copy and imagery. The experience route must remain usable if Lenis or GSAP fails.

#### Chapter intents

1. **Nothing Stands Still.** Establish instability. A figure or type block refuses to settle. The visitor feels movement before understanding it.
2. **Break the Frame.** Rupture the container. Type and image cross the frame edge. Scale jumps and negative space open. The grid is stressed, not abandoned.
3. **Beyond Form.** Resolve. Motion slows, the palette settles into Royal Blue and Whiteout, and the wordmark returns as a provisional mark. The ending is calm, not a mic drop.

Transition principle: each chapter ends on a state the next chapter can physically continue. Use one carried element or a hard color cut. Do not use unrelated wipes between chapters.

### M-08 Capability Accordion

- **Narrative purpose:** Make the studio's offer scannable and let visitors open only what they need.
- **Trigger:** Click, tap, Enter, or Space on a capability trigger.
- **Interaction model:** Disclosure. One or more panels may be open. Default state is closed, or the first item open if the owner prefers.
- **Mechanism:** Measure the panel height and tween `height` plus `opacity`, or use a grid-row transition. Update `aria-expanded` before or with the visual change. The reference toggles `display: none`/`block` instantly and has no `aria-controls` or region; production adds the measured tween and the missing semantics.
- **Animated properties:** `height` (measured), `opacity`, and a small `y` on the content.
- **Spatial behavior:** Panel expands in place. The trigger stays fixed. No layout jump in surrounding sections.
- **Duration:** 0.25 to 0.4 seconds.
- **Easing:** `power2.out`.
- **Desktop:** Full accordion.
- **Mobile:** Same behavior with a larger touch target.
- **Reduced motion:** Instant open and close. No height tween.
- **Keyboard and focus:** Trigger is a `button` with `aria-expanded` and `aria-controls`. Panel has `role="region"` and an accessible name. Focus stays on the trigger. Optional arrow-key navigation follows the disclosure pattern.
- **Lifecycle:** Kill the tween when a new toggle starts. Remove inline height after opening so content can reflow. Clean up on unmount.
- **Performance risks:** Animating `height: auto`, measuring during scroll, and leaving fixed heights that clip content at 200% zoom.
- **Fallback:** Native disclosure with instant state change.

### M-09 Closing Sequence

- **Narrative purpose:** End on the studio's invitation. The typography settles rather than performs.
- **Trigger:** Contact section enters the viewport, once.
- **Interaction model:** Passive, with the inquiry action available immediately.
- **Mechanism:** Masked line reveal on the closing statement, plus a rule that draws across the grid. No looping motion. The reference uses only the shared `.reveal` transition; the masked line reveal is a production proposal.
- **Animated properties:** `transform`, `opacity`, `scaleX` on rules.
- **Spatial behavior:** Lines rise into place. The rule extends from the left edge. The inquiry control appears with the final line.
- **Duration:** 0.6 to 1.0 seconds total.
- **Easing:** `power3.out`.
- **Desktop:** Full reveal.
- **Mobile:** Shorter distance, no rule animation.
- **Reduced motion:** Final state immediately.
- **Keyboard and focus:** The inquiry control is focusable before the animation completes. Do not animate the control's hit area.
- **Lifecycle:** Trigger once, then kill. Revert wrappers on unmount.
- **Performance risks:** Full-width rule scaling can repaint; use a transform on a pseudo-element.
- **Fallback:** Static closing statement.

### M-10 Route Transitions

- **Narrative purpose:** Maintain spatial continuity between the studio site, the work index, a case study, and the experience.
- **Trigger:** Internal navigation.
- **Interaction model:** Standard links. Modified clicks, middle clicks, and direct URLs behave normally.
- **Mechanism:** A short overlay or a shared-element Flip where M-06 applies. Content mounts immediately beneath the transition. The reference has no router or route transition; this is a production proposal.
- **Animated properties:** `opacity`, `clip-path`, `transform`.
- **Spatial behavior:** A color field closes and opens, or the project media carries across. No full-page slide that delays reading.
- **Duration:** 0.35 to 0.6 seconds.
- **Easing:** `power2.inOut`.
- **Desktop:** Full transition.
- **Mobile:** Shorter or instant.
- **Reduced motion:** Instant route change.
- **Keyboard and focus:** Focus moves to the destination heading after commit. Announce the route. Never leave focus on a removed element. Restore scroll on back and forward.
- **Lifecycle:** Cancel any running transition before starting another. Kill ScrollTriggers from the outgoing route. Refresh the incoming route after layout. Clear timers and listeners.
- **Performance risks:** Double-rendering routes, leaked triggers, and focus landing before the destination exists.
- **Fallback:** Normal browser navigation with full page load.

---

## 7. GSAP Plugin Responsibilities

**Installed.**

| Plugin | Status | Responsibility | Constraints |
| --- | --- | --- | --- |
| Core | Registered by import | Timelines, tweens, context, ticker | No per-frame React state |
| ScrollTrigger | Registered in `src/motion/gsap.ts` | Scroll mapping, pinning, reveals, progress | One owner per trigger; scoped kills; refresh after layout |
| SplitText | Not registered | Line and word masks for editorial reveals | Register only with its first real consumer; revert on unmount and breakpoint changes |
| Flip | Not registered | Shared-element project and route transitions | Register only with its first real consumer; abort in-flight transitions |
| MorphSVG | Not registered | Only if a specific artwork transition cannot be done with transforms or clip-path | Requires written justification and owner approval |

Registration is centralized and idempotent. `gsap.registerPlugin(ScrollTrigger)` runs once per module evaluation; repeated calls after an HMR update are safe, and no timeline, tween, or ScrollTrigger is created at import time. GSAP 3.15.1 is published under the standard no-charge license. Do not assume plugin availability beyond the installed package.

---

## 8. Lenis Integration

**Implemented in `src/motion/scrollRuntime.ts` and `useScrollRuntime.ts`.** Lenis 1.3.29 is MIT licensed.

- One instance, created by `startScrollRuntime()` and owned by the app shell through `useScrollRuntime()`. Sections never receive the instance.
- `autoRaf: false`; Lenis is driven from the GSAP ticker with `lenis.raf(time * 1000)`, so ScrollTrigger and smoothing share one clock.
- `lenis.on('scroll', ScrollTrigger.update)`; the listener is removed with the same function reference before `destroy()`.
- `gsap.ticker.lagSmoothing(0)` while the runtime is active. Disposal restores GSAP's documented defaults of `500` and `33`. GSAP exposes no getter for a prior policy, so this is a documented reset, not a claim of restoring arbitrary settings.
- Native scroll remains the source of truth. No `overflow: hidden` is set on `body` or `html`; the Lenis stylesheet is the only global scroll styling.
- Refresh is coalesced to one animation frame. `document.fonts.ready` schedules a further refresh. Disposal cancels a pending frame and ignores late font callbacks.
- `scrollToTarget()` uses Lenis only under full motion with a live runtime, and otherwise calls `window.scrollTo({ behavior: 'instant' })`. Invalid targets return `false`; invalid offsets fall back to `0`; destinations are clamped to the document bounds. Both paths use one convention: an absolute document scroll position minus the optional sticky-header offset.
- Initialization is transactional. If Lenis construction or ticker registration throws, every resource created so far is removed, GSAP lag smoothing is restored, the error is logged, native scrolling continues, and the shell stays mounted.
- The runtime exists only under full motion. A preference change to reduced motion disposes it; changing back creates exactly one new instance without moving the document.
- A second `startScrollRuntime()` call logs a duplicate-start error and returns a no-op teardown; it never steals or kills the active runtime.
- A disposed API is inert: `scrollTo` returns early and `refresh` does nothing.

Reduced motion uses native document scrolling with no application-owned Lenis instance. If the Lenis module fails to load or is disabled, the page must scroll natively with no missing content.

---

## 9. Reduced Motion

**Owner requirement.** Reduced motion is not an afterthought.

- CSS resets animation and transition durations under `prefers-reduced-motion: reduce`.
- The shared preference store (`motionPreferences.ts`) owns the only media-query listener. `useMotionPreference` re-renders on a runtime change without a reload. Initial reads happen during render, so a reduced-motion load never creates Lenis.
- `useMotionContext` does not call decorative setup at all under reduced motion; no timeline, ScrollTrigger, pin, or inline transform is created. Reverting the previous context restores the static DOM and CSS.
- The shell disposes Lenis and its ticker callback on a change to reduced motion, leaving native document scrolling, and restores one runtime when the preference returns.
- The hero opening renders its final state. The reference sets `heroOpening = 1`, cancels the opening frame and Web Animations, and draws the resolved field. The hero scroll transform is disabled.
- The marquee becomes a static two-line statement. The reference only stops the animation, leaving one clipped line; production must show both phrases.
- The gallery becomes a vertical list.
- IN MOTION becomes three static chapters with all copy, imagery, and navigation.
- Accordions open and close instantly.
- Route transitions are instant.
- No content, action, or narrative detail is available only through motion.
- Respond to preference changes at runtime. Do not require a reload. The reference only handles runtime changes for the hero in JavaScript; its `red` constant is captured once, so JS-driven navigation, gallery, and campaign behavior do not update. CSS media queries still stop the marquee and transition durations. Production must re-evaluate all sequences.

---

## 10. Lifecycle, Cleanup, and Leaks

These rules are mandatory for UNF-003 onward.

### Duplicate triggers

- Each section creates its own triggers inside a scoped `gsap.context()`.
- Use a root ref and scoped selectors. Do not select globally.
- Mark initialized roots with a data attribute or a ref guard. Do not rely on module-level booleans that survive remounts.
- Kill the context's triggers on unmount. Do not call `ScrollTrigger.getAll().kill()` from a component.

### Orphaned timelines

- Store the timeline or context in a ref.
- In cleanup, call `ctx.revert()` and kill any standalone tweens.
- Remove event listeners with the same function reference used to add them.
- Cancel `requestAnimationFrame` handles and clear timeouts.
- Revert SplitText and Flip state.
- The prototype adds a `matchMedia` change listener, a `scroll` handler, and document-level keydown handling with no teardown because it never unmounts. Production must remove every listener with the same function reference.

### StrictMode

React StrictMode mounts, unmounts, and remounts effects in development. Therefore:

- Create animation only inside `useLayoutEffect` or `useEffect`, never during render.
- Cleanup must be idempotent and must fully revert the previous instance.
- Do not create Lenis, ScrollTrigger, or global tickers at module scope.
- Do not append permanent DOM nodes without removing them.
- Verify no doubled triggers after a hot reload.

### Route transitions

- Kill outgoing route triggers before the incoming route initializes.
- Do not initialize motion until the destination content exists.
- Cancel in-flight Flip transitions and transitions that outlive their route.
- Refresh ScrollTrigger after the destination layout and fonts settle.
- Restore focus and scroll only after the route is committed.

### Visibility and resize

- Pause continuous timelines when the document is hidden.
- Debounce resize handling and `ScrollTrigger.refresh()`.
- Re-split text only when the line-breaking breakpoint changes.
- Remove `will-change` after animation completion.

### Implemented ownership and cleanup

- `useMotionContext` creates one `gsap.context()` scoped to the component root and reverts it on unmount, on `setup` identity change, and on a motion-preference change.
- If `setup` throws, everything created synchronously before the throw is reverted, inline styles are restored, the error is logged, and other contexts and the runtime are untouched.
- Animations created after `setup` returns are not owned. Use `context.add()` or track and revert them explicitly.
- `useScrollRuntime` owns the Lenis instance for the shell's lifetime. Its cleanup removes the ticker callback, the scroll listener, and the instance, cancels a pending refresh frame, and restores GSAP lag smoothing.
- StrictMode's setup-cleanup-setup cycle was measured: one live instance, one owned ticker callback, one trigger per probe, and one preference subscription.
- Component-level HMR (Fast Refresh) preserves the single runtime. Editing a non-component motion module triggers a full document reload in Vite, so no orphaned runtime survives. Do not add custom `import.meta.hot.accept` handlers to `src/motion`.
- A second runtime start is refused and logged; the active runtime is never stolen.

### Development motion harness

- Entry: `/motion-dev.html`, source in `dev/motion/`. It is not imported by `src/` and is not a production build input.
- It renders `ShellHost`, which calls the real `useScrollRuntime`, not the production `App`.
- Probes use the real `useMotionContext`, `scrollToTarget`, and preference store. Harness-owned instrumentation wraps Lenis prototype methods and GSAP ticker methods to count live instances, subscriptions, callbacks, and refreshes, and can inject one runtime initialization failure.
- `?reduced=1` starts the harness with the reduced-motion media query simulated. The simulation intercepts only `(prefers-reduced-motion: reduce)`; every other media query delegates to the browser.
- The simulation is harness-only. It is not a product preference toggle and proves nothing about OS-level rendering on its own; real browser-level emulation evidence is recorded in `MOTION-VERIFICATION.md`.
- The harness reports 19 PASS, 0 FAIL, and 2 NOT RUN: keyboard focus visibility and keyboard interaction are manual checks and were performed with real key input outside the harness.
- Do not add a test framework, snapshot system, or additional entry point to the harness.

---

## 11. Responsive Motion

| Surface | Desktop | Tablet | Mobile | Reduced motion |
| --- | --- | --- | --- | --- |
| Opening | Full 1.31s field, glyph, copy sequence | Full sequence | Same field and glyph count; distance may shorten after testing | Final state |
| Hero scroll | Full field and title transform | Full range | Same mapping; verify performance | Static |
| Marquee | Continuous, 18s reference | Continuous | Slower loop or static stack | Static two-line block |
| Gallery | Horizontal native snap | Horizontal native snap | Native swipe, 87% cards | Vertical list |
| IN MOTION | Pinned chapters | Shortened pins | Stacked scenes | Static chapters |
| Shared element | Full Flip | Short Flip | Crossfade | Instant |
| Accordion | Height tween | Height tween | Height tween | Instant |

The reference applies the same hero transformation at every width. Production may reduce the range only with evidence, and must preserve the FORM, DEFORM, and REFORM progression.

Mobile is not a smaller desktop. Remove spatial effects that cost more than they communicate.

---

## 12. Performance Guidelines

- Animate compositor-friendly properties. Use FLIP for layout changes instead of animating layout.
- Keep the number of simultaneously animating elements low. A staggered reveal of 40 nodes is a performance decision, not a style decision.
- Avoid large `filter: blur()` surfaces and full-screen backdrop filters.
- Decode images before scrubbed sequences. Use `img.decode()` and preload only the first chapter.
- Use responsive media. Do not ship desktop-resolution frames to mobile.
- Split motion code into a route-level chunk. The initial route should not download the IN MOTION engine.
- Avoid promoting every section with `will-change` or `translateZ(0)`.
- Measure long tasks during scroll. Target no sustained task over 50ms on the reference device.
- The prototype's scroll handler reads `getBoundingClientRect` for the campaign art and writes SVG attributes synchronously. Production must use ScrollTrigger progress and batched transforms instead.
- The hero field is 19 stroked rectangles. It is light, but do not promote every frame or animate filters.
- Test on a mid-range Android device and with CPU throttling. Do not validate only on a fast desktop.
- Respect `Save-Data` and reduced motion by serving lighter media and fewer effects.
- Do not claim frame rates or Core Web Vitals results without measurement.

Provisional targets for later checkpoints: LCP at or under 2.5s, INP at or under 200ms, CLS at or under 0.1 at the 75th percentile; 60fps target on desktop, 30fps floor on constrained mobile during scrubbed sequences.

---

## 13. Future Motion Acceptance Criteria

A motion implementation is acceptable only when all of these hold:

1. The opening completes within 1.8 seconds and never blocks input. The reference is 1.31s.
2. Native scrolling works with Lenis disabled and with GSAP absent.
3. Reduced-motion users receive the same content, navigation, and actions.
4. The marquee has a working pause control.
5. The gallery is fully operable by keyboard and has a non-horizontal fallback.
6. The accordion exposes correct `aria-expanded` and region relationships.
7. Route changes move focus to the destination heading and announce the change.
8. No duplicate ScrollTriggers exist after ten route changes.
9. No timeline, listener, ticker callback, or SplitText wrapper survives unmount.
10. StrictMode produces no doubled animation or duplicate triggers.
11. Focus is never obscured by pinned or sticky content.
12. No scroll hijacking is present.
13. No layout shift is introduced by font loading or animation setup.
14. Scrubbed sequences hold a stable frame rate on the reference mid-range device.
15. All IN MOTION copy is available in the reduced-motion path.
16. The hero field uses 19 sharp-corner rectangles with four Nitro Orange accents, and no frame is rounded.
17. The hero scroll transformation is reversible and unpinned; returning to the top restores the exact initial transform.
18. The hero has no idle rotation, bounce, elastic easing, particles, or 3D effect.
19. The hero's static composition and artwork are present without animation and without JavaScript-injected artwork.
20. The hero opening does not replay on every route return unless the owner approves it.

UNF-003 may revise durations and mechanisms after prototyping. It may not weaken these criteria without owner approval.
