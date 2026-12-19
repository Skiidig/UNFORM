# UNFORM

**Form is temporary. Minimal in form. Infinite in motion.**

Signal / Form is a single-page digital artwork about movement. UNFORM is a
fictional studio; the site is concept work, with no clients, awards, or
testimonials behind it.

[![UNFORM — Signal / Form](public/og-image.png)](https://unform-six.vercel.app/)

**Live:** [unform-six.vercel.app](https://unform-six.vercel.app/) · **Release:** v1.0.0 ·
**Source:** [github.com/Skiidig/UNFORM](https://github.com/Skiidig/UNFORM)

## The experience

One page, six movements, in order:

1. **Opening** — wordmark, statement, and an orange hero waveform.
2. **Manifesto** — the masked “NOTHING STANDS STILL.” statement.
3. **IN MOTION** — a sticky four-chapter stage (Formation, Interference, Flux,
   Reformation) scrubbed by native scroll in both directions.
4. **Experiments** — Signal, Interference, and Flux as live procedural studies.
5. **Interlude** — “LESS FORM. MORE FEELING.” over a quieter line composition.
6. **Epilogue** — “NOTHING IS FINAL.”, back to top, footer, motion setting.

A statement marquee sits between Opening and Manifesto. Every image is drawn
at runtime on Canvas 2D; there is no stock imagery. Pointer input adds a
subtle response on desktop and is ignored on touch.

Motion runs on one Lenis instance tied to the GSAP ticker, with a single
ScrollTrigger value driving the IN MOTION stage. The marquee runs at 52 px/s
through the Web Animations API. Reduced motion swaps the scroll-linked stage
for a static view with all four chapter descriptions and keeps every control
usable.

## Stack

| Layer | Choice |
| --- | --- |
| UI | React 19.3.1, TypeScript 5.9.3, custom CSS |
| Build | Vite 8.4.0, npm only (`package-lock.json` is the only lockfile) |
| Motion | GSAP 3.15.1 with ScrollTrigger, Lenis 1.3.29 |
| Artwork | Canvas 2D, Web Animations API |
| Hosting | Vercel, static `dist/` build from `main` |

No backend, analytics, database, or external service. Display type is Arial
Black on Windows with the self-hosted Archivo Black as fallback; labels use
the system monospace stack.

## Run it

Requires Node.js `^20.19.0 || >=22.12.0`.

```powershell
npm ci
npm run dev -- --host 127.0.0.1 --port 5187 --strictPort
```

```powershell
npm run typecheck
npm run lint
npm run build
npm run preview -- --host 127.0.0.1 --port 5188 --strictPort
```

Serve `dist/` from the domain root; asset paths are root-absolute.

## Accessibility and limits

Skip link, one `h1`, labelled regions, visible focus rings, a
keyboard-operable marquee, and a native modal menu below 700px with focus
wrapping and Escape. Canvases are decorative and hidden from assistive
technology. Contrast: paper on ink 16.28:1, orange on ink 5.78:1.

Known limits: the site runs on a free Vercel subdomain with no custom domain;
physical mobile devices, Safari, and Firefox were not benchmarked; Comet shows
a documented browser-specific stutter. Full evidence and measurements are in
[SIGNAL-FORM.md](docs/SIGNAL-FORM.md), including the SF-004B/SF-004B-R1
performance verification.

## Documentation

- [Signal / Form release documentation](docs/SIGNAL-FORM.md) — milestones,
  artwork and motion architecture, performance evidence
- [Design](docs/DESIGN.md) · [Motion](docs/MOTION.md) ·
  [Architecture](docs/ARCHITECTURE.md)
- [V1 archive](docs/V1-ARCHIVE.md) — the earlier studio site, preserved on the
  `archive/v1` branch and outside the production entry point
- [AGENTS.md](AGENTS.md) — read before making changes

## License

No license file is present; the code and artwork are not released under a
license. Shipped fonts (Archivo, Archivo Black, IBM Plex Mono) are third-party
assets under the SIL Open Font License 1.1, with license texts in
`public/fonts/`.

UNFORM is fictional. There is no public contact address or inquiry channel.
