# UNFORM Signature Hero Verification Record

| Field | Value |
| --- | --- |
| Checkpoint | UNF-005V, final integration and visual verification for UNF-005 |
| Date | 2026-11-30 |
| Baseline HEAD | `d1f457c52fbdbcc2ddf0f2947697bb0183bbb159`, branch `main` |
| Scope | Production signature hero, navigation shell, and application shell. No other homepage section or route. |
| Verdict | PASS. One P2 defect found and corrected inside the hero scope; no unresolved P0/P1 defects. |
| Evidence | Browser measurements and screenshots from a temporary CDP harness; harness regression; build output. |

This record documents what was executed and measured during UNF-005V. Source-derived conclusions are labeled where browser evidence was not available. It does not replace the approved specifications in [`HERO-SPEC.md`](HERO-SPEC.md), [`DESIGN.md`](DESIGN.md), and [`MOTION.md`](MOTION.md).

---

## 1. Environment and baseline

| Item | Verified value |
| --- | --- |
| Workspace | UNFORM repository root |
| Operating system | Windows 11 Pro, 10.0.26300 |
| Shell | Windows PowerShell 5.1.26100 |
| Node.js | 26.13.1 |
| npm | 11.20.0 |
| Git | 2.56.0.windows.4 |
| Branch / HEAD | `main` / `d1f457c52fbdbcc2ddf0f2947697bb0183bbb159` |
| Working tree at start | 10 modified files and 7 untracked hero/navigation files, matching the authorized UNF-005A/B scope |
| Runtime dependencies | React 19.3.1, React DOM 19.3.1, GSAP 3.15.1, Lenis 1.3.29 |
| Build tooling | Vite 8.4.0, TypeScript 5.9.3, ESLint 10.16.0, typescript-eslint 8.74.0 |
| Dev server | Pre-existing Vite server on `http://localhost:5173`; preserved and not restarted |
| Browser tooling | In-app Chromium; headless Microsoft Edge 158.0.4370.45 driven over CDP for viewport and media emulation |
| OS motion preference | `prefers-reduced-motion: reduce` reports `false` (full motion) |

Reference integrity, checked after verification:

| File | Bytes | SHA-256 | Result |
| --- | --- | --- | --- |
| `references/UNFORM-prototype-v1.1.html` | 21,437 | `D55E4986CD489CB2EEBD9B14B0E4DF20FD195C8F6631063176B3E24416EE240A` | Match |
| `references/UNFORM-v1.1-plus-hero.html` | 26,044 | `5F06A808F8F66CD9E53DEE1DFF990B0672F1FEB2EA54678B85314BA474FE5E2F` | Match |

Neither reference was modified.

---

## 2. Source review

The hero implementation, the motion foundation, and the application shell were read in full and checked against the browser behavior.

| Area | Finding |
| --- | --- |
| Ownership | One scoped `gsap.context` per hero mount. One entrance timeline and one ScrollTrigger. The timeline is created synchronously inside `setup`, so the context owns it even though playback is deferred. |
| Transform channels | The opening writes `.hero__frame-open`; the scroll writes `.hero__field-scroll` and `.hero__frame-motion`; the title only receives `translateY`. No two writers share an element or property. |
| Attribute restoration | `gsap.context` does not own raw `setAttribute` calls. `resetField()` restores the group, per-frame transforms, opening states, glyph styles, copy styles, and title transform explicitly on every teardown and failure path. |
| Font wait | `document.fonts.load()` for Archivo Black 400 and Archivo 900, bounded by a 700ms timer. The timer and the promise both call the same `settle()` guard. |
| Stale callbacks | Teardown sets `cancelled` and clears the pending timer. A late font promise resolves into `settle()` and returns without touching the killed timeline. |
| Replay policy | The entrance plays once per document. A completed animation, a deep initial scroll, an interrupted entrance, and a reduced-motion load all count as played. |
| Scroll trigger | `start: 0`, `end: hero.offsetHeight * 0.85`, `invalidateOnRefresh: true`, no pin, no scrub tween, no layout reads. Progress is written 1:1 per update. |
| Deep scroll | A refresh at a non-zero scroll position skips the entrance and applies the scroll state immediately. |
| Preference transitions | The context and trigger are reverted when the preference becomes reduced; a return to full rebuilds them at the current scroll without replaying the entrance. |
| Lenis | The runtime remains shell-owned and independent. Reduced motion creates none, and a return to full creates one. |
| Partial failure | The teardown is registered before the entrance is built. If entrance setup throws, the catch restores the attribute state, rethrows, and lets the context revert the trigger and timeline. |
| Deferred failure | **Defect D1 (P2, corrected).** A throw inside the font-ready `start()` was not caught and left the hero in its pre-entrance pose. A guarded start now kills the paused timeline, clears every direct style, restores the field, and logs the failure. |

