# UNFORM IN MOTION Verification Record

| Field | Value |
| --- | --- |
| Checkpoint | UNF-006V, independent verification and local closure for UNF-006 |
| Date | 2026-11-30 |
| Baseline HEAD | `ee023b10a23cffc3accdc862fba1113954d758df`, branch `main` |
| Scope | Kinetic marquee, studio manifesto, full-bleed IN MOTION experience, production hero CTA, and navigation shell wiring. No UNF-007 work. |
| Verdict | PARTIAL. Static validation passes and no defect was confirmed by review; the targeted browser verification could not be executed because this environment exposes no browser automation. |
| Evidence | Source review, `typecheck`/`lint`/`build`/`git diff --check` output, executed geometry invariants, dev-server module-graph requests. |

This record documents what was executed during UNF-006V and what could not be. Nothing in it is a redesign proposal, and no behaviour is described that the code does not implement. It does not replace the approved specifications in [`DESIGN.md`](DESIGN.md), [`MOTION.md`](MOTION.md), and [`PROTOTYPE-REFERENCE.md`](PROTOTYPE-REFERENCE.md).

The acceptance brief for this checkpoint cites "185 passing browser checks" reported during UNF-006B. Those results are historical claims from another agent; they are not stored as a test suite or a report in this repository, and this checkpoint neither reused nor re-verified them.

---

## 1. Environment and baseline

| Item | Value |
| --- | --- |
| Workspace | UNFORM repository root |
| Operating system | Windows (win32 x64), developer machine |
| Node.js | 26.13.1 |
| npm | 11.20.0 |
| Git | 2.56.0.windows.4 |
| Branch | `main` |
| Baseline HEAD | `ee023b1` |
| Working tree at start | 11 modified tracked files, 3 untracked component directories (`in-motion/`, `manifesto/`, `marquee/`), 1,366 added lines |
| Dependencies | Unchanged. React 19.3.1, GSAP 3.15.1, Lenis 1.3.29, TypeScript 5.9.3, Vite 8.4.0. No package was installed or upgraded. |
| Browser automation | **Unavailable.** No Playwright, Puppeteer, or browser MCP tool is present in this environment. |

## 2. Source review

Reviewed against the shared motion runtime (`useMotionContext`, `motionPreferences`, `useMotionPreference`, `scrollRuntime`, `scrollToTarget`) and the checkpoint rules in `AGENTS.md` section 14.

| Area | Finding |
| --- | --- |
| Scoping | Every timeline and ScrollTrigger is created inside `useMotionContext`; no global selector is used in the new modules. |
| Lifecycle | Marquee removes appended clone groups, disconnects its `ResizeObserver`, and clears `--marquee-x` on revert. IN MOTION removes its observers and key listeners through one `AbortController`, reverts its `quickTo` pointer tweens through the context, clears the stage inline properties, and removes pointer transforms. |
| StrictMode | Both setups are idempotent: marquee reconciles clone count against `required`, manifesto returns early once `data-revealed` is set, IN MOTION rebuilds from a measured state and resets `renderedProgress` in `measure()`. |
| Duplicate triggers | One `ScrollTrigger` per section, each owned by that section. IN MOTION refreshes only its own trigger from its `ResizeObserver`; no section kills or rebuilds another section's trigger. |
| Refresh | `measure()` is re-run from the trigger's `onRefresh` before `render()`, and the rendered-progress guard is reset first, so a refresh repaints instead of returning early. |
| Pointer handling | `pointermove`/`pointerleave` and the `change`/blur listeners are registered with one `AbortSignal`; `resetPointer` is registered once and shares that signal. The pointer layer is skipped on coarse pointers and when reduced motion is active. |
| Reduced motion | `useMotionContext` simply does not run the setup, so the static markup is what reduced-motion users receive: the marquee renders its first group with the decorative groups hidden by CSS, the manifesto statement is never pre-hidden, and IN MOTION keeps `.motion__static` visible while `.motion__scroller` stays `display: none`. |
| Live preference switching | `returningFromStatic` plus `staticAnchor` map the reader back to the equivalent kinetic progress (or the original scroll offset) when the preference flips in either direction; the teardown computes the static anchor before the layout is reflowed. |
| Setup-failure recovery | IN MOTION registers its teardown on the context before it marks the stage kinetic, so a failure after that point reverts the context and restores the static three-chapter reading view. The manifesto's reveal tween is created inside the context and is therefore reverted with it. |
| Accessibility | Kinetic artwork and type plates are `aria-hidden`; a visually hidden description and a polite live region announce each chapter; chapters are real headings and paragraphs with link targets in the static view. The hero CTA is an `<a href="#in-motion">` with a keyboard-reachable event handler and a native fallback. |
| Contrast | Each plate carries its own typography in that surface's ink (Whiteout on Royal Blue, Royal Blue on Whiteout and Nitro Orange), so a diagonal wipe never places Whiteout text on Nitro Orange. |
| Geometry | Frames come from the approved pose table, not from a procedural generator; the four accent frames are indices 0, 6, 12 and 18. |

