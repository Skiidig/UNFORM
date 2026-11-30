# UNFORM Motion Specification

| Field | Value |
| --- | --- |
| Project | UNFORM |
| Checkpoint | UNF-008R, cinematic motion refinement |
| Motion status | Owner-approved and implemented in production |
| Installed runtime | GSAP 3.15.1 with ScrollTrigger; Lenis 1.3.29. SplitText and Flip deferred. |
| References | Existing production hero and V1.1+ for the hero; V4 full-bleed HTML for IN MOTION geometry; V4.1-R2 for remaining homepage motion |
| Authority | Owner decisions override this document |

The approved R2 prototype is frozen and development-only. UNF-008R updates the timing and easing in the UNF-008 production choreography. Earlier records retain their original measurements. See [`PROTOTYPE-REFERENCE.md`](PROTOTYPE-REFERENCE.md), [`PROTOTYPE-V41-VERIFICATION.md`](PROTOTYPE-V41-VERIFICATION.md), and [`HERO-SPEC.md`](HERO-SPEC.md).

## UNF-008R timing and easing

| Sequence | Refined motion |
| --- | --- |
| Hero | The optical assembly runs for 2.14s. Translation leads the counter-rotation and expansion. Masked glyphs rise with cubic ease-in-out and the orange period enters over 720ms with sine easing. The field starts on the first animation frame and the CTA and navigation are available throughout. |
| Marquee | The same seamless loop runs at 50 px/s. The integrated pause control, visibility suspension, and static reduced-motion layout carry forward. |
| IN MOTION | Overlapping quintic curves maintain continuous velocity and acceleration across compression, separation, and reconstruction. The orange wipe spans 25–46% and Whiteout spans 59–79.5%. The recoil is shallower, while the main burst retains its displacement. The canvas uses the same direct, reversible scroll progress and 225/200/180svh travel. |
| Fine pointer | Sine deceleration settles the hero field in 940ms and the canvas in 1.02s. Existing displacement bounds and cleanup apply. |
| Editorial and artwork | Manifesto 1.48s, first homepage cover 1.12s, project artwork 1.18s, work index title 580ms, and closing 1.73s. The title masks and diagonal artwork crops keep their final compositions. |
| Controls | Decorative hover motion runs at about 500ms. The capability panel opens in 420ms and closes in 260ms. The mobile menu appears immediately while its labels settle over 420ms. Keyboard focus and functional state changes remain immediate. |

Edge measured the field settling in 2.14s at 1440×900 and 390×844, and the marquee at 50.1 px/s on desktop. All three plates matched the V4 opening and closing geometry at both sizes. The grid was already in place at 97.7% progress, and travelling back to FORM reproduced the opening pose exactly. A scripted canvas traversal registered zero Long Tasks in both desktop and mobile emulation. Physical-device performance was not measured.

## UNF-008 production choreography

Timing and easing in this record are the final owner-approved values after the UNF-008R refinement above. The measurements describe the initial UNF-008 verification pass.

| Section | Change from the earlier production sequence |
| --- | --- |
| Hero | Four orange frames lead counter-rotating clusters. The optical field starts on the first animation frame, while the masked letters enter in measured beats and the period lands last. A bounded local-font wait applies to the type. As the hero scrolls away, the field compresses, shears, and opens while the wordmark lifts. Fine-pointer travel uses a separate, easing layer. |
| Marquee | The R2 scroll mapping gives way to a seamless 50 px/s loop over the measured width of one repeat. The entire strip is one keyboard-operable toggle with a visible Pause/Resume label. The loop stops while the user has paused, while the strip is offscreen, or while the document is hidden. Reduced motion uses a wrapping static statement. |
| Manifesto | Three fixed masks replace the single fade-and-rise. The middle line enters from above. The final line lands before the orange underline extends, followed by the supporting copy. |
| IN MOTION | The V4 FORM pose and 6×4 UNFORM grid anchor alternating compression, separation, recoil, and outward bursts. The orange wipe runs across 25–46% of progress and the Whiteout wipe across 59–79.5%. The 24 rectangles realign by diagonal groups. Each rectangle updates one SVG transform shared by all plates. The chapter labels sit above the wipes, and the italic line stays within the available width on narrow screens. Scroll travel remains 225/200/180svh. Pointer response fades to zero before the final grid. |
| Selected Work and project routes | A diagonal mask introduces the first homepage cover, and the existing SVGs shift within their crops on fine-pointer hover. The index headline and project artwork get their own short entrance on fresh route entry. The router commits the destination, focus, and scroll immediately. Back and Forward restore the saved position with the incoming route entrance skipped. Native gallery scrolling and snap positions stay in use. |
| Capabilities and navigation | The existing one-panel disclosure has distinct open and close timings, with the rotating bar and content tied to the same state. The mobile menu opens from the header edge. The header, project links and arrows, hero CTA, and back-to-top move their marks within fixed targets. |
| Closing | The three title lines move through their own masks. The last period has a short independent settling beat. The contact note and footer are in normal flow throughout. |