No unauthorized dependency, font, color, or plugin was introduced. SplitText, Flip, and MorphSVG remain unregistered.

---

## 3. Opening verification

Measured on the production root at 1440 × 900 in the first-frame recorder (headless Edge, dev server, full motion). The production preview renders the same DOM and CSS; it was loaded separately for the performance measurements in section 7.

| Check | Result |
| --- | --- |
| Pre-entrance state before first paint | At 141.5ms (before FCP at 336ms), glyph 0 read `translate(0%, 112%)`, copy read `opacity: 0`, frame 0 read `translate(55 -24) rotate(45) scale(0.52)` with `opacity: 0` |
| Entrance start | The paused timeline began after font readiness; at 400ms the timeline had 9 children, duration 1.31s, time 0.471, and frame 0 was already resolving |
| Frame field | Frame 0 resolved to `translate(0 0) rotate(0) scale(1)` by ~1.0s; the master field progress runs 1.3s with 0.92s per-frame reveals at 14ms stagger |
| Glyphs | Start at `translateY(112%)`, 0.70s each at 62ms stagger from 130ms |
| Copy | Starts at 850ms, 0.46s, ends at full opacity |
| Total | Timeline duration 1.31s; copy reached 0.999 at ~1.43s after navigation (entrance starts after the font wait) |
| Resolved flash | None. The opening pose existed on the first recorded frame and before FCP. |
| Wordmark clipping | None horizontally; the mask width equals the period's right edge (1351.53px at 1440) |
| Period | Visible at every tested width; measured painted width equals the full period advance |
| Idle animation | None. After completion the timeline is removed from the global timeline and the field carries no idle transform |
| Navigation | Available from the first frame; no loader, no scroll lock |

Resource counts during the entrance: **1 hero timeline and 1 ScrollTrigger**. The only other global-timeline entry is ScrollTrigger's internal paused refresh tween targeting `_refreshAll`, not the hero. After completion: 0 live hero timelines, 1 trigger.

---

## 4. Scroll transformation

The production document is shorter than the transformation range, so `p = 1` was reached with a temporary 1600px spacer appended at runtime, then removed. Nothing was added to the repository. The production range was verified separately.

| p | Scroll y | Group attribute | Frame 0 scroll transform | Frame 18 scroll transform | Title |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | `translate(475 300) scale(1)` | `translate(0 0) rotate(0)` | `translate(0 0) rotate(0)` | none |
| 0.25 | 179 | `translate(458.5 290) scale(1.068)` | `translate(-6.75 -3.15) rotate(6.75)` | `translate(6.75 3.15) rotate(16.2)` | `translateY(-10.5px)` |
| 0.5 | 358 | `translate(442 280) scale(1.135)` | `translate(-13.5 -6.3) rotate(13.5)` | `translate(13.5 6.3) rotate(32.4)` | `translateY(-21px)` |
| 0.75 | 537 | `translate(425.5 270) scale(1.203)` | `translate(-20.25 -9.45) rotate(20.25)` | `translate(20.25 9.45) rotate(48.6)` | `translateY(-31.5px)` |
| 1 | 716 | `translate(409 260) scale(1.27)` | `translate(-27 -12.6) rotate(27)` | `translate(27 12.6) rotate(64.8)` | `translateY(-42px)` |