No defect was confirmed by source review. No code in `src/` was changed during this checkpoint.

## 3. Geometry invariants (executed)

`src/components/in-motion/motionGeometry.ts` is a pure module, so it was executed directly under Node.js 26 (native TypeScript type stripping) against the 1440 × 842 art box.

Command shape: `node --input-type=module -` importing `./src/components/in-motion/motionGeometry.ts` and sampling `buildGeoStates(progress, height)`.

| Check | Result |
| --- | --- |
| `FRAME_COUNT` is 24 | PASS |
| 24 finite, positive frames with parseable `translate/rotate` transforms at 13 sampled progress values including out-of-range input | PASS |
| Module pose held from 91% to 100% (identical states at 0.91, 0.95, 1) | PASS |
| No discontinuity across the expansion → fragmentation → reconstruction boundaries over 2,001 samples | PASS. Maximum frame delta 1.520 art units at p = 0.7565. |
| Final pose is a 6 × 4 reconstruction (6 x positions, 4 y positions) | PASS |
| Mobile branch switches the formation centre for tall art | PASS |
| Desktop FORM nesting is monotonic in size | PASS |
| Four accent frames at the static poses 0, 0.61 and 1 | PASS |

## 4. Static validation

Commands were run from the repository root in this session.

| Command | Result |
| --- | --- |
| `npm run typecheck` (`tsc -b`) | PASS, no diagnostics |
| `npm run lint` (`eslint .`) | PASS, no warnings |
| `npm run build` (`tsc -b && vite build`) | PASS. `dist/index.html` 1.03 kB (gzip 0.56 kB), `dist/assets/index-tMCuIfM4.css` 22.70 kB (gzip 5.28 kB), `dist/assets/index-yQItJvMd.js` 378.19 kB (gzip 126.45 kB), 50 modules, 196 ms |
| `git diff --check` | PASS (exit 0); only the repository's usual LF→CRLF notices |
| Dev server serving | PASS. The project's already-running Vite server at `http://localhost:5173` returned `200` for `/`, `/src/main.tsx`, `/src/App.tsx`, and every new or changed module; `/src/components/in-motion/InMotion.tsx` returned 18,970 bytes of transformed module code. A second `npm run dev` was refused by Vite's project lock, so the existing server was used and no process was stopped. |

The build and the dev server confirm the module graph compiles and serves; they do not confirm runtime rendering.

## 5. Targeted browser verification (NOT RUN)

The checkpoint brief requires measured browser evidence for the hero CTA, the marquee reversal, the manifesto reveal, three IN MOTION scroll states, both colour wipes, reduced motion in both directions, mobile layout, console cleanliness, and horizontal overflow.

None of it was executed. This environment exposes no browser tool — no `browser` tool is available to the agent, and `playwright`/`puppeteer` are not installed in `node_modules`. Starting Chrome or Edge and driving it by hand-written DevTools protocol code would be a bespoke replacement for the missing tooling and was not built.

Consequently **no measurement, screenshot, console result, overflow result, or timing in this checkpoint is browser evidence**, and none is reported here. Verdicts that depend on rendering remain open.

