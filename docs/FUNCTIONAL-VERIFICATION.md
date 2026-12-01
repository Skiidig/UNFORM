# UNF-007V — Functional Verification & Local Closure

**Verdict: PASS.** The UNF-007 functional experience was verified in Chromium with real browser
rendering at four viewports. Six confirmed defects were fixed and re-verified. Static validation
passes. Browser checks that cannot be reproduced with the available tooling are listed under
[Remaining limitations](#remaining-limitations) and are not claimed as passed.

This record covers the UNF-007V integration pass. The UNF-007A and UNF-007B static results
recorded previously in this repository were produced without browser rendering; they are not
evidence for anything in this document. Every result below was executed against the running Vite
application on 2026-11-30 / 2026-12-01.

## Environment and method

| Item | Value |
| --- | --- |
| Workspace | UNFORM repository root, branch `main`, HEAD `3bda743` before this checkpoint |
| Node.js / npm / Git | 26.13.1 / 11.20.0 / 2.56.0.windows.4 |
| Browser | OpenCode desktop Chromium, DPR 1 |
| Native window | 2576 x 1292 CSS px |
| Tested viewports | 1440 x 900, 1280 x 800, 390 x 844, 320 x 640 |
| Dev server | existing Vite server on `:5173`; final confirmation on a fresh `:5174` |

The desktop browser exposes no viewport-resize control, so the 1440/1280/390/320 viewports were
rendered in same-origin iframes sized exactly to those CSS dimensions, with the app loaded from
the same dev server (container queries, `svh`, sticky positioning, and fixed elements resolve
against the iframe viewport exactly as they would in a window of that size). Desktop interaction
testing was performed in the native window; mobile-width interaction testing was performed inside
the 390-wide iframe document. The tab was focused for animation-dependent checks, because Chromium
suspends smooth scroll animations in background tabs.

One dev-server caveat: the long-running `:5173` server returned a stale transformed module for
`SelectedWork.tsx` after a late edit. The page was re-verified on a fresh `:5174` server, and every
result below was confirmed there. This is a dev-tooling artifact, not a repository defect.

## Rendered verification

| Area | Results |
| --- | --- |
| Homepage composition | Hero, marquee, manifesto, IN MOTION, Selected Work, capabilities and closing render in the approved R2 order and surface sequence at all four viewports. No horizontal document overflow at any width (`scrollWidth === clientWidth`). |
| Header | Measured height 66 px at 1440/1280 and 63 px at 390/320; `--header-offset` matches exactly. Desktop labels and the Nitro Orange `LET'S TALK ↗` action fit inside the 5% gutter. Mobile shows the MENU control. |
| Hero | Opening translates the wordmark glyphs from 374.5 px to 0. Campaign CTA scrolls to `#in-motion` and settles at the measured 66 px header offset. Responsive artwork is unchanged from UNF-005. |
| Marquee | Moves only with document scroll (`--marquee-x` changes with position), no autonomous motion, no overflow. |
| Manifesto | One-time reveal reaches `data-revealed="true"` with final opacity 1; no clipping at 390/320 beyond the approved type scale. |
| IN MOTION | Progress measured 0.1434 / 0.6285 / 0.9725 / 1.0000 at scroll 2790 / 4200 / 5200 / 6100, surfaces `blue → orange → white`. Returning to the same positions reproduces the same progress and chapter, so the transformation is reversible. The final Whiteout state meets the Selected Work rule with no gap, overlap, or duplicate background. |
| Selected Work | Horizontal snap track at desktop widths; Previous/Next move the track and the index together (0 → 1739 → 2901 px, `01/03 → 02/03 → 03/03`), with correct disabled states. ArrowLeft/Right, Home and End work while the track is focused. Under 560 px the gallery stacks vertically with all three rows visible and the controls removed. Only the active card's row is visible, as in R2. |
| Routing | Direct loads of `/`, `/work`, `/work/in-motion`, `/work/counterform`, `/work/noise`, and `/work/<unknown>` all render the correct screen; unknown slugs reach the 404 route with both return links. Titles and meta descriptions are set per route. |
| History & scroll | Home → project → Back restores 5200 px exactly; Forward restores it again. Same-path anchor entries (`/#studio`, `/#in-motion`, `/#contact`) restore the offset the reader left on Back and Forward. A wheel gesture immediately after restoration continues from the restored offset (5200 → 5496), with no jump to zero. |
| Section anchors | Header STUDIO / IN MOTION / LET'S TALK resolve from the homepage, from `/work`, and from a project route, landing with the section top at exactly the measured header height (66 px desktop, 63 px at 390). Cold-loading `/#contact` resolves once, focuses the section heading, and settles at 66 px. A rapid replacement of one anchor request by another settles on the last one only, and the earlier in-flight animation no longer overrides the result. |
| Mobile menu | Opens with `aria-expanded="true"` and matching `aria-controls`; labels and index numbers are correct; Escape closes it and returns focus to the toggle; activating a destination navigates and closes it; resizing above 700 px closes it. No horizontal overflow while open, and the page continues to scroll. |
| Capabilities | Item 01 is open on arrival; one item open at a time; triggers expose `aria-expanded` and `aria-controls`; Enter and Space toggle; closing the open item leaves all four closed; panel bodies and tag lists are readable at 320. |
| Closing | One-time title reveal runs from opacity 0 / 24 px offset to opacity 1 / no transform and does not replay. BACK TO TOP returns to scroll 0. The contact block is a `role="note"` paragraph with no link, button, handler, or tab stop. No forms, inquiry flow, Focus Mode, or simulated success state exist anywhere in the build. |
| Lifecycle | After six repeated route changes and two project round trips: document height unchanged (11584 px), marquee repetition count unchanged (6 groups), IN MOTION progress identical at the same scroll positions, and no console warnings or errors, including no duplicate scroll-runtime message. |

## Confirmed defects and fixes

1. **Selected Work controls changed the index but never moved the track.**
   `goToIndex()` returned early whenever the requested index was in range, so the status text and
   active row updated while `scrollLeft` stayed put. Fixed in
   `src/components/work/SelectedWork.tsx`; the target is now clamped to the track range and applied.
2. **The third card was unreachable by the controls.**
   A 75%-wide card cannot be left-aligned at the end, so the last card's snap target sat beyond the
   maximum offset; Chrome discarded the control-driven smooth scroll and snapped back to card 2.
   The final card now uses `scroll-snap-align: end` (`selected-work.css`), which makes the real
   maximum a reachable snap position and preserves the R2 end state (card 3 right-aligned).
3. **Back/Forward between homepage section entries did not restore scroll.**
   A hash-only history traversal keeps the same pathname, so no route re-render occurred and the
   post-commit transition never restored the offset. An in-flight anchor animation could also
   continue past the restored position. `src/router/navigate.ts` now detects a same-path `popstate`,
   cancels in-flight smoothing, restores the entry's offset, and synchronises the runtime offset.
4. **The approved header action lost its arrow.**
   UNF-007B rendered `LET'S TALK` without the `↗` present in the approved header and in R2.
   Restored in `src/components/navigation/SiteHeader.tsx`.
5. **Project detail artwork shrank and the mobile title broke mid-word.**
   `max-height: 68svh` collapsed the 4/3 artwork to 816 px at 1440, leaving an empty column; it is
   now full width, as in the reference. Below 420 px the title clamp forced `COUNTERFORM.` to break
   as `COUNTERFOR` / `M.`; the R2 narrow-screen title baseline
   (`clamp(32px, 9.5vw, 44px)`) keeps every project title on one line. Both in `src/pages/pages.css`.
6. **`/work` skipped a heading level.**
   The index page's `h1` was followed directly by card `h3`s. Card titles now follow the section's
   heading level (`h2` on `/work`, `h3` on the homepage) in `SelectedWork.tsx`.

## Static validation

Run after the final changes:

```text
npm run typecheck   PASS
npm run lint        PASS
npm run build       PASS
git diff --check    PASS
```

## Accessibility

- Lighthouse on `/` and `/work/in-motion`: Accessibility 100, Best Practices 100.
- Lighthouse on `/work`: Accessibility 100 after the heading-order fix; Best Practices 100.
- Focus indicators verified on Royal Blue, Whiteout, and Nitro Orange surfaces; the skip link is the
  first tab stop and moves focus to `#main-content`.
- Contrast pairings render as documented: Whiteout/Royal Blue 12.52:1; Royal Blue/Whiteout 12.52:1;
  Royal Blue/Nitro Orange 4.55:1. No Whiteout-on-orange text exists.
- Lighthouse still reports `label-content-name-mismatch` on the `/work` gallery: inactive cards hide
  their title row, so the only visible text is the decorative cover artwork, whose words are not
  part of the link's accessible name. The accessible name does contain the project title and
  discipline. This is an automated heuristic finding on decorative SVG text; it does not affect the
  keyboard or screen-reader name of the link. No copy was changed to satisfy it.

## Remaining limitations

- **Reduced motion via a real OS preference was not emulated.** There is no browser-tool control for
  `prefers-reduced-motion`. The JavaScript lifecycle was verified with a temporary in-document
  `matchMedia` interception (added to `index.html` for the test and removed before commit): mounting
  under reduced motion produced the static chapters, no kinetic stage, no transform on the hero, and
  no Lenis instance; live switching to reduced disposed the runtime and restored the static chapter;
  switching back rebuilt the runtime and restored the exact kinetic progress (0.3877) and scroll
  position. The CSS `@media (prefers-reduced-motion: reduce)` reset itself was not exercised by an
  OS-level change.
- **No touch emulation.** Horizontal snapping was exercised with the controls, keyboard and programmatic
  scrolling. Real touch momentum and touchpad gestures were not driven.
- **No screen reader, Safari, Firefox, or real mobile device pass.** No frame-rate or mid-range device
  performance measurement was made.
- **`robots.txt` is not valid under the Vite dev server** (the SPA fallback returns HTML). Lighthouse
  SEO is 0.8 for that reason. It is a deployment artifact to resolve with the static host, not an
  application defect.
- **Header offsets differ from the 58 px baseline** by design: the header is 66 px desktop and 63 px
  narrow. `--nav-height` remains 58 px for the approved hero and closing baselines; only
  `--header-offset` carries the measurement.
- The selected-work end state, the project page artwork, and the header arrow were compared against
  R2 and the approved header at the tested widths only; no pixel-diff tooling was used.

## Files changed in this checkpoint

- `src/components/work/SelectedWork.tsx` — control target fix, contextual card heading level.
- `src/components/work/selected-work.css` — final card end alignment.
- `src/components/navigation/SiteHeader.tsx` — restored `↗` in the primary action.
- `src/pages/pages.css` — full-width project artwork, narrow-screen project title.
- `src/router/navigate.ts` — same-path history restoration and smoothing cancellation.
- `docs/FUNCTIONAL-VERIFICATION.md` (this record), `AGENTS.md`, `README.md`, `docs/ARCHITECTURE.md`.