- **Forward and reverse:** the same values were measured at 0.75, 0.5, 0.25, and 0 in reverse. Returning to zero restored `translate(475 300) scale(1)`, `translate(0 0) rotate(0)`, and no title transform.
- **Resolved angles:** frame 0 resolves to 8° and frame 18 to 175.4° at `p = 1`, matching the approved frame table.
- **Refresh after resize:** at 1024 × 768 the trigger end recalculated from 716 to 604 (`heroHeight 710 × 0.85`). A clamped scroll position produced the formula's values for its actual progress (0.3113 → `translate(454.457 287.55) scale(1.084)`).
- **Production range:** the current document is 1088px tall at 1440 × 900 with 188px of maximum scroll, so the page itself reaches `p ≈ 0.263`. The full range remains reachable only once later sections exist.
- **Programmatic scrolling:** `scrollToTarget()` reached every sampled position through Lenis. Wheel input through the real listener moved the document smoothly (188 → 276 → 363 → 397 → 400) and the field followed. Raw `window.scrollTo` from the top did not desynchronize or snap back in this build. No change to the scroll infrastructure was required.

---

## 5. Lifecycle and interaction

| Scenario | Result |
| --- | --- |
| StrictMode | One live ScrollTrigger, one entrance timeline during the opening, one runtime ticker callback; the setup/cleanup/setup cycle did not stack resources |
| Scroll during opening | At 480ms the timeline was playing and frame 0 carried only the opening transform. Scrolling to 150px applied `translate(461.265 291.676) scale(1.056)` plus frame scroll transforms while the opening continued. At completion the opening attributes were removed and the scroll state remained. |
| Repeated reloads | Three reloads at the top each produced one trigger, no duplicate timeline, and a resolved hero |
| Deep initial scroll | Reloading at 150px skipped the entrance (`entrancePlayedInDocument`), kept the scroll position, and applied `p = 0.2095` immediately |
| Preference full → reduced | Trigger 0, Lenis 0, opening/title/frame attributes cleared, static composition, scroll position preserved |
| Preference reduced → full | One trigger reappears, scroll transform applies at the current position, no entrance replay, Lenis restarts |
| Preference change during entrance | At 500ms the timeline was mid-flight. Switching to reduced killed it, cleared glyph and copy inline styles, removed opening attributes, and left the resolved static hero. Switching back created the trigger without replaying. |
| Teardown/remount of the whole hero | Not separately automated (no router or toggle in the production shell). The preference transitions exercise the same context revert and explicit attribute reset; the untested case is recorded as a limitation. |
| Lenis independence | No duplicate instance was created; reduced motion destroys it, full motion restarts exactly one |

---

## 6. Reduced motion and controlled failure

Browser media emulation (`Emulation.setEmulatedMedia`) was used; this is not an OS preference change.

| Test | Result |
| --- | --- |
| Initial reduced load | `matchMedia` true, 0 hero timelines, 0 ScrollTriggers, no `lenis` class, no inline transforms, static field, copy visible, native scrolling works (scrollY 150) |
| Reduced → full | Scroll position preserved at 150px; one trigger; scroll transform applied; no entrance; one Lenis |
| Full → reduced after completion | Trigger destroyed, attributes restored to `translate(475 300)`, Lenis removed, scroll position preserved |
| Reduced → full after an intentional reduced load | Static resolved hero; no entrance |
| Synchronous partial setup failure | Injected after the trigger wrote attributes. Catch restored `translate(475 300)`, removed frame transforms and inline glyph/copy styles; context reverted the trigger (0 triggers); no uncaught exception; static hero visible |
| Deferred font-ready failure (before correction) | Reproduced: wordmark left at `translateY(112%)`, copy at `opacity: 0`, frame opacity 0, one paused timeline, uncaught error |
| Deferred font-ready failure (after correction) | Static hero restored, glyph and copy styles cleared, timeline killed, no uncaught exception, one log entry, one ScrollTrigger remains active |

The failure tests used temporary network interception of the production module; no failure switch, global, or test code exists in the repository. Interception was removed and a clean reload was verified.

---

## 7. Font loading

