# UNFORM Motion Specification

| Field | Value |
| --- | --- |
| Project | UNFORM |
| Checkpoint | UNF-002, specification only |
| Motion status | Planned, not implemented |
| Planned runtime | GSAP 3.15.1, ScrollTrigger, SplitText, Flip, Lenis 1.3.29 |
| Authority | Owner decisions override this document |

No motion code exists in UNF-002. GSAP and Lenis are not installed. Every timing, distance, and easing below is a provisional engineering proposal pending UNF-003 prototyping and owner approval.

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

**Proposal.**

- GSAP owns imperative animation. React owns structure and state. Do not drive animation through React state on every frame.
- One component owns the timeline for its own subtree. No global timeline that reaches into unrelated sections.
- Scope every selector with a root ref or `gsap.context()`. Do not use bare document-wide selectors.
- Use `gsap.matchMedia()` for responsive and reduced-motion variants. Revert the context when conditions stop matching.
- Animate `transform`, `opacity`, and `clip-path` by default. Avoid `width`, `height`, `top`, `left`, `margin`, and `box-shadow` except for measured disclosure height.
- Use `gsap.quickTo()` or `quickSetter()` for pointer-driven values. Do not create a tween per pointer event.
- Do not use `will-change` as a permanent style. Add it during the animation and remove it after.
- Do not call `ScrollTrigger.refresh()` inside scroll or resize handlers without debouncing. Refresh after fonts, critical images, and route layout settle.
- No scroll hijacking. Lenis may smooth native scroll; it must not intercept and replace it.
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

---

## 6. Sequence Specifications

### M-01 Opening Assembly

- **Narrative purpose:** Establish the wordmark, the grid, and the studio's physical weight in one decisive entrance.
- **Trigger:** First mount of the homepage. Not a loader. Not a timer gate.
- **Interaction model:** Non-blocking. Navigation and links are operable during and after the sequence.
- **Mechanism:** A single GSAP timeline. Wordmark glyph or block assembly, then staggered masked typography, then artwork expansion, then subtitle and navigation reveal.
- **Animated properties:** `transform` (`y`, `scale`, `rotate` under 2 degrees), `opacity`, `clip-path` insets.
- **Spatial behavior:** Wordmark resolves from cropped bands into full letterforms. Artwork expands from a narrow registration frame to its editorial position. Navigation enters last from a short offset.
- **Duration:** 1.2 to 1.8 seconds total. Wordmark 0.6 to 0.9s, type stagger 0.06 to 0.1s per line, artwork 0.8 to 1.2s, navigation 0.3 to 0.5s with a short overlap.
- **Easing:** `expo.out` or `power4.out` for arrivals. No overshoot.
- **Desktop:** Full sequence at the approved scale.
- **Mobile:** Reduced distance and one fewer stagger layer. 0.8 to 1.2 seconds.
- **Reduced motion:** Render the final state immediately. No transform, no clip, no stagger.
- **Keyboard and focus:** Do not trap focus. The skip link and navigation are usable from the first frame. Do not autofocus the wordmark.
- **Lifecycle:** Build in `useLayoutEffect` with a scoped context. Revert on unmount. Kill the timeline before re-init. In StrictMode, the second mount must not stack a second timeline.
- **Performance risks:** SplitText wrappers on a very large wordmark, clip-path on a full-screen artwork, and simultaneous layer promotion. Keep the wordmark as text or a single SVG, not hundreds of nodes.
- **Fallback:** Static hero. If the timeline fails or JS is unavailable, the final composition is already present.

### M-02 Hero Scroll Transformation

- **Narrative purpose:** Turn the hero from a poster into a passage. The wordmark and artwork separate as the visitor moves into the manifesto.
- **Trigger:** Scroll position through the hero, roughly the first 60 to 100vh.
- **Interaction model:** Native scroll drives progress. No wheel interception.
- **Mechanism:** ScrollTrigger with `scrub: true` or a small numeric scrub. Map progress to transforms. Avoid pinning unless the composition needs a fixed stage.
- **Animated properties:** `y`, `scale`, `opacity`, `clip-path`, artwork `rotate` under 3 degrees.
- **Spatial behavior:** Wordmark shifts vertically at a slower rate than the page. Artwork expands or slides behind the type. Tagline fades before it leaves the viewport.
- **Duration:** Tied to scroll distance, not time. No independent duration.
- **Easing:** Linear mapping with eased sub-ranges. Do not add a second smoothing layer on top of Lenis.
- **Desktop:** Full parallax and scale range.
- **Mobile:** Disable parallax. Use a simple opacity or position handoff. Keep the hero shorter.
- **Reduced motion:** No scrub. Hero remains static and scrolls normally.
- **Keyboard and focus:** All hero links remain focusable. Focus must not be obscured by the transformed artwork. Test tabbing while the hero is mid-scroll.
- **Lifecycle:** Create in a context tied to the hero. `ScrollTrigger.kill()` and revert on unmount. Refresh after fonts load.
- **Performance risks:** Large text repaint, oversized transformed artwork, and too many promoted layers. Transform the artwork container, not each path.
- **Fallback:** Static hero with normal document flow.

### M-03 Marquee