GSAP and ScrollTrigger own the scoped entrances and scroll sequences. The marquee uses one native Web Animation with resize and visibility observers inside the shared motion context. The shared reduced-motion preference reverts active scroll choreography and exposes the static layouts. Site copy, fonts, route destinations, and the three base colors follow their approved baselines.

Focused Edge verification at 1440×900, 390×844, and 320×700 covered the hero entrance, both wipe boundaries, the gallery, all project routes, the closing, and reduced motion. The initial marquee pass sampled 76.2 px/s before UNF-008R set 50 px/s; keyboard pause held the measured offset while Enter resumed it. The canvas returned to identical frame transforms at the same scroll position in reverse. Back restored the sampled 520px route offset exactly, and a cross-route Studio link placed the section at the measured 66px header edge. No horizontal overflow or application console errors were observed. A scripted 1.4s canvas traversal registered zero Long Tasks in the desktop and mobile-emulation samples. Physical-device performance remains unmeasured.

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
| Interruption | Marquee | Constant-speed lateral loop with integrated pause |
| Statement | Manifesto | Slow, weighted reveals |
| Portal | IN MOTION | Build, then a deliberate threshold |
| Evidence | Selected Work | Lateral, browsing rhythm |
| Structure | Capabilities | Compact, functional disclosure |
| Release | Contact | Large, calm closing statement |

The continuous IN MOTION homepage canvas is the climax. It gets the most spatial ambition and the strictest performance budget. The surrounding sections prepare for it and return to composure afterward.

---

## 3. Motion Hierarchy

| Tier | Purpose | Examples | Budget |
| --- | --- | --- | --- |
| Narrative | Carries the signature story | IN MOTION canvas, opening assembly | Largest, still bounded |
| Orientation | Explains structure and location | Hero scroll, route transitions, gallery progress | Moderate |
| Editorial | Controls reading rhythm | Manifesto line reveals, closing statement | Small, repeated sparingly |
| Feedback | Confirms interaction | Links, accordion, buttons, focus | Immediate, under 200ms perceived |
| Editorial | Section-level editorial motion | Marquee, entrance reveals | Bounded and pausable |

The marquee is one constant-speed loop the reader can pause, and it suspends itself while offscreen or while the page is hidden. No other looping background animation, floating shapes, or perpetual cursor effects are approved.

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
| M-03 | Marquee | Visibility and playback | Native Web Animation loop | Editorial |
| M-04 | Editorial reveals | Scroll into view | ScrollTrigger once | Editorial |
| M-05 | Horizontal work gallery | Scroll and controls | ScrollTrigger plus native scroll | Orientation |
| M-06 | Shared-element project transition | Navigation | Flip | Narrative |
| M-07 | IN MOTION canvas | Continuous document scroll | Reversible interpolation | Narrative |
| M-08 | Capability accordion | User action | Height and opacity tween | Feedback |
| M-09 | Closing sequence | Scroll into view | Masked type reveal | Editorial |
| M-10 | Route transitions | Navigation | Overlay or Flip | Orientation |
| M-11 | Section anchors | Navigation to a section | Queued request, direct write | Orientation |

### 5.1 Reference coverage

| Sequence | Reference evidence |
| --- | --- |
| M-01 | V1.1+ has a 1.31s field, glyph, and copy opening |
| M-02 | V1.1+ maps 85% of the hero height to a reversible field and title transform |
| M-03 | V1.1 is historical context. R2 used bounded scroll-driven translation; UNF-008 replaced it with a pausable constant-speed loop (refined to 50 px/s in UNF-008R) |
| M-04 | V1.1 reveals `.reveal` blocks from 25px below over 0.65s at threshold 0.12 |
| M-05 | V1.1 uses a native horizontal snap track with 75%/87% cards and 75% button steps |
| M-06 | No shared-element transition. Projects open in a modal |
| M-08 | Instant `display` toggle with `aria-expanded`; no height tween |
| M-09 | Only the shared `.reveal` transition |
| M-10 | R2 is a single-page prototype with project detail dialogs; it defines no production route transitions |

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

- **Narrative purpose:** Carry lateral momentum from the hero into the manifesto.
- **Trigger:** The strip is visible and playback is enabled.
- **Interaction model:** The full strip toggles pause and resume with a pointer, Enter, or Space.
- **Mechanism:** A linear animation translates exactly one measured repeat at 50 px/s. Decorative copies cover the viewport through the entire cycle.
- **Animated properties:** `transform` only.
- **Spatial behavior:** One full-width typographic strip with seamless visual repetition. No scroll interception.
- **Reduced motion:** Static, readable approved text.
- **Performance risks:** Measure the track on layout changes and avoid layout reads in a hot scroll callback.
- **Fallback:** Static strip.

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