| Required measurement | Status |
| --- | --- |
| Hero render and CTA landing under the fixed header | NOT RUN |
| Marquee reversal and travel under natural scroll | NOT RUN |
| Manifesto reveal (hidden → revealed, no re-reveal) | NOT RUN |
| IN MOTION at three scroll states (chapter, type position, frame table) | NOT RUN |
| Both diagonal wipes (blue → orange → white) | NOT RUN |
| Reduced motion, full → reduced live switch | NOT RUN |
| Reduced motion, reduced → full live switch and position mapping | NOT RUN |
| Mobile 390 px layout, overflow, marquee and static fallback | NOT RUN |
| Console errors and warnings | NOT RUN |
| Frame-time or profiling evidence | NOT RUN |

## 6. QA gaps carried forward

- No Safari or Firefox verification of `dvh`/`svh`, `clip-path` polygon wipes, container queries, or `MediaQueryList` `AbortSignal` support.
- No screen-reader pass over the live-region chapter announcements or the `aria-hidden` plates.
- No physical-device test, including iOS dynamic-viewport behaviour where `svh` and `dvh` diverge; the IN MOTION travel is measured from the DOM, so the divergence should not break the mapping, but that is reasoning, not evidence.
- No performance profiling; no frame rate is claimed for the 72 rectangles. The three plates each render the full 24-frame SVG, so the steady-state cost is three times one plate plus per-frame attribute writes on the visible chapter change only.
- No verification that the kinetic stage and the static reading view agree visually, state by state.
- The contact address, the closing section, and the remaining navigation destinations are still pending UNF-007; header destinations stay inert placeholders.

## 7. Readiness

Static validation and the executed geometry invariants are green, and source review found no defect that could be confirmed without rendering. The checkpoint is reported as **PARTIAL** rather than PASS because the brief's targeted browser verification was not performed and no substitute evidence exists for it.

Recommended next steps, in order:

1. Run the section 5 checks in an environment with browser automation and append the measured results to this record.
2. Only then treat UNF-006 as closed, and only then start UNF-007.

## 8. UNF-006V-R1 browser follow-up

**PASS.** The 2026-11-30 smoke test closes the browser gap recorded above. Tested commit `084a691` on `main` using the existing Vite server at `http://localhost:5173/`. The Codex in-app browser ran at 1280 × 720 and 390 × 844. Comet DevTools ran the live motion preference switches at 1920 × 1080.

| Check | Observed result |
| --- | --- |
| Hero and CTA | The wordmark rendered at full opacity. **Explore campaign** landed at `#in-motion`, with the section top at 65.6 px and the header bottom at 66 px. |
| Marquee reversal | Scroll Y moved 611 → 813 → 611 px. The track translated −664.81 → −813.56 → −664.81 px. |
| Manifesto reveal | The heading spans started at opacity 0 and reached opacity 1 on passage through the section. They stayed revealed when scrolling back. |
| IN MOTION at 0%, 50%, and 100% | At scroll Y 1601, 2411, and 3221 px, the stage showed the nested FORM pose, scattered SHIFT pose, and reconstructed UNFORM pose. The sampled plate held 24 rectangles throughout. At midpoint, the `IN` lettering translated about 35 px right and 15 px up. At the end, the frames occupied six columns on Whiteout. |
| Diagonal wipes | At about 37%, the orange boundary ran from 47.61% at the top to 29.61% at the bottom. At about 70%, the white boundary ran from 60.77% at the top to 44.77% at the bottom. |
| Live reduced-motion switching | Switching to `reduce` during SHIFT exposed the static reading view at the transition into **Break the Frame**. Returning to the default preference restored the same kinetic chapter and visible wipe without a reload. |
| Mobile layout and overflow | At 390 × 844, the hero CTA reached the stage below the fixed header and the opening pose used tall artwork. Small-screen manifesto text was visible. At desktop and mobile sizes, document and body scroll widths matched the document client width (1265 and 375 px). |
| Browser console | The in-app browser captured zero errors or warnings during the desktop and mobile run. |

All six locked reference hashes matched. The previous source audit, 185-check suite, typecheck, lint, and build were outside this follow-up. Cross-browser, assistive-technology, physical-device, and performance checks remain open.
