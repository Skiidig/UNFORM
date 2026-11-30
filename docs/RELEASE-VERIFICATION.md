# UNF-009 — Release Verification

Release readiness review of the production build. The creative direction, motion, artwork, typography, layout, routing, and functionality are unchanged except for the confirmed fixes below. This checkpoint prepares a local release candidate; it does not deploy.

- Date: 2026-12-01
- Branch: `main`
- Parent commit: `e014ceb` (UNF-008R)
- Environment: Windows 11 Pro; Node.js 26.13.1; npm 11.20.0; Vite 8.4.0; Chromium 152 (Microsoft Edge headless and the in-app Chromium browser)
- Production build: `npm run build`, served with `npm run preview` at `http://localhost:4173`

## 1. Confirmed defects and fixes

| # | Severity | Defect | Fix |
| --- | --- | --- | --- |
| 1 | P1 | `robots.txt` did not exist, so the SPA fallback would answer it with HTML. Lighthouse SEO 0.8. | Added `public/robots.txt`. It is emitted as a static `text/plain` file and declares no Sitemap until the origin is known. SEO is 1.0. |
| 2 | P2 | The browser requested `/favicon.ico`; the preview returned `404` and logged a resource error on every load. | Added `public/favicon.svg`, linked from `index.html`. The 404 and its log entry are gone. |
| 3 | P2 | Lighthouse `label-content-name-mismatch` on the Selected Work gallery. The visible cover lettering was inside the card link, so the link name could not contain it without reading decorative artwork copy. | The card link is now an empty overlay over the card, and the artwork, index, title, and meta sit outside it. The name is `View <project title> <discipline> / <index> project details`; the whole card remains clickable and one tab stop. Card hover/focus states moved to `:has(.project__link…)`. |
| 4 | P2 | The same audit fired on the moving marquee: the visible strip copy was inside the pause button, and the static label did not track the paused state. | The strip and transport now sit outside an empty overlay button that covers the strip. The whole strip remains the keyboard-operable control. The name switches between `Pause marquee` and `Resume marquee`; the paused style uses `data-paused`. |
| 5 | P3 | Only a description meta tag was present; there was no social metadata, and the home description omitted the fictional-studio disclosure. | Added `og:type`, `og:site_name`, `og:title`, `og:description`, `twitter:card`, `twitter:title`, and `twitter:description`. `useRouteTransition` keeps both titles and descriptions in step with the active route. The home description now states that the studio is fictional. |

No canonical URL, `og:url`, social preview image, studio email, social profile, or new project claim was invented.

## 2. SEO, metadata, and deployment artifacts

Lighthouse on the production preview (`/` and `/work`):

| Audit | Result |
| --- | --- |
| Accessibility | 1.0 |
| Best Practices | 1.0 |
| SEO | 1.0 |
| Failing audits | none |

Per-route metadata was exercised in the browser:

| Route | Document title | Description |
| --- | --- | --- |
| `/` | `UNFORM — Form is temporary.` | Fictional independent studio; kinetic brutalism, Swiss editorial, digital avant-garde. |
| `/work` | `Selected Work — UNFORM` | Three self-initiated concept studies. |
| `/work/counterform` | `COUNTERFORM. — UNFORM` | `COUNTERFORM. — VISUAL IDENTITY. A self-initiated concept study by UNFORM.` |
| unknown path | `Page not found — UNFORM` | `This address is not part of the UNFORM index.` |

`og:title`, `og:description`, `twitter:title`, and `twitter:description` follow the same route values.

Production output and static access:

- `dist/` contains `index.html`, one hashed JS file, one hashed CSS file, `/fonts`, `robots.txt`, and `favicon.svg`.
- Development pages (`motion-dev.html`, `typography-dev.html`, `foundation-dev.html`, `unform-v4.1-dev.html`, `dev/`, `references/`) are not present in `dist/`.
- `robots.txt` is served as `text/plain` with the expected body.
- `/assets/*.js`, `/assets/*.css`, `/fonts/*.woff2`, and `/favicon.svg` are served directly with correct content types.
- `/work/noise` loads directly and renders the project page.
- `/does-not-exist` renders the in-app NOT FOUND route with its title, description, and return links.
- A generic SPA rewrite returns the app shell with a `200` status for unknown extensionless paths, including `/motion-dev.html`. The development file itself is not served.

## 3. Accessibility

