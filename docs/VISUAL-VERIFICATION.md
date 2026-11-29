# UNFORM Visual Foundation Verification

| Field | Value |
| --- | --- |
| Checkpoint | UNF-004V, Final Visual Foundation Verification |
| Verdict | **PASS**, pending owner approval |
| Scope | UNF-004A typography system and UNF-004B production visual foundation |
| Verified | 2026-11-29 (local Windows workspace, branch `main`, HEAD `a3d904e`) |
| Authority | Owner decisions and `AGENTS.md`; this record reports evidence only |

This document records what was measured, how it was measured, and what could not be measured. It does not re-specify the design. Approved typography, color, layout, artwork, and motion decisions are unchanged.

---

## 1. Environment

- Windows, PowerShell, Node.js 26.13.1, npm 11.20.0, Vite 8.4.0, React 19.3.1, TypeScript 5.9.3.
- Dev server at `http://localhost:5173` (the owner's running instance, left untouched).
- In-app Chromium browser, single tab at 839 CSS px, plus same-origin iframes for exact-width measurement. An iframe viewport reproduces media queries, container queries, and `cqw` for its own document; it is width emulation, not device emulation.
- Production build inspected from `dist/` after `npm run build`.

## 2. Actual font faces

Nine `@font-face` declarations in `src/styles/fonts.css`; all WOFF2, same-origin from `/fonts/`.

| Family | Weight | Style | Files | `font-display` |
| --- | --- | --- | --- | --- |
| Archivo Black | 400 | normal | latin, latin-ext | block |
| Archivo | 100–900 | normal | latin, latin-ext | block |
| Archivo | 100–900 | italic | latin, latin-ext | block |
| IBM Plex Mono | 400 | normal | latin, latin-ext, symbols (U+2197, U+221E) | swap |

Verified in the browser: `document.fonts` resolves the declared families, and rendered text uses the shipped faces. No weight above 400 is requested from IBM Plex Mono anywhere in `src/`; display roles use Archivo 900/800 and Archivo Black 400, all of which exist in the shipped variable/static files. No synthetic oblique exists: the only `font-style: italic` is `.u-kinetic`, served by the true italic asset, and `.u-underline-accent` forces upright so the manifesto `<em>` never becomes italic.

## 3. Font loading and network

Initial route (`/`), measured from `performance.getEntriesByType('resource')` after an uncached reload:

| File | Encoded bytes | Transfer bytes |
| --- | --- | --- |
| `archivo-black-latin.woff2` (preloaded) | 18,604 | 18,904 |
| `archivo-var-latin.woff2` | 34,928 | 35,228 |
| `plex-mono-400-latin.woff2` | 14,648 | 14,948 |
| **Total** | **68,180 (66.6 KiB)** | 69,080 |

- Exactly three font requests occur on the initial route. No latin-ext subset, no italic face, no symbol subset, and no external or rejected font request was observed.
- `plex-mono-400-symbols.woff2` (1,376 B) is requested only when ↗ or ∞ renders (the foundation specimen). The production checkpoint page does not render either glyph.
- `/foundation-dev.html` requests five font files because it demonstrates the kinetic italic and the symbol glyphs; `/typography-dev.html` additionally loads the unselected candidates from `dev/typography/fonts/` (Space Grotesk, IBM Plex Mono 500) and latin-ext subsets, which is expected for a comparison specimen and stays out of production.
- Only the primary display face is preloaded, which is justified: it is the largest above-the-fold lockup.
- `font-display: block` on display faces is an accepted tradeoff: a 300px lockup that first paints in a fallback reflows severely. The cost is a possible invisible-text window of up to ~3s; on the tested local origin the faces arrived within 18–27ms. This is not a production-network measurement.
- Timings on the development server (no throttling): FCP 120ms, DOMContentLoaded 97ms, load 98ms, zero long tasks over 50ms in a retained renderer trace.
- **CLS not measured.** The trace tooling does not compute layout shift and no buffered observer was available across a reload. No CLS claim is made for the checkpoint screen or the future homepage.

## 4. Word spacing and lockup

The 0.1em display word-spacing correction is present on `.u-display-md`, `.u-display-lg`, `.u-display-xl`, `.u-display-service`, and `.u-kinetic` only. Body copy, hero copy, micro labels, the wordmark, and the kinetic-lockup context carry no added spacing (computed `word-spacing` is 0px); the corrected roles compute 3.20–11.50px depending on rendered size.

Computed values in the specimen: manifesto at 78.03px renders `word-spacing: 7.80px` (0.1em); at the 80px clamp ceiling it is 8.00px. This restores the reference word gap (the Archivo space glyph is 0.18em against Arial's 0.278em) without changing size, weight, tracking, or line-height. No unwanted wrapping or glyph collision was observed at any tested width.

Lockup measurement, `.u-wordmark` with the −1% inline bleed:

| Emulated width | Page/container | Rendered size | Glyph run | Run / container | H-scroll |
| --- | --- | --- | --- | --- | --- |
| 1440 | 1425 | 299.25px | 1363.31px | 95.67% | none |
| 1024 | 1009 | 211.89px | 965.33px | 95.67% | none |
| 768 | 753 | 158.13px | 720.41px | 95.67% | none |
| 390 | 375 | 78.75px | 358.78px | 95.68% | none |
| 320 | 305 | 64.05px | 291.81px | 95.68% | none |

The glyph-run proportion matches the reference measurement of ~95.68%. The **91.8%** figure remains the measured reference **h1 block box** (the element box, narrower than its glyph run); it is not the glyph-run target and must not be quoted as one. The metric-derived Arial Black identification is unchanged: it rests on canvas and weight-resolution evidence in this Chromium/Windows environment and was not confirmed by platform-font inspection.

Punctuation stays visible: the Nitro Orange period is the last glyph of the run, and the run's right edge stayed inside the client edge at every width (0.7px of margin at 320, ~16px at 1440 after the scrollbar). No clipping occurs, but the lockup has almost no tolerance at 320 CSS px; UNF-005 must preserve that constraint.

## 5. Responsive and layout results

- Widths checked: 1440, 1024, 768, 390, 320 CSS px on `/foundation-dev.html`, plus the live 839px tab.
- No horizontal overflow at any width: `documentElement.scrollWidth === clientWidth`, and a per-element scan found no box extending past the viewport by more than 1px.
- Display headings wrap at intentional points and do not collide; the manifesto keeps three lines down to 320px.
- Body copy renders in system Arial at 13px/21.45px (editorial) and 12–17px/1.5 (hero copy), both reference-derived baselines. The 13px editorial size and the 10px micro label sit below the 16px body-text guidance; they are approved reference baselines, not accidental values. Long-form production copy should not inherit them without an owner decision.
- Section gutters measure 5% of the container, matching the references; the specimen's 2/1 editorial split collapses at narrow widths by design.
- Native document scrolling only: no inner scroller, no global `overflow-x: hidden`, no scroll hijacking. `html` carries `scroll-padding-top: var(--nav-height)` for a future sticky header.
- The CTA circle (65–96px) sits on the control baseline and centers its inline SVG; filled, outlined, and circular actions align on one row and wrap without overflow.

## 6. Accessibility results

- Contrast recomputed from the actual composited colors (WCAG 2.x relative luminance, alpha blended in sRGB): Royal Blue on Whiteout 12.52:1, Whiteout on Royal Blue 12.52:1, Royal Blue on Nitro Orange 4.55:1, Whiteout on Nitro Orange 2.75:1, 72% Royal Blue on Whiteout 5.78:1, 72% Whiteout on Royal Blue **7.05:1** (previously documented as ~9.3:1), 72% Royal Blue on Nitro Orange **3.43:1** (previously documented as ~2.3:1), 40% Royal Blue on Whiteout 2.37:1. The two corrected values came from blending luminance instead of blending the sRGB colors first; both still support the design decisions (7.05:1 passes normal text, 3.43:1 does not, so orange surfaces keep full-strength Royal Blue).
- Focus token per surface: `#191970` on Whiteout, `#E9ECEF` on Royal Blue, `#191970` on Nitro Orange. The global rule is a 2px outline at 3px offset using `--color-focus`, so no orange ring can appear on Whiteout. This was verified by computed custom-property values and by the built CSS, **not** by rendering a focused element in this session.
- `aria-disabled` is reported as `disabled` in the accessibility tree, and the control stays focusable, as ARIA expects. Activation still dispatches a click, so the owning handler must ignore it; the CSS state is presentation only. The specimen's aria-disabled button has no handler, so it is inert; the contract is now documented in `primitives.css` and `DESIGN.md` 5.3.
- The `disabled` attribute removes its button from the tab order and it cannot receive focus.
- Lighthouse on the foundation specimen: accessibility **1.0**, best practices **1.0**, SEO 0.8 (a development specimen with no page metadata of its own).
- **Real keyboard traversal and activation: NOT RUN.** The desktop browser window was not OS-focused, so the harness refused synthetic key and pointer input. Tab order, focus-ring rendering, and Enter/Space activation on the three surfaces still need a short manual pass. Nothing in the stylesheet suggests a failure, but this record does not claim one was observed.
- **200% and 400% browser zoom: NOT RUN.** No zoom control or device-emulation tool was available. The 320 CSS px measurement is the WCAG 1.4.10 reflow proxy and passes without two-dimensional scrolling; it is not a substitute for real zoom, and no zoom claim is made.
- No screen-reader, high-contrast-mode, forced-colors, or real-device testing was performed. This is not a claim of complete accessibility conformance.

## 7. Motion regression

The committed UNF-003 architecture was not modified. Harness run on a fresh document: **19 PASS, 0 FAIL, 2 NOT RUN** (the two manual keyboard rows), matching the recorded baseline. `motion-dev.html?reduced=1` starts in reduced mode with runtime `native only`, zero Lenis instances, no runtime classes on `html`/`body`, and working native scrolling (scrollY 700 after a programmatic scroll). No motion infrastructure change was made.

## 8. Production isolation

`dist/` after `npm run build`:

- `index.html`, one hashed JS chunk, one hashed CSS file, nine WOFF2 files, three OFL texts, and `public/fonts/README.md`. Nothing else.
- No development specimen HTML, typography diagnostic code, motion harness, preference simulation, failure injection, or reference HTML.
- No Space Grotesk and no IBM Plex Mono 500 binary.
- The built CSS contains nine `@font-face` rules whose only `url()` targets are `/fonts/*`; the production entry reaches only `src/main.tsx` → `src/App.tsx` → the five production stylesheets and the motion runtime.
- Both reference prototypes are byte-identical to their recorded SHA-256 values (`D55E4986…240A` and `5F06A808…5E2F`).

## 9. Build and validation

| Check | Result |
| --- | --- |
| `npm ls --depth=0` | All declared packages present; no extraneous packages |
| `npm run typecheck` | PASS |
| `npm run lint` | PASS |
| `npm run build` | PASS, 33 modules |
| `npm audit` | 0 vulnerabilities |
| `git diff --check` | PASS (LF→CRLF notices only) |

Build output: `dist/assets/index-*.js` 357.83 kB (119.90 kB gzip), `dist/assets/index-*.css` 12.48 kB (3.03 kB gzip), `dist/index.html` 1.05 kB (0.58 kB gzip). StrictMode remains enabled in `src/main.tsx`. No dependency changed.

## 10. Findings and corrections

| ID | Severity | Finding | Action |
| --- | --- | --- | --- |
| V-1 | P2 | `.u-btn` declared `font-weight: 700` while only IBM Plex Mono 400 ships, producing synthetic bold (measured 40% more ink at identical advance widths, no 700 face loaded) | Corrected: weight 400 with the emphasis carried by the filled surface, size, and tracking |
| V-2 | P2 | `README.md` and `ARCHITECTURE.md` recorded 12.37 kB CSS / 3.01 kB gzip against an actual 12.48 kB / 3.04 kB | Corrected to measured values |
| V-3 | P3 | `aria-disabled` styling had no documented behavioural contract | Documentation added in `primitives.css` and `DESIGN.md`; future handlers must guard activation |
| V-4 | P3 | U+2191 is not in the Plex Mono subsets and falls back to the platform mono face | Deferred to the footer implementation; an accessible inline SVG is preferred, no font asset added |
| V-5 | P3 | `font-display: block` carries an invisible-text window; CLS unmeasured | Documented as an accepted tradeoff; revisit in UNF-005 with a production network profile |
| V-6 | P2 | Two recorded contrast ratios for muted text used luminance blending instead of sRGB compositing, overstating 9.3:1 and understating 2.3:1 | Corrected to the measured 7.05:1 (Whiteout 72% on Royal Blue) and 3.43:1 (Royal Blue 72% on Nitro Orange) in `tokens.css`, `layout.css`, `DESIGN.md`, and the foundation specimen; decisions unchanged |
| V-7 | P3 | Editorial copy at 13px and micro labels at 10px are below the 16px body-text guidance | Recorded as approved reference constraints; long-form production copy must not inherit them without an owner decision |

No P0 or P1 defect remains open. No correction changed the palette, the type selection, the approved scale, the artwork geometry, or the motion architecture.

## 11. Limitations

- Width emulation used same-origin iframes, not real devices or real zoom.
- Keyboard, screen-reader, forced-colors, and real-device checks were not run in this session.
- CLS, LCP, INP, and production-network font timing were not measured. Dev-server FCP is not a homepage performance claim.
- The production hero does not exist, so no hero reflow, lockup-in-composition, or hero fidelity claim is made.

## 12. Readiness

- **UNF-004 closure commit:** ready. The accumulated change set is the UNF-004A/UNF-004B work plus this verification pass; the owner performs the commit.
- **UNF-005:** ready to start after that commit and explicit owner approval. The foundation's open items for the hero are the 320px lockup tolerance, the `font-display` policy under a production network profile, and the deferred back-to-top symbol.