| Scenario | Result |
| --- | --- |
| Normal local load | Archivo Black preloaded; four files requested: Archivo Black latin, Archivo latin, IBM Plex Mono latin, and the IBM Plex Mono symbol subset. Payload 69,556 bytes. |
| Display font failure | Archivo Black and Archivo requests blocked (404). Hero remained readable in the fallback stack; glyph run 93.85%, period clearance 29.47px, no overflow. The resolved composition was usable. |
| Delayed display fonts | Each font response delayed 1.6s. Archivo Black arrived at 1.64s while the entrance had already started at ~0.9s; the wordmark was invisible under `font-display: block` and appeared mid-rise. Archivo arrived at 3.28s; the tagline was invisible until then. No duplicate timeline or motion resource was created. |
| Late font-ready callback | The promise resolves into the `settle()` guard after the 700ms timer has already started the sequence; no second start |

The delayed case is a documented tradeoff of the approved `font-display: block` policy, not a regression introduced by UNF-005B. Under the tested local conditions the display font loads in 11–37ms and the interval is not visible.

Performance, measured on the production preview (`vite preview`, local, headless Edge, 1440 × 900):

| Metric | Unthrottled | 4× CPU throttle |
| --- | --- | --- |
| FCP | 148ms | 100ms |
| LCP | 932ms | 956ms |
| CLS | 0 | 0 |
| Long tasks during load/opening | 0 | 0 |
| Long tasks after scroll to the end and back | 0 | 0 |

The throttled run reused cached fonts (300 bytes reported). These are local machine measurements, not real-user, mobile, or field data. No 60fps claim is made.

---

## 8. Visual and responsive verification

The application root and the V1.1+ reference were rendered at identical viewports in the same headless browser. Screenshots were captured after the resolved state.

| Viewport | Production glyph run | Clearance | Period painted | Overflow X | Hero height |
| --- | --- | --- | --- | --- | --- |
| 1920 × 1080 | 93.86% | 39.22px | full (94.14px) | 0 | 1022 |
| 1440 × 900 | 93.86% | 29.42px | full (70.61px) | 0 | 842 |
| 1024 × 768 | 93.86% | 20.89px | full (50.22px) | 0 | 710 |
| 768 × 1024 | 93.86% | 15.69px | full (37.66px) | 0 | 966 |
| 390 × 844 | 93.86% | 7.95px | full (19.13px) | 0 | 794 |
| 320 × 640 | 93.87% | 6.48px | full (15.70px) | 0 | 590 |

The reference measured 95.67–95.68% and clipped the period at every width (for example 4.31px of a 23.2px advance painted at 390px). The production differences are the approved typefaces, the owner-approved 20.6cqw clearance, and the documented font-metric difference. The artwork geometry is identical: a 611.3 × 480.5 viewBox bounding box (745.8 × 586.2 px at 1440) and the same frame positions.

DOM audit on the application root:

- 19 `<rect>` elements, 4 accents, 0 `rx` attributes.
- Accent strokes 5.5px `rgb(251, 86, 7)`.
- Secondary strokes 1.7px `rgb(233, 236, 239)` at opacity 0.86.
- SVG `aria-hidden="true"`, `focusable="false"`.
- h1 accessible label `UNFORM.`; seven visual glyph spans hidden from assistive technology.
- CTA `aria-label="Explore campaign"`, `aria-disabled="true"` until UNF-006.
- Header labels without `href`; only the logo is a real link.

Responsive composition preserved the reference hierarchy and field crop at all six sizes. The 320px tagline/field corner remains crowded, as recorded in the hero specification; the text is in front and legible.

Keyboard traversal with real key events:

1. Skip link — Royal Blue 2px outline on Whiteout, visible at 8,8.
2. Header logo — Whiteout 2px outline on Royal Blue.
3. Hero CTA — Whiteout 2px outline on Royal Blue.
4. Body — no further tab stops, because the pending header destinations are inert.

Lighthouse on the application root (`localhost:5173`, same DOM and CSS as the production build): accessibility **1.0**, best practices **1.0**, SEO **0.8** (missing `robots.txt`; outside UNF-005 scope).

Zoom/reflow is represented by the 320 × 640 and 390 × 844 renders plus the 200% equivalent width; a real 200%/400% browser-zoom session was not executed. This is recorded as a limitation.

---

## 9. Defects and corrections

### D1 — Deferred entrance start failure left the hero hidden (P2, corrected)