- The gallery and marquee `label-content-name-mismatch` findings are resolved; Lighthouse reports no failing audits.
- Project card link name: `View IN MOTION. DIGITAL CAMPAIGN / 001 project details`. The overlay link measured 665×578 px at a 1000 px viewport, exactly the card box.
- Keyboard:
  - Tab from the gallery track reached the first card link with a visible `2px` Royal Blue focus ring.
  - Enter on the focused card opened `/work/in-motion`.
  - The Next control advanced the gallery from `02 / 03` to `03 / 03`; `scrollLeft` moved from 675 to 1128, the track maximum.
  - Enter on the focused marquee control paused the loop (`aria-pressed="true"`, name `Resume marquee`, transport `RESUME`, Royal Blue transport background). Pressing it again resumes.
- Hover on a project card still runs the approved artwork shift and arrow treatment.
- Focus, marquee pause/resume, skip link, route focus, and the existing semantic structure are preserved.
- Reduced motion was verified with Chromium media emulation (`prefers-reduced-motion: reduce`) at 390×844 after the production build loaded:
  - 0 animations, hero transform `none`;
  - IN MOTION scroller `display: none`, static chapters shown;
  - no kinetic marquee, static statement shown, marquee button hidden;
  - no horizontal overflow; content and navigation intact.
- No new visual control or redesign was introduced.

## 4. Production-build measurements

Fresh-load browser measurements, Chromium headless, local production preview, cache disabled. These are lab measurements on one machine, not field data.

| Metric | Desktop 1440×900 | Mobile 390×844 (DPR 2) |
| --- | --- | --- |
| FCP | 180 ms | 100 ms |
| LCP | 1212 ms | 1088 ms |
| CLS | 0.00013 | 0 |
| Long tasks at load | 1 × 109 ms (startup script evaluation) | none observed |
| Long tasks during IN MOTION traversal | none | not sampled |
| Running animations with marquee offscreen | 0 | — |
| Horizontal overflow | none | none |
| Header height | 66 px | 63 px |

Functional observations:

- Hero opening: no inline transform remained after the entrance resolved; the composition settled correctly.
- IN MOTION: a stepped scroll traversal produced live geometry (`translate(304.8 128.66) rotate(10.39) scale(75.81 106.93)` sampled mid-canvas) with no long tasks and no application errors.
- Marquee: paused while offscreen, running while visible; the strip moved 20 px in 400 ms (50 px/s) and paused/resumed from the control.
- Route navigation: `/` → `/work` → `/work/in-motion`, correct titles, focus on `main`, scroll restored to the top.
- Mobile `/work`: `scrollWidth` 390 (no overflow), MENU control 48×32 at 390 px, vertical gallery, all three title rows visible.
- Console: no application errors or resource failures after the favicon fix.

Build output:

| File | Size | Gzip |
| --- | --- | --- |
| JS | 407.99 kB | 134.88 kB |
| CSS | 42.81 kB | 8.76 kB |
| HTML | 2.07 kB | 0.80 kB |
| Favicon | 0.53 kB | — |

Nine WOFF2 files remain in `public/fonts/` with their OFL texts. The fresh load transferred about 254 kB including 110 kB of fonts. No new dependency was added; `package.json` and `package-lock.json` are unchanged.

## 5. Validation

Run after the final source changes:

```text
npm run typecheck   PASS
npm run lint        PASS
npm run build       PASS
git diff --check    PASS
```

Reference checksums and the dependency manifests were checked against `docs/PROTOTYPE-REFERENCE.md` and `package.json`; both are unchanged.

## 6. Remaining release requirements

Owner input is required before deployment:

1. Production host and canonical origin. These determine the canonical URL, `og:url`, and the `Sitemap:` line in `robots.txt`.
2. Host rewrite for client routes that does not shadow real static files (`/work`, `/work/:slug`), plus a decision on returning a true `404` status for unknown paths. The current fallback returns the in-app NOT FOUND page with `200`.
3. A social preview image. None is shipped, so no `og:image` is claimed.
4. The confirmed contact address. The closing block remains a non-interactive placeholder until it is supplied.

## 7. NOT RUN

- Safari and Firefox.
- Physical iOS or Android devices; real touch momentum and gestures.
- A screen reader pass (NVDA, JAWS, VoiceOver).
- An OS-level reduced-motion change; emulation was used.
- Lighthouse performance scoring, CPU profiles, frame-rate sampling, and mid-range device testing.
- An actual static-host or CDN deployment, including compression, cache headers, and the real 404 response.
- Lighthouse on `/work/in-motion` in this checkpoint; UNF-007V recorded Accessibility 100 for that route before these isolated fixes.

No physical-device or cross-browser performance is claimed.
