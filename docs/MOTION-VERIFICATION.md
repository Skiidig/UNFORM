# UNFORM Motion Foundation Verification Record

| Field | Value |
| --- | --- |
| Checkpoint | UNF-003V, final integration verification for UNF-003 |
| Date | 2026-11-29 |
| Baseline HEAD | `6730d9a60fd2c8efa73a13065d1d957c859534cc`, branch `main` |
| Scope | Motion foundation only. No production section, hero, navigation, or route. |
| Verdict | PASS for the foundation gate; checkpoint commit awaiting owner approval |

This record documents what was executed and measured during UNF-003V. It does not repeat the UNF-003A to UNF-003E checkpoint history. Source-derived conclusions are labeled where browser evidence was not available.

---

## 1. Environment

| Item | Verified value |
| --- | --- |
| Workspace | UNFORM repository root |
| Operating system | Windows 11 Pro, 10.0.26300 |
| Shell | Windows PowerShell 5.1.26100 |
| Node.js | 26.13.1 |
| npm | 11.20.0 |
| Git | 2.56.0.windows.4 |
| Branch / HEAD | `main` / `6730d9a60fd2c8efa73a13065d1d957c859534cc` |
| Working tree at start | 6 modified files, 15 untracked motion files; matched the authorized UNF-003 scope |
| Runtime dependencies | React 19.3.1, React DOM 19.3.1, GSAP 3.15.1, Lenis 1.3.29 |
| Build tooling | Vite 8.4.0, TypeScript 5.9.3, ESLint 10.16.0, typescript-eslint 8.74.0 |
| Dev server | Pre-existing local Vite server on `http://localhost:5173`; no duplicate server started |
| Browser tooling | In-app Chromium (desktop app), plus headless Microsoft Edge driven by the Chrome DevTools Protocol for media emulation |
| OS motion preference | `prefers-reduced-motion: reduce` reports `false` (full motion) |

Reference integrity, checked during discovery and re-checked before writing:

| File | Bytes | SHA-256 | Result |
| --- | --- | --- | --- |
| `references/UNFORM-prototype-v1.1.html` | 21,437 | `D55E4986CD489CB2EEBD9B14B0E4DF20FD195C8F6631063176B3E24416EE240A` | Match |
| `references/UNFORM-v1.1-plus-hero.html` | 26,044 | `5F06A808F8F66CD9E53DEE1DFF990B0672F1FEB2EA54678B85314BA474FE5E2F` | Match |

Neither reference was modified. The reference hierarchy and the approved design and hero specifications are unchanged.

---

## 2. Independent source review

The seven production modules were read in full and checked against the installed GSAP 3.15.1 and Lenis 1.3.29 sources.

| Area | Observation |
| --- | --- |
| Plugin registration | `src/motion/gsap.ts` is the only registration point. ScrollTrigger is registered once at module evaluation. No timeline, tween, or trigger is created at import time. Registration is idempotent on HMR. SplitText, Flip, and MorphSVG are neither imported nor registered. |
| Context scoping | `useMotionContext` creates one `gsap.context(setup, root)`. Selector strings inside `setup` resolve against the root, verified by two components using the same local `.isolation-target` class. |
| Setup failure | The setup callback is wrapped so a throw is captured, the context is reverted, inline styles are restored, and the error is logged. The harness confirms zero triggers and original inline styles afterward. |
| Cleanup scope | Cleanup reverts only the component's context. The isolation probe shows unmounting A leaves B's trigger and transform intact. |
| Async ownership | The public documentation states that animations created after `setup` returns are not owned by the context and must use `context.add()` or be reverted explicitly. This matches GSAP behavior; `gsap.context` does not own external listeners, timers, or asynchronous callbacks. |
| Lenis runtime | One module-level `activeRuntime` guard, one instance, one ticker callback, `autoRaf: false`, `raf(time * 1000)`, `lenis.on('scroll', ScrollTrigger.update)`, and a coalesced `requestAnimationFrame` refresh. The scroll listener is removed with the same function reference before `destroy()`. |
| Initialization rollback | A throw after Lenis construction removes the ticker callback, destroys the instance, cancels the pending frame, restores GSAP lag smoothing, and leaves native scrolling. Verified by injected failure. |
| Lag smoothing | `gsap.ticker.lagSmoothing(0)` while active. GSAP 3.15.1 defaults are verified in `gsap-core.js` as `_lagThreshold = 500`, `_adjustedLag = 33`; disposal restores those documented defaults. The code does not claim to recover an arbitrary prior policy. |
| Preferences | One lazily created `MediaQueryList`, one change listener attached only while subscribers exist, symmetric unsubscribe, and `useSyncExternalStore` for React. `getSnapshot` reads the real query during render, so a reduced-motion load does not create Lenis. |
| Scroll helper | Finite-number check, try/catch around selector resolution, connected-element check, offset sanitization, boundary clamp, native fallback for reduced motion or a missing runtime, and a try/catch fallback if Lenis `scrollTo` throws. Numeric targets are absolute document positions minus offset; element targets are their document position minus offset. Lenis receives the same absolute value. One convention, documented. |
| Disposed API | `scrollTo` returns early and `refresh` does nothing after disposal. A duplicate `startScrollRuntime()` logs an error and returns a no-op; it does not steal or kill the active runtime. |