### M-07 IN MOTION Canvas

- **Narrative purpose:** Make IN MOTION the continuous full-bleed signature section of the homepage.
- **Trigger:** Natural document scroll across the canvas, continuously reversible.
- **Interaction model:** Subtle pointer-responsive artwork. No entry action, Focus Mode, timed playback, playback surface, or chapter jump control.
- **Geometry:** Exactly 24 persistent rectangles following the V4 reference. Preserve identity through nested formation, optical expansion, horizontal fragmentation with sinusoidal vertical offsets, and the ordered 6-column by 4-row reconstruction. All palette plates share identical geometry.
- **Choreography:** Reference interpolation at 0–23%, 23–61%, 61–91%, and 91–100%, with sharp diagonal color wipes, monumental kinetic typography, and intentional desktop cropping with responsive protections.
- **Scroll travel:** 225svh desktop, 200svh at widths ≤700px, 180svh at widths ≤480px, pending production usability verification.
- **Implementation:** `src/components/in-motion/useInMotionChoreography.ts` drives the sticky canvas through scoped ScrollTrigger updates. The canvas fits the dynamic viewport below the measured header. Travel uses `svh` at all three breakpoints.
- **Reduced motion:** Three static chapters use the same geometry. Switching modes maps scroll position through the chapter being read. Live reduced/full switching remains a required UNF-006V check.
- **Contrast:** The Whiteout period on Nitro Orange is a decorative mark. Chapter metadata uses full-opacity Royal Blue on Nitro Orange, and the progress fill uses Royal Blue on Whiteout for legibility.
- **Performance risks:** 24 synchronized forms across palette plates and mobile rendering. Measure on the agreed device before making performance claims.
- **Fallback:** The same three readable chapters appear whenever canvas setup fails.

#### Chapter intents

1. **Nothing Stands Still.** Establish instability. A figure or type block refuses to settle. The visitor feels movement before understanding it.
2. **Break the Frame.** Rupture the container. Type and image cross the frame edge. Scale jumps and negative space open. The grid is stressed, not abandoned.
3. **Beyond Form.** Resolve. Motion slows, the palette settles into Royal Blue and Whiteout, and the wordmark returns as a provisional mark. The ending is calm, not a mic drop.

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

**Implemented (UNF-007B).** `src/components/capabilities/Capabilities.tsx` uses the R2 interaction exactly: one panel at a time, item 01 open on load, and clicking the open item closes every panel. The panel is a CSS `grid-template-rows: 0fr → 1fr` transition at 320ms, so no timeline, no measurement and no cleanup exists to leak; the global reduced-motion reset turns it into an instant state change. State is carried by `aria-expanded`, the rendered panel, and the trigger sign's rotation, not by colour alone. Native button activation means Enter and Space need no handler.

### M-09 Closing Sequence

- **Narrative purpose:** End on the studio's invitation. The typography settles rather than performs.
- **Trigger:** Contact section enters the viewport, once.
- **Interaction model:** Passive, with a minimal closing contact CTA immediately available.
- **Mechanism:** Masked line reveal on the closing statement, plus a rule that draws across the grid. No looping motion. The reference uses only the shared `.reveal` transition; the masked line reveal is a production proposal.
- **Animated properties:** `transform`, `opacity`, `scaleX` on rules.
- **Spatial behavior:** Lines rise into place. The rule extends from the left edge. The contact CTA appears with the final line.
- **Duration:** 0.6 to 1.0 seconds total.
- **Easing:** `power3.out`.
- **Desktop:** Full reveal.
- **Mobile:** Shorter distance, no rule animation.
- **Reduced motion:** Final state immediately.
- **Keyboard and focus:** The contact CTA is focusable before the animation completes. Do not animate its hit area.
- **Lifecycle:** Trigger once, then kill. Revert wrappers on unmount.
- **Performance risks:** Full-width rule scaling can repaint; use a transform on a pseudo-element.
- **Fallback:** Static closing statement.

**Implemented (UNF-007B).** `src/components/closing/Closing.tsx` reveals the title once — 24px rise plus opacity, 650ms, `power3.out` — matching the reference, where the closing title is the only `.reveal` element in the section. The tween is paused at construction and played by a scoped, once-only ScrollTrigger inside the section's own `useMotionContext`, so it is reverted on unmount and is not built at all under reduced motion. Nothing loops, nothing is timed, and the contact placeholder and footer are static HTML whose hit areas never move. `BACK TO TOP` scrolls through the runtime, which degrades to a native jump under reduced motion.

