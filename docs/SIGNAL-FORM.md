# Signal / Form

The `experiment/signal-form` worktree implements the owner-approved R1 as a single-page digital art platform. Its base is `d1b0019`. The V1 material in this repository documents that baseline.

## Milestone status

- **SF-001 through SF-003 complete.** The single-page Signal / Form experience is implemented.
- **SF-004A through SF-004A-R2 approved.** Desktop lockups and artwork bleed were refined, redundant copy was removed, and the chapter and Interlude labels were placed at the bottom left.
- **SF-004C local checkpoint.** The owner approved the current visual design for a local commit based on `d1b0019`.
- **SF-004B, SF-004B-R1, and SF-004B-FINAL approved and frozen.** Motion continuity, scroll synchronization, Canvas 2D rendering, and headed presentation frame pacing were refined and owner-approved after interactive browser testing. Visual design, motion, and rendering performance are now frozen.
- **SF-005 release readiness complete.** The production build was re-verified in Chromium at 1440×900 and 390×844, static validation passes, and Lighthouse reports Accessibility 1.0, Best Practices 1.0, and SEO 1.0. The release candidate is not deployed.
- **SF-006-FINAL production release.** Signal / Form is live at `https://unform-six.vercel.app/` as v1.0.0. Canonical, Open Graph, and Twitter metadata, a 1200 × 630 social preview, `sitemap.xml`, and the robots sitemap line are included. V1 is preserved on `archive/v1`; the approved experimental checkpoint remains on `experiment/signal-form`.

## Release summary

### Creative direction

Signal / Form follows the owner-approved R1: monumental black display type on an ink/paper field, sharp editorial rules, and a single signal-orange accent. The palette is ink `#111111`, paper `#F0EEE8`, and signal `#FF5100`. There are no decorative gradients, rounded cards, shadows, or stock imagery; all movement and imagery are generated for the page.

### Production