- **Reproduction:** network-intercept `useHeroMotion.ts` during a temporary test and throw inside `start()` after the font wait, when the pre-entrance pose is already painted.
- **Observed:** wordmark at `translateY(112%)` behind the mask, copy at `opacity: 0`, frame opacity 0, one paused timeline, uncaught promise/timer exception. The static hero was not restored.
- **Root cause:** playback is deferred to `document.fonts.load()` and the 700ms timer; `timeline.play(0)` ran outside any recovery path, so a failure there bypassed `resetField()` and the context teardown.
- **Correction:** `src/components/hero/useHeroMotion.ts`. The deferred start now catches failures, kills the paused timeline, restores the static composition, and logs a controlled error. `resetField()` now clears glyph and copy inline styles; teardown is registered before the entrance is built; a partial setup failure restores the trigger's attribute writes and rethrows so the context reverts.
- **Regression evidence:** deferred injection now produces a fully visible static hero, no uncaught exception, 0 live hero timelines, and one active ScrollTrigger. Normal opening, scroll mapping, reduced motion, and StrictMode counts are unchanged. Build delta: +0.38 kB JS (+0.11 kB gzip).

No other P0/P1/P2 defect was found. The delayed-font interval and the short document scroll range are recorded as P3 limitations.

---

## 10. Regression and build validation

| Check | Result |
| --- | --- |
| `npm ls --depth=0` | Clean; the declared dependency set is unchanged |
| `npm run typecheck` | PASS |
| `npm run lint` | PASS |
| `npm run build` | PASS, 41 modules |
| `npm audit` | 0 vulnerabilities |
| `git diff --check` | PASS |
| Motion harness | **19 PASS, 0 FAIL, 2 NOT RUN** (keyboard interaction, keyboard focus visibility are manual rows) |
| Typography specimen | Loads, fonts ready, no console errors, no horizontal overflow |
| Foundation specimen | Loads, fonts ready, no console errors, no horizontal overflow |
| Reference checksums | Both match |
| Development harness isolation | `dist/` contains no `*-dev.html`, no `references/`, no Space Grotesk, and no IBM Plex Mono 500 |
| StrictMode | Still enabled in `src/main.tsx` |

Build output:

| Asset | UNF-005B baseline | UNF-005V | Change |
| --- | --- | --- | --- |
| JS | 364.17 kB / 122.18 kB gzip | 364.55 kB / 122.29 kB gzip | +0.38 kB / +0.11 kB |
| CSS | 14.85 kB / 3.60 kB gzip | 14.85 kB / 3.60 kB gzip | 0 |
| Modules | 41 | 41 | 0 |
| Initial font payload | 69,556 bytes | 69,556 bytes | 0 |

The JS delta is the failure guard and the extracted style reset; CSS and dependencies are unchanged.

---

## 11. Remaining limitations

- **Current scroll range:** the document reaches only `p ≈ 0.263` because the sections after the hero do not exist. The full range was verified with a temporary runtime spacer; no permanent spacer was left behind.
- **Delayed display fonts:** `font-display: block` can hide the wordmark until a slow font arrives, and the entrance may already be running. The 700ms bound intentionally protects against a permanent stall. Changing this is a font-policy decision.
- **Whole-hero remount:** the production shell has no router or toggle, so full component unmount/remount was not automated. Preference transitions exercise the same teardown and rebuild path.
- **Zoom and real devices:** 200%/400% browser zoom and physical mobile devices were approximated with exact viewport sizes. No real-device rendering was performed.
- **Performance:** FCP/LCP/CLS were measured on a local production preview with CPU throttling, not on field traffic. No frame-rate claim is made.
- **Navigation:** destinations remain intentionally unimplemented until UNF-006/UNF-007. The mobile header gap and inert labels are not claimed as complete navigation.
- **Lighthouse SEO:** 0.8 because `robots.txt` does not exist; outside this checkpoint.
- **OS preference changes:** reduced motion was verified with browser media emulation. A physical OS preference change was not part of the session.

---

## 12. Readiness

- UNF-005 local commit: **ready**, pending owner approval. No commit, push, merge, tag, release, or deployment was performed.
- UNF-006: **not started.** The owner must approve this verification and the local closure commit first.