- **Narrative purpose:** Apply lateral pressure between the hero and the manifesto. The studio does not stand still.
- **Trigger:** Time-based, only while the marquee is in view.
- **Interaction model:** Continuous movement with a visible pause and play control. Pause on hover and focus as a courtesy.
- **Mechanism:** CSS animation or a GSAP `xPercent` loop. Duplicate the track and mark the duplicate `aria-hidden="true"`. Pause with `animation-play-state` or timeline pause.
- **Animated properties:** `transform: translate3d()` only.
- **Spatial behavior:** One horizontal track, seamless wrap. No vertical drift.
- **Duration:** 18 to 28 seconds per loop, provisional. Slow enough to read both phrases.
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
- **Mechanism:** SplitText into lines, wrap each line in an overflow mask, animate `yPercent` from 100 to 0 with a stagger. Use ScrollTrigger `once: true`.
- **Animated properties:** `transform` and `opacity`. Avoid animating `clip-path` on every line if the mask wrapper already clips.
- **Spatial behavior:** Lines rise into place from below their mask. No horizontal movement.
- **Duration:** 0.5 to 0.8 seconds per line, stagger 0.05 to 0.08s. Total under 1.4 seconds for a statement.
- **Easing:** `power3.out`.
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
- **Mechanism:** Prefer a native scroll container with `scroll-snap-type` and a ScrollTrigger only for progress. If pinning is approved, pin the section and translate the track with `xPercent`, with a clear end state.
- **Animated properties:** `transform` on the track, `opacity` for inactive metadata.
- **Spatial behavior:** Cards move laterally at reading speed. No card scaling or 3D rotation.
- **Duration:** Tied to scroll distance. Button navigation uses 0.5 to 0.8 seconds.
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
- **Mechanism:** GSAP Flip between the gallery card's media/title and the case study hero. Capture state before navigation, render the destination, then `Flip.from()`.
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
- **Mechanism:** Measure the panel height and tween `height` plus `opacity`, or use a grid-row transition. Update `aria-expanded` before or with the visual change.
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
- **Mechanism:** Masked line reveal on the closing statement, plus a rule that draws across the grid. No looping motion.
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
- **Mechanism:** A short overlay or a shared-element Flip where M-06 applies. Content mounts immediately beneath the transition.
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

**Proposal. Not installed.**

| Plugin | Responsibility | Constraints |
| --- | --- | --- |
| Core | Timelines, tweens, context, matchMedia | No per-frame React state |
| ScrollTrigger | Scroll mapping, pinning, reveals, progress | One owner per trigger; scoped kills; refresh after layout |
| SplitText | Line and word masks for editorial reveals | Revert on unmount and breakpoint changes; avoid splitting body copy |
| Flip | Shared-element project and route transitions | Abort in-flight transitions; measure after layout |
| MorphSVG | Only if a specific artwork transition cannot be done with transforms or clip-path | Requires written justification and owner approval |

GSAP 3.15.1 is published under the standard no-charge license. Confirm the license terms for the intended use before production. Do not assume plugin availability beyond the installed package.

---

## 8. Lenis Integration

**Proposal. Not installed.** Lenis 1.3.29 is MIT licensed.

- Create one Lenis instance at the app shell, never per section.
- Use `autoRaf: false` and drive Lenis from the GSAP ticker so ScrollTrigger and smoothing share one clock.
- Connect `lenis.on('scroll', ScrollTrigger.update)`.
- Keep native scroll as the source of truth. Do not set `overflow: hidden` on `body` or `html`.
- Anchor navigation calls `lenis.scrollTo()` when Lenis is active and falls back to `element.scrollIntoView()`.
- Destroy Lenis on unmount and remove ticker callbacks and listeners.
- If the Lenis module fails to load or is disabled, the page must scroll natively with no missing content.
- Respect `prefers-reduced-motion`: disable smoothing and use native scroll.
- Do not add a second smoothing layer inside GSAP scrubs. Choose one source of smoothing.

Integration sketch, for UNF-003 only:

```ts
// Proposal. Do not add in UNF-002.
lenis.on('scroll', ScrollTrigger.update)
gsap.ticker.add((time) => lenis.raf(time * 1000))
gsap.ticker.lagSmoothing(0)
```

---

## 9. Reduced Motion

**Owner requirement.** Reduced motion is not an afterthought.

- CSS resets animation and transition durations under `prefers-reduced-motion: reduce`.
- JavaScript uses `gsap.matchMedia()` and checks the media query before creating scrubbed or pinned sequences.
- The opening renders its final state.
- The marquee becomes a static two-line statement.
- The gallery becomes a vertical list.
- IN MOTION becomes three static chapters with all copy, imagery, and navigation.
- Accordions open and close instantly.
- Route transitions are instant.
- No content, action, or narrative detail is available only through motion.
- Respond to preference changes at runtime. Do not require a reload.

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

---

## 11. Responsive Motion

| Surface | Desktop | Tablet | Mobile | Reduced motion |
| --- | --- | --- | --- | --- |
| Opening | Full assembly | Reduced stagger | Simplified, 0.8 to 1.2s | Final state |
| Hero scroll | Parallax and scale | Reduced range | Opacity handoff only | Static |
| Marquee | Continuous | Continuous | Slower or static | Static |
| Gallery | Horizontal, optional pin | Horizontal | Vertical or native swipe | Vertical list |
| IN MOTION | Pinned chapters | Shortened pins | Stacked scenes | Static chapters |
| Shared element | Full Flip | Short Flip | Crossfade | Instant |
| Accordion | Height tween | Height tween | Height tween | Instant |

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
- Test on a mid-range Android device and with CPU throttling. Do not validate only on a fast desktop.
- Respect `Save-Data` and reduced motion by serving lighter media and fewer effects.
- Do not claim frame rates or Core Web Vitals results without measurement.

Provisional targets for later checkpoints: LCP at or under 2.5s, INP at or under 200ms, CLS at or under 0.1 at the 75th percentile; 60fps target on desktop, 30fps floor on constrained mobile during scrubbed sequences.

---

## 13. Future Motion Acceptance Criteria

A motion implementation is acceptable only when all of these hold:

1. The opening completes within 1.8 seconds and never blocks input.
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

UNF-003 may revise durations and mechanisms after prototyping. It may not weaken these criteria without owner approval.