- **Production URL:** `https://unform-six.vercel.app/`
- **Hosting:** Vercel, serving the static Vite build from `dist/`
- **Release:** v1.0.0
- **Production branch:** `main`
- **Historical V1:** `archive/v1` at `d1b0019`
- **Experimental checkpoint:** `experiment/signal-form`
- **Social preview:** `public/og-image.png`, 1200 × 630, generated from the approved hero artwork and typography
- **Repository:** [github.com/Skiidig/UNFORM](https://github.com/Skiidig/UNFORM)

### Technical stack

React 19.3.1, Vite 8.4.0, TypeScript 5.9.3, GSAP 3.15.1 with ScrollTrigger, Lenis 1.3.29, Canvas 2D, custom CSS, and the Web Animations API. npm is the only package manager and the existing `package-lock.json` is preserved. There is no backend, analytics, database, or external service.

### Six-section experience

1. **Opening** — the UNFORM wordmark, statement, and hero waveform with an "Explore UNFORM" link.
2. **Manifesto** — the masked "NOTHING STANDS STILL." statement and supporting copy.
3. **IN MOTION** — the sticky four-chapter stage: Formation, Interference, Flux, Reformation.
4. **Experiments** — the Signal, Interference, and Flux studies with live procedural artwork.
5. **Interlude** — "LESS FORM. MORE FEELING." over a quieter line composition.
6. **Epilogue** — "NOTHING IS FINAL.", the back-to-top control, the footer, and the motion setting.

A statement marquee divides the Opening and the Manifesto. The header carries the brand, section navigation, a reading-progress rule, and a native modal menu below 700 px.

### Procedural artwork

Every image is drawn at runtime on Canvas 2D. The opening is an orange waveform; Signal is a continuous wave field; Interference overlaps two moving ellipse families; Flux bends layered closed curves; the IN MOTION stage morphs through its four chapters; and the Interlude carries a quieter line composition. Pointer input adds a subtle two-stage response on desktop and is ignored for touch.

### Motion architecture

One Lenis runtime is integrated with the GSAP ticker, and one ScrollTrigger scrubs the IN MOTION progress value directly in both directions. Entrances and section reveals are scoped GSAP timelines; the marquee runs at 52 px/s through the Web Animations API. Reduced motion replaces the scroll-linked stage with a static single-stage view showing all four chapter descriptions, keeps the artwork static, and presents the marquee statement as readable text.

### Performance refinements

SF-004B and SF-004B-R1 addressed chapter-boundary discontinuities, per-frame Canvas overhead, and headed presentation cost. The verified results include a 63.8% reduction in IN MOTION rAF time, a marquee velocity range of exactly 52.00–52.00 px/s, zero dropped frames in the headed full-page scroll, and a 35.6× lower raster-flush peak. The detailed before-and-after evidence is recorded below.

### Accessibility

The page provides a skip link, one `h1`, labelled regions and navigation, visible focus rings, a keyboard-operable marquee control, and a native modal menu with Tab wrapping, Escape dismissal, focus return, and close-on-navigation. All canvases are decorative and hidden from assistive technology; the marquee is read once. Contrast is 16.28:1 for paper on ink, 5.78:1 for orange on ink, and 5.78:1 for ink on orange. The reduced-motion path preserves all content and navigation.

### Known limitations and release configuration

- The site runs on a free Vercel subdomain (`unform-six.vercel.app`); no custom domain is configured.
- The build uses root-absolute asset paths. Serve `dist/` from the domain root, or set an explicit Vite `base` before deploying under a subpath.
- The owner verified smooth motion in Brave, Edge, and the agent browsers. Comet-specific stuttering is a documented browser compatibility observation and is accepted as non-blocking.
- Physical mid-range mobile devices, Safari, and Firefox were not benchmarked in this checkpoint.
- Arial Black is the primary display face on Windows; the self-hosted Archivo Black WOFF2 is the shipped fallback. The Signal / Form entry uses the system monospace stack for labels.
- The V1 studio routes and components remain in the repository as preserved baseline source; they are outside the production entry point.

### Local development and production build

```powershell
npm ci
npm run typecheck
npm run lint
npm run build
npm run dev -- --host 127.0.0.1 --port 5187 --strictPort
```

Preview the production build:

```powershell
npm run preview -- --host 127.0.0.1 --port 5188 --strictPort
```

The production build is a static bundle in `dist/`: `index.html`, one JS asset, one CSS asset, `favicon.svg`, `robots.txt`, `sitemap.xml`, `og-image.png`, and the self-hosted font files with their license texts. The SF-005 build is 389.30 kB JS (129.86 kB gzip) and 13.43 kB CSS (3.75 kB gzip).

### Production identity and deployment

- Canonical URL, meta description, Open Graph URL/title/description/image/dimensions/alt, and Twitter `summary_large_image` metadata are declared in `index.html`.
- `public/og-image.png` is a 1200 × 630 PNG generated from the production hero artwork and display typography.
- `public/sitemap.xml` lists the canonical homepage only; hash sections are not separate URLs.
- `public/robots.txt` allows crawling and declares the sitemap.
- Vercel hosts the static `dist/` output at `https://unform-six.vercel.app/`; the production branch is `main`. No custom domain or host-specific configuration file is used.

### Release readiness evidence (SF-005)

- `npm run typecheck`, `npm run lint`, `npm run build`, and `git diff --check` pass.
- Chromium QA at 1440×900 and 390×844: all six sections render; the hero CTA and desktop navigation land at the measured header offset; the mobile menu traps and restores focus; all four IN MOTION chapters advance and reverse correctly; the artwork and marquee animate continuously; the marquee pauses and resumes; back-to-top returns to the Opening; site and system reduced motion both work; no horizontal overflow at five scroll positions; no broken resources; no application console errors or uncaught exceptions.
- Lighthouse on the production preview: Accessibility 1.0, Best Practices 1.0, SEO 1.0, no failing audits.
- Production metadata and assets: canonical URL, Open Graph and Twitter metadata, 1200 × 630 `og-image.png`, `sitemap.xml`, and the robots sitemap declaration are included in the production build.
- These are lab results on one Windows machine, not field or real-device measurements.

## Reference

The approved source is `references/UNFORM-Signal-Form-R1.html` in the original UNFORM worktree. Its SHA-256 is `9A5B2E5F289D43E00DC52A5D5C55F8ADAC6609C2668333D1D95470BFB68FE76B`.

The page follows R1 in order from Opening through Manifesto, IN MOTION, Experiments, Interlude, and Epilogue. The production entry point uses `src/signal-form/` and the shared motion utilities. The studio routes and components from the baseline are outside the production entry point.

## Local preview

```powershell
npm ci
npm run dev -- --host 127.0.0.1 --port 5187 --strictPort
```

For a built preview, run `npm run build` followed by `npm run preview -- --host 127.0.0.1 --port 5188 --strictPort`.

## Artwork and motion

- The opening uses the R1 orange waveform. Signal makes a continuous wave field, Interference overlaps two moving ellipse families, Flux bends layered closed curves, and Interlude carries a quieter line composition.
- The sticky IN MOTION stage follows native scroll through Formation, Interference, Flux, and Reformation. ScrollTrigger scrubs one progress value directly in both directions without secondary scrub lag. Smoothly overlapping cubic windows and bell-weighted corner-arc tip routing keep desktop curve tips outside the frame across chapter boundaries.
- Canvas drawing uses precomputed angle-addition lookup tables in reusable `Float64Array` buffers, `lineJoin = 'bevel'` on stroked curves, batched stroke passes (`stage`, `signal`, `flux`, `interlude`), and cached offscreen sprites for `interference`.
- Canvas scheduling uses header-aware `IntersectionObserver` bounds, prioritizes the primary visible canvas at full native refresh rate, alternates frames on peripheral secondary canvases while integrating exact elapsed time, caps per-canvas backing resolution to a `2_800_000` pixel budget (`0.75×` to `1.6×` DPR), and suspends offscreen and when the document is hidden.
- Lenis runs on `performance.now()` with priority ordering on the GSAP ticker. Pointer response uses a dual-stage exponential cascade and ignores touch movement. The `52 px/s` marquee runs on the compositor via Web Animations API (`track.animate`).
- The site setting persists across visits and honors the system preference. Reduced motion uses the static artwork, a readable marquee statement, and a single-stage view with all four chapter descriptions.

## Motion & Performance Verification (SF-004B / SF-004B-R1)

### Confirmed bottlenecks

- **IN MOTION discontinuities & double smoothing:** Non-overlapping quintic windows and abrupt `tailStrength` clamping caused tip-whip jumps (up to `0.9470` normalized displacement per `Δp = 0.01`), dead stops at chapter boundaries, and reversal lag from `scrub: 0.35` layered over Lenis.
- **Per-frame Canvas 2D & clock overhead:** Integer `Date.now()` 1 ms quantization in `gsap.ticker` caused marquee velocity jitter (`28.36–83.57 px/s` at 178.6 Hz). Unbatched strokes (`78` in `stage`, `66` in `interference`, `96` in `flux`, `49` in `signal`, `45` in `interlude`) and redundant trig evaluations saturated main-thread and GPU flushes.
- **Real-world headed presentation bottlenecks:** At `3440×1440 @ 180 Hz`, canvases occluded behind the `58 px` fixed header and overlapping Experiment neighbors ran concurrently (`hero+stage`, `signal+interference`, `flux+interference`), while `clipPath` animations on live `.art-frame` canvases triggered repeated repaints and Skia Graphite tile raster flushes (`SwapBuffers` spikes up to `40.96 ms`, `20` dropped frames during full-page scroll).

### Before-and-after benchmark results

**Headless Chromium CDP (`1440×900`, DPR `1.5`, ~178.6 Hz, baseline `a0f5ca3` vs. SF-004B):**

- `IN MOTION` slow + reverse `FireAnimationFrame` total: `1,319.23 ms` → `477.18 ms` (−63.8%), rAF p95 `2.35 ms` → `0.79 ms`, max frame interval `27.9 ms` → `16.6 ms`.
- `IN MOTION` rapid `FireAnimationFrame` total: `720.34 ms` → `273.34 ms` (−62.1%), `DroppedFrame` events `4` → `0`.
- Marquee velocity range (271 frames): `28.36–83.57 px/s` → `52.00–52.00 px/s` (0.00 px/s jitter).
- `Signal` / `Flux` `FireAnimationFrame` total: `394.11 ms` → `137.30 ms` (−65.2%) / `359.20 ms` → `164.41 ms` (−54.2%).
- `Hero` pointer `RecalculateStyle` / `GC`: `414` / `1` → `0` / `0`.

**Headed Chromium CDP (`3440×1440 @ 180 Hz`, NVIDIA GeForce RTX 4060 D3D11, before R1 vs. after R1, full-page continuous wheel scroll):**

- Presented `SwapBuffers` FPS: `178.5 Hz` → `180.0 Hz`.
- Swap interval `p95` / `max`: `5.90 ms` / `40.96 ms` → `5.70 ms` / `6.18 ms` (max −84.9%).
- Late frames (`> 11.2 ms` / `> 16.7 ms`): `9` / `7` → `0` / `0`.
- `DroppedFrame` events: `20` → `0`.
- `CommandBuffer::Flush` total / max: `838.8 ms` / `30.89 ms` → `306.1 ms` / `1.67 ms` (−63.5% total, 18.5× lower peak).
- `DoEndRasterCHROMIUM::Flush` total / max: `295.3 ms` / `30.62 ms` → `83.0 ms` / `0.86 ms` (−71.9% total, 35.6× lower peak).
- `DoFlushTileRasterGraphiteCommandsCHROMIUM`: `210.4 ms` (863×) → `43.5 ms` (271×).

### Adaptive resolution and geometry sampling trade-offs

- **Adaptive pixel budget (`2_800_000` pixels):** Preserves native `1.0×` on 1080p, `1.5×` on `1440×900`, and `1.6×` on mobile while scaling ultrawide buffers (e.g., `stage` `3417×1298` → `2715×1031`) to prevent Skia Graphite fill-rate saturation without visible softness.
- **Secondary canvas alternation:** When two canvases are simultaneously visible, the peripheral secondary canvas (`intersectionRatio < 0.45`) updates on alternating frames while integrating full elapsed `dt`, halving dual-canvas GPU flush pressure at a subtle refresh trade-off on off-center edges.
- **Curve step tuning & stroke batching:** Step counts (`stage` `150 → 120`, `hero` `150 → 128`, `signal` `180 → 144`, `flux` `110 → 96`, `interlude` `100 → 80`) and alpha-bucketed/paired strokes (`stage` `78 → 15`, `signal` `49 → 25`, `flux` `96 → 54`, `interlude` `45 → 15`) preserve all line counts, widths, and sub-pixel curvature (`< 0.35 px` sagitta delta).

### Browser compatibility and measurement limitations

- **Verified browsers:** Interactive motion is verified smooth by the owner in Brave, Edge, and the agent browsers. Comet-specific stuttering is a known browser-specific behavior and is accepted as non-blocking.
- **Measurement scope:** Lab traces were captured on one Windows desktop (`RTX 4060`, `3440×1440 @ 180 Hz` and `1440×900`) without concurrent external screen recording. Physical mid-range mobile devices, Safari, and Firefox were not benchmarked in this checkpoint.
- **Owner approval:** SF-004B and SF-004B-R1 approved by the owner after interactive browser verification; visual design, motion, and rendering performance are frozen at SF-004B-FINAL.

## Production adaptations

- Index, Experiments, and About anchor into the page. The mobile overlay uses a native modal dialog with keyboard focus wrapping, Escape, focus return, and close-on-navigation.
- The motion setting lives in the epilogue footer and mobile overlay. The marquee retains its keyboard-operable strip control.
- Responsive sizing keeps the full wordmark and opening link inside the viewport. Dark backing under small labels maintains contrast where artwork crosses them. Arial Black matches the R1 rendering on Windows. The existing self-hosted Archivo Black is the upright display fallback.