### M-10 Route Transitions

- **Narrative purpose:** Maintain spatial continuity between the studio site, the work index, and a case study.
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

**Implemented (UNF-007A, extended in UNF-007B).** Route transitions ship without an overlay or Flip: the approved direction favours immediacy, so the entry commits, focus moves to `main`, the live region announces the route, the recorded offset is written once, and only then is the incoming document refreshed. Anchor navigation follows the same ownership rule: `useAnchorScroll` on the homepage waits for `document.fonts.ready` and one `runtime.settle()` refresh, then scrolls through `scrollTo` with the measured header height subtracted. The offset is a single programmatic write, not a scroll animation, and reduced motion takes the native path. Any Back, Forward, or newer navigation cancels the pending request, so restoration never competes with an anchor.

### M-11 Section Anchors

- **Narrative purpose:** Move the reader to the section the header promised, without a full page load and without landing under the sticky bar.
- **Trigger:** A header or in-page link to `#studio`, `#in-motion`, or `#contact`, from the homepage or from `/work` and `/work/:slug`.
- **Mechanism:** A queued anchor request in `src/router/anchor.ts`, resolved on the homepage only after fonts and a ScrollTrigger refresh have settled; position is `target.top + scrollY - getHeaderHeight()`.
- **Animated properties:** None. The position is written directly through the scroll runtime.
- **Duration:** None. Reduced motion is identical because there is no animation to remove.
- **Keyboard and focus:** Focus moves to the section heading with `preventScroll` so the announcement and the Tab order follow the scroll.
- **Lifecycle:** One request at a time; consuming is id-based so a late resolver cannot retire a newer request; `popstate` clears pending requests before the store notifies.
- **Failure mode:** If fonts never resolve or the runtime is disposed, the callback still runs, and a browser-native hash jump remains the fallback.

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
- A disposed API is inert: `scrollTo` returns early, `refresh` and `syncOffset` do nothing.
- `settle(after)` runs one callback after the next coalesced `ScrollTrigger.refresh()`, inside the same animation frame, so a measured position reflects the refreshed trigger ranges rather than the pre-refresh ones. Waiters are queued, not ordered, and are flushed once. If the runtime is disposed, the callback runs immediately instead of being dropped. Calling `settle` while a refresh is already scheduled does not schedule a second frame: the waiter joins the pending flush.
- `syncOffset()` adopts the wrapper's current native offset as the runtime's own and re-measures the limit. Route transitions write the landing offset with `window.scrollTo` because only the browser knows the incoming document's real range; the immediate park that cancels in-flight smoothing suppresses the resulting native scroll event, so the runtime must be told to re-read the offset. Without it the next gesture would start from offset `0`.

Reduced motion uses native document scrolling with no application-owned Lenis instance. If the Lenis module fails to load or is disabled, the page must scroll natively with no missing content.

---

## 9. Reduced Motion

**Owner requirement.** Reduced motion is not an afterthought. Fresh-load Edge desktop and mobile emulation passed in the reported R2 verification. Live switching back to full motion was intermittent under Edge mobile emulation. UNF-006B and UNF-006V must test live preference changes both ways.

- CSS resets animation and transition durations under `prefers-reduced-motion: reduce`.
- The shared preference store (`motionPreferences.ts`) owns the only media-query listener. `useMotionPreference` re-renders on a runtime change without a reload. Initial reads happen during render, so a reduced-motion load never creates Lenis.
- `useMotionContext` does not call decorative setup at all under reduced motion; no timeline, ScrollTrigger, pin, or inline transform is created. Reverting the previous context restores the static DOM and CSS.
- The shell disposes Lenis and its ticker callback on a change to reduced motion, leaving native document scrolling, and restores one runtime when the preference returns.
- The hero opening renders its final state. The reference sets `heroOpening = 1`, cancels the opening frame and Web Animations, and draws the resolved field. The hero scroll transform is disabled.
- The marquee is a static readable strip.
- The gallery becomes a vertical list.
- IN MOTION becomes a static full-bleed canvas with its content available.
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
| Marquee | 50 px/s pausable loop | 50 px/s pausable loop | 50 px/s pausable loop | Static |
| Gallery | Horizontal native snap | Horizontal native snap | Native swipe, 87% cards | Vertical list |
| IN MOTION | 225svh reversible scroll canvas | 200svh at ≤700px; 180svh at ≤480px | Same, subject to usability verification | Static canvas |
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
- Split motion code into an appropriate section chunk where this improves the initial route without delaying content.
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
4. The marquee keeps its readable text, can be paused and resumed from the keyboard, and stops when offscreen, hidden, or under reduced motion.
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