No production defect required correction during this gate.

---

## 3. Harness regression

The harness imports the real production modules. `ShellHost` calls the real `useScrollRuntime`; probes call the real `useMotionContext` and `scrollToTarget`.

### 3.1 Result counts

| Run | Document | PASS | FAIL | NOT RUN |
| --- | --- | --- | --- | --- |
| A | Fresh `/motion-dev.html` | 19 | 0 | 2 |
| B | Same document as A, immediately after | 19 | 0 | 2 |
| C | Fresh reload after the harness text/assertion correction | 19 | 0 | 2 |

The 2 NOT RUN rows are keyboard focus visibility and keyboard interaction. They are manual checks; the harness does not count them as PASS. Both were performed separately with real key input (section 7).

### 3.2 Assertions and actual values

| Scenario | Actual result |
| --- | --- |
| StrictMode: live Lenis instances | 1 live, 1 destroyed |
| StrictMode: runtime ticker callbacks | 1 owned, 2 total listeners (1 is GSAP's internal listener) |
| StrictMode: section triggers | scroll=1, isolationA=1, isolationB=1, failure=0 |
| StrictMode: preference subscription | 1 media-query listener |
| Lifecycle: five mount/unmount cycles | Every cycle `off(0 live/0 ticker)`, `on(1 live/1 ticker)`, scroll triggers=1 |
| Preference: five full/reduced/full cycles | Reduced: lenis=0, ticker=0, triggers=0, no `lenis` class; full: lenis=1, ticker=1, triggers=1; scroll position unchanged within 2px in every cycle |
| Scroll mapping | offset 0: progress 0.000, x=0; +250: 0.385, x=138.46; +500: 0.769, x=276.92; back to 0: 0.000, x=0 |
| Context isolation | A and B each 1 trigger, x=100 and x=40; unmounting A leaves A=0 triggers/x=null and B=1 trigger/x=40 |
| Section setup failure | failure triggers=0, transform=`none`, color=`rgb(2, 3, 4)`; runtime still 1 live and the scroll probe still has 1 trigger |
| Runtime init failure | 0 live, 0 owned tickers, `getScrollRuntime()` null, no `lenis` class; section scroll trigger remains 1; native fallback moved scrollY 2547 to 300; remount recovered 1 live/1 ticker |
| Reduced-motion scrolling | preference=reduced, lenis=0, `scrollToTarget('#harness-bottom')` true and scrollY > 100; missing selector returned false |
| Responsive iframes | 1440, 768, 390, 320: no horizontal overflow; static content present; 21 controls in each iframe |

### 3.3 Resource counters across repeated runs

| Counter | After run A | After run B | Fresh reduced document |
| --- | --- | --- | --- |
| Live Lenis instances | 1 | 1 | 0 |
| Destroyed Lenis instances (cumulative) | 21 | 41 | 0 |
| Scroll subscriptions added / removed | 22 / 21 | 42 / 41 | 0 / 0 |
| Runtime-owned ticker callbacks | 1 | 1 | 0 |
| Total ticker listeners | 2 | 2 | 1 (library internal) |
| ScrollTriggers (all) | 3 | 3 | 0 |
| Preference listeners | 1 | 1 | 1 (harness subscription) |
| ScrollTrigger refreshes (cumulative) | 23 | 42 | n/a |

Live resources do not accumulate. The destroyed, subscription, refresh, and lag-smoothing counters grow linearly because each cycle intentionally creates and disposes a runtime.

### 3.4 Initial reduced entry

`/motion-dev.html?reduced=1` in a fresh document: effective preference reduced, 0 Lenis instances, 0 runtime ticker callbacks, 0 ScrollTriggers, no `lenis` document class, static probe text visible with `transform: none`, document scrollable, no console messages.

---

## 4. Real versus simulated preference

| Evidence class | What was executed | Result |
| --- | --- | --- |
| Native system preference | Read `matchMedia('(prefers-reduced-motion: reduce)').matches` in two independent browsers | `false` (full motion). The OS setting was not modified. |
| Harness-simulated changes | Five full/reduced/full cycles plus a reduced initial entry | Passed (section 3). This proves the application logic, not browser media behavior. |
| Browser media emulation | CDP `Emulation.setEmulatedMedia` on the production dev server and on the production build | Full load: `lenis` class present. Emulated reduce at runtime: class removed and native scrolling worked. Reload under emulated reduce: no `lenis` class. Reload back to full: `lenis` present. No console errors or exceptions. |
| OS-level toggle | Not performed | The system accessibility setting was left untouched. |

The in-app browser exposes no media-emulation control, so browser-level emulation used a separate headless Edge instance driven by the DevTools Protocol. It is real Chromium media-feature emulation, not an OS preference change.

---

## 5. HMR lifecycle

| Edit | HMR outcome | Resource result |
| --- | --- | --- |
| `dev/motion/MotionHarness.tsx` copy (twice: edit and restore) | Fast Refresh; `performance.timeOrigin` unchanged, window marker preserved, results preserved | 1 live Lenis and 1 owned ticker before and after; no duplicate-start error |
| `src/App.tsx` heading text (edit and restore) | Fast Refresh; marker and `html.lenis` preserved, heading updated | No duplicate runtime error; runtime class stayed active |
| Comment edit in `src/motion/scrollRuntime.ts` | Full document reload on both the harness and the production shell | Marker cleared, new `timeOrigin`, module fetched with a new `?t=` stamp; no orphan runtime and no duplicate-start error |

The UNF-003C duplicate-start diagnostic was not reproduced in the persistent harness or the production shell. A full reload is not counted as proof of HMR lifecycle correctness; the meaningful case, a component edit that preserves state, kept exactly one runtime. Editing a non-component motion module currently forces a full reload, which is safe. Do not add custom module `accept` handlers for `src/motion`.

All edited source was restored exactly; `git diff` contains no HMR test residue.

---

## 6. Production shell

### 6.1 Dev server

- `http://localhost:5173/` loaded the UNF-002 checkpoint screen: title `UNFORM · UNF-002 Checkpoint`, one `h1` reading `UNF-002`, seven facts, `html.lenis` present.
- Console: only the React DevTools development notice. No warnings or application errors.
- Injecting a temporary 2000px spacer and calling `window.scrollTo` moved `scrollY` to 500 and then back to 0. PageDown moved 1131px; End reached 2400px. Native keyboard scrolling works with Lenis active.
- Temporary DOM probes were removed; the checkpoint DOM and layout were restored.

### 6.2 Production build preview

- The build loaded with a single hashed script, no development diagnostics, no harness text, and no console messages.
- Full-motion and reduced-motion renderings were captured at 1400×900 in the same Edge session. The PNG SHA-256 prefixes matched (`32dee8051597d55d`), and `main`, `h1`, the fact list, and the footer had identical rectangles in both states. The checkpoint screen is visually unchanged between Lenis and native scrolling.
- CDP emulated reduced motion on the built bundle: runtime Lenis disposed, native scroll worked (700px), initial reduced load had no Lenis, switching back restored exactly one class. No errors or uncaught exceptions.

---

## 7. Responsive, keyboard, and input

| Check | Method | Result |
| --- | --- | --- |
| 1440 / 768 / 390 / 320 | Same-origin iframes on the production page | No horizontal overflow; `h1`, seven facts, and footer present at every width. The checkpoint screen has no interactive controls, so control tests do not apply. These are iframe widths, not real devices. |
| Native scrolling at narrow widths | Same-origin iframes at 320×640 and 390×844 | `window.scrollTo(0, 300)` moved to 300px at 320 and to the 147px boundary at 390; `lenis` was active in both. At 768×1024 the content fits, so no scroll is possible. |
| Actual window | 854×1293 CSS pixels | No overflow; content fits. |
| Keyboard reachability | Real Tab presses in the harness | Reached the counter control after 21 tabs; every button matched `:focus-visible` |
| Focus visibility | Computed style after Tab | `solid 3px rgb(25, 25, 112)`, offset `2px` on every control |
| Keyboard activation | Real Enter and Space presses | Counter went 0 → 1 → 2 → 3; the polite live region updated |
| Production keyboard activation | Not possible | The UNF-002 checkpoint screen has no controls. The global focus style exists but is unexercised by product UI. |
| Keyboard scrolling | Real PageDown and End with a temporary 2400px spacer | 0 → 1131 → 2400; restored to 0 and the spacer removed |
| Touch input | Not run | No touch emulation or real device was used. |
| Background-tab resume / interrupted frames | Not run | No dedicated test was performed. |

---

## 8. Defect found and corrected

**Harness preference assertion (P2, verification weakness).** In `checkPreference`, the reduced-motion branch compared `triggerCount('scroll-scrub') === 1` after the preference had already been restored to full motion. The assertion therefore always read full-motion state and could not fail. The production behavior was correct: the runtime and decorative triggers are disposed under reduced motion, as the isolation assertions and direct measurement showed.

Correction, harness only:

- `LiveState` now carries `scrollTriggers`, captured at the same moment as the rest of the reduced/full state.
- The reduced branch requires `reduced.scrollTriggers === 0`; the full branch requires `full.scrollTriggers === 1`.
- The cycle detail string reports both counts.

Regression: run C reported triggers=0 for all five reduced phases and triggers=1 for all five full phases, 19 PASS, 0 FAIL.

> UNF-004V re-run (2026-11-29): the full harness suite was executed once more on a fresh document after the visual foundation work — 19 PASS, 0 FAIL, 2 manual NOT RUN rows (keyboard interaction and scrolling, keyboard focus visibility). `motion-dev.html?reduced=1` started in reduced mode with the runtime `native only`, zero Lenis instances, and working native scrolling. No motion module was modified. The rows themselves are unchanged; the only visual change was the mono button weight correction recorded in `VISUAL-VERIFICATION.md`.

**Stale NOT RUN text (P3).** The two manual keyboard entries stated that the browser input tool rejected key and pointer input. Real key input works in this environment. The detail text now states that the checks are not automated by the harness and were performed separately with real keyboard input. Their status remains NOT RUN so they are never counted as PASS.

No production module, dependency, configuration, or approved reference was changed in UNF-003V.

---

## 9. Production isolation

| Check | Evidence |
| --- | --- |
| Build inputs | `vite.config.ts` declares only the React plugin and no extra rollup input, so the build consumes `index.html`. `tsconfig.app.json` includes `src` and `dev` for type-checking only. |
| Output files | `dist/index.html` 634 B; `dist/assets/index-C40Hv3Y3.css` 3,770 B; `dist/assets/index-h8zm2QBf.js` 357,692 B. No other files. |
| Dev entry absent | No `dist/motion-dev.html`. |
| References absent | No reference HTML in `dist/`. |
| Bundle identifiers | No `motion-dev`, `MotionHarness`, `MotionProbes`, `instrumentation`, `failNextRuntimeInit`, `preferenceSimulation`, `Injected`, `data-harness-probe`, `__unfMotionInstrumentation`, `FORM MOVES`, `ScrollProbe`, or `FailingProbe` strings. The only `harness` occurrences are six inside GSAP core, where `harness` is GSAP's own plugin field. |
| Preview routing | `/motion-dev.html` and `/references/UNFORM-prototype-v1.1.html` return the SPA fallback, byte-identical to `index.html`. They are not the harness or the reference: the served body has no `/dev/motion/main.tsx`, no `<svg>`, and no prototype marker. |
| Import graph | `src/main.tsx` imports `App`, styles, and the Lenis stylesheet. `App` imports `useScrollRuntime`, which imports the runtime, GSAP, and Lenis. No `dev/` import exists in `src/`. |

---

## 10. Bundle comparison

| Build | JS | JS gzip | CSS | CSS gzip | Modules |
| --- | --- | --- | --- | --- | --- |
| UNF-002 | 220.50 kB | 69.11 kB | 3.31 kB | 1.17 kB | not recorded |
| UNF-003E | 357.69 kB | 119.82 kB | 3.77 kB | 1.32 kB | 30 |
| UNF-003V | 357.69 kB | 119.82 kB | 3.77 kB | 1.32 kB | 30 |

UNF-003V changed no production source, so the hashes and sizes are identical to UNF-003E. The increase over UNF-002 is GSAP, ScrollTrigger, Lenis, and the seven motion modules in the initial bundle. The shell owns the runtime, so this cost is currently unavoidable. Route-level splitting becomes meaningful only when IN MOTION and the experience engine exist. No harness code is in the bundle.

---

## 11. Validation commands

| Command | Result |
| --- | --- |
| `npm ls --depth=0` | Pass; the same 15 packages, including `gsap@3.15.1` and `lenis@1.3.29` |
| `npm run typecheck` | Pass; no output |
| `npm run lint` | Pass; no output; `dev/**` is included in the type-aware lint scope |
| `npm run build` | Pass; 30 modules, sizes above |
| `npm audit` | 0 vulnerabilities |
| `git diff --check` | Exit 0; only Git's LF→CRLF warnings, no whitespace errors |

React StrictMode remains enabled in both `src/main.tsx` and `dev/motion/main.tsx`. The harness is included in strict TypeScript and lint validation. No dependency changed unexpectedly, both prototype checksums match, and internal documentation links point to files that exist.

---

## 12. NOT RUN and limitations

| Check | Reason |
| --- | --- |
| OS-level reduced-motion toggle | The Windows accessibility setting was not modified. Browser media emulation was used instead. |
| In-app browser media emulation | The in-app browser exposes no emulation control; CDP emulation used a separate headless Edge instance. |
| Real devices, touch input, iOS Safari, Firefox | No device farm or cross-browser runner is available. |
| Screen-reader testing | Not performed. |
| Lighthouse, Core Web Vitals, frame-rate traces | Not performed. No performance claim is made. |
| Background-tab resume and interrupted animation frames | Not tested. |
| Keyboard activation of product controls | The checkpoint screen has no controls. Harness controls were tested. |
| Production hero, navigation, section fidelity | Out of scope for UNF-003. |

Source-derived rather than browser-verified: Safari/Firefox behavior, real OS preference transitions, and screen-reader output.

---

## 13. Readiness

**UNF-004 (Visual Foundation):** ready. The motion foundation is isolated, documented, and does not impose a visual system. The existing checkpoint screen is unchanged, and the palette and typography decisions remain provisional as specified.

> Superseded note (UNF-004B): the typography and visual foundation described above as provisional were subsequently validated (UNF-004A, owner-approved) and implemented. This record is retained as written because it documents the state at UNF-003V; the current decisions live in `DESIGN.md` section 6.

**UNF-005 (Signature Hero):** ready to start after owner approval. The hero can rely on one shell-owned runtime, a scoped context hook, a shared reduced-motion store, and a scroll helper. Before implementation, keep the following in force:

- Build the hero timeline and ScrollTrigger inside one `useMotionContext`.
- Refresh after fonts and layout changes through the runtime API.
- Do not add a second smoothing layer inside the scrub.
- Verify the opening and scroll transformation under both real and simulated reduced motion.
- Measure the hero on a mid-range device; no frame-rate claim exists yet.
- Keep the 19-frame geometry and the approved hero specification unchanged.

No unresolved P0 or P1 implementation defect remains in the motion foundation. UNF-003 is not committed; that requires explicit owner approval.
