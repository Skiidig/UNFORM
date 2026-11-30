# AGENTS.md

Persistent instructions for any coding agent working on UNFORM. Read this file before making changes.

## 1. Project Identity

UNFORM is a fictional independent digital and creative studio.

- Tagline: **Form is temporary.**
- Signature experience: **IN MOTION**.
- Creative direction: Kinetic Brutalism × Swiss Editorial × Digital Avant-Garde.
- Primary objective: a premium, immersive, motion-first studio website with meaningful functionality.
- All portfolio projects are self-initiated concept works. Never fabricate clients, awards, testimonials, business statistics, or commercial achievements.

The production homepage contains the signature hero and navigation shell, kinetic marquee, studio manifesto, and full-bleed IN MOTION. It uses the UNF-003 motion foundation and UNF-004B visual foundation. The owner-approved UNF-006P-R2 homepage prototype is a frozen development-only visual and behavioral reference.

## 2. Current Checkpoint

- Completed: UNF-001, Creative Direction (conceptual).
- Completed: UNF-002, Project Initialization & Design Specification.
- Completed: UNF-002R, Approved Prototype Reconciliation & Hero Specification.
- Completed: UNF-003, Motion Foundation (sub-checkpoints UNF-003A through UNF-003E, integration gate UNF-003V).
- Completed: UNF-004A, Typography Direction and Specimen Validation (owner approved the recommended typography direction).
- Completed: UNF-004B, Production Visual Foundation & Design System.
- Completed: UNF-004V, Final Visual Foundation Verification (evidence in `docs/VISUAL-VERIFICATION.md`).
- Completed: UNF-005A, Production Signature Hero — Static Composition & Responsive Artwork.
- Completed: UNF-005B, Signature Hero Choreography & Final Wordmark Refinement.
- Completed: UNF-005V, Final Signature Hero Integration & Visual Verification (evidence in `docs/HERO-VERIFICATION.md`).
- Approved: UNF-006P, homepage prototype; UNF-006P-R1; UNF-006P-R2. Reference lock and verification are recorded in `docs/PROTOTYPE-V41-VERIFICATION.md`.
- Completed: UNF-006A production composition and UNF-006B kinetic choreography.
- Completed: UNF-006V independent static verification and UNF-006V-R1 targeted browser smoke test. See [the IN MOTION verification record](docs/IN-MOTION-VERIFICATION.md).
- Implemented: UNF-007A, Selected Work section and `/work` + `/work/:slug` routes on the native History API. See `docs/ARCHITECTURE.md` §6.
- Implemented: UNF-007B, capability accordion, closing contact stage and footer, production MENU disclosure, cross-route section anchors, and the measured sticky-header offset. See `docs/ARCHITECTURE.md` §6.8.
- Completed: UNF-007V, browser-capable integration verification and local closure. Six defects (Selected Work controls and end snap, same-path history restoration, header arrow, project artwork width, mobile title break, `/work` heading order) were fixed and re-verified. See [the functional verification record](docs/FUNCTIONAL-VERIFICATION.md).
- Approved: UNF-008 and UNF-008R, cinematic motion refinement (hero assembly, pausable marquee loop, masked manifesto and closing type, refined IN MOTION curves and wipes, editorial and route entrances, and control timings). Implementation committed locally; timing and easing are recorded in `docs/MOTION.md`.
- Prepared: UNF-009, release candidate. Static metadata, `robots.txt`, favicon, SPA deep-link behavior, static-asset access, and the gallery/marquee label-in-name fixes are verified on the production build. Release configuration still requires the host, domain, canonical/social preview assets, and the contact address. See `docs/RELEASE-VERIFICATION.md`.
- Next: owner release authorization, production host configuration, and deployment. UNF-009 does not deploy.

Checkpoint sequence:

1. UNF-001, Creative Direction.
2. UNF-002, Project Initialization & Design Specification.
3. UNF-002R, Approved Prototype Reconciliation & Hero Specification (supplemental).
4. UNF-003, Motion Foundation.
5. UNF-004, Visual Foundation (UNF-004A typography, UNF-004B production visual foundation, UNF-004V verification gate).
6. UNF-005, Signature Hero.
7. UNF-006P, approved homepage prototype checkpoints.
8. UNF-006A, production composition.
9. UNF-006B, kinetic choreography.
10. UNF-006V, independent verification, with UNF-006V-R1 browser follow-up.
11. UNF-007, remaining functional experience (UNF-007A, UNF-007B).
12. UNF-007V, functional verification and local closure.
13. UNF-008 and UNF-008R, cinematic motion refinement (owner-approved).
14. UNF-009, release readiness (local release candidate prepared; no deployment).

## 3. Authority and Precedence

Project-specific owner decisions take precedence over every generic skill recommendation, design pattern, framework default, or agent preference.

1. Explicit owner instruction.
2. `AGENTS.md` and the checkpoint brief.
3. `docs/HERO-SPEC.md`, `docs/PROTOTYPE-REFERENCE.md`, `docs/DESIGN.md`, `docs/MOTION.md`, `docs/ARCHITECTURE.md`.
4. Existing code and configuration.
5. Generic skill advice.

Reference hierarchy for visual and interactive decisions:

1. Explicit owner-approved requirements.
2. Existing production hero and `references/UNFORM-v1.1-plus-hero.html` govern the hero.
3. `references/UNFORM-v4-fullbleed-reference.html` governs exact IN MOTION geometry.
4. The approved UNF-006P-R2 prototype governs final homepage composition, typography, choreography, and interactions outside the production hero.
5. `references/UNFORM-prototype-v1.1.html` governs remaining content and identity where later approved decisions do not supersede it.
6. Production architecture in `docs/ARCHITECTURE.md` governs implementation boundaries, not prototype appearance or behavior.

Do not use a skill to override a locked decision. Do not claim a skill was used if it is unavailable. Read a skill's instructions before applying it.

Available skills include `impeccable`, `no-ai-slop`, `ui-ux-pro-max`, `browser`, `humanizer`, and `find-skills`. Do not install additional skills automatically. Use `impeccable` and `no-ai-slop` for design and prose work, and `ui-ux-pro-max` selectively for accessibility and interaction checks.

## 4. Approved Creative Direction

Preserve:

- Monumental oversized typography.
- Heavy, broad, non-condensed letterforms.
- Asymmetric editorial compositions.
- Precise Swiss grid alignment.
- Experimental graphic artwork.
- Sharp edges.
- Strong hierarchy.
- Immersive scrolling.
- Purposeful motion.
- Premium brutalist craft.

Avoid:

- Generic AI-generated aesthetics.
- SaaS dashboard patterns.
- Generic card grids.
- Glassmorphism.
- Rounded corners beyond zero or native controls.
- Decorative gradients.
- Unnecessary shadows.
- Random visual effects.
- Animation without narrative purpose.
- Repetitive procedural artwork.
- Condensed display typography.
- Unapproved visual redesigns.

The V1.1+ prototype governs the hero, and the full-bleed reference governs IN MOTION geometry. The owner-approved V4.1-R2 prototype governs the final homepage treatment outside the hero. V1.1 supplies content and identity not superseded by later decisions. All three HTML references are locked and checksummed in `docs/PROTOTYPE-REFERENCE.md`. Prototype code is a visual and behavioral reference, not production architecture.

Do not claim production visual fidelity until UNF-005 is implemented and compared against the reference. Google Stitch was rejected; do not use it.

## 5. Design Constraints

### Color

Exactly three base colors:

- Royal Blue `#191970`
- Nitro Orange `#FB5607`
- Whiteout `#E9ECEF`

Do not add Blackstone, pure black, pure white, additional brand colors, or additional base tokens. Opacity variants are allowed only for states and decorative rules.

Known contrast results:

- Whiteout on Royal Blue: 12.52:1.
- Royal Blue on Whiteout: 12.52:1.
- Nitro Orange on Royal Blue: 4.55:1.
- Royal Blue on Nitro Orange: 4.55:1.
- Whiteout on Nitro Orange: 2.75:1, prohibited for text.
- Nitro Orange on Whiteout: 2.75:1, prohibited for text and essential UI.

Never use orange focus indicators on Whiteout. Never set Whiteout text on Nitro Orange.

### Typography

The owner prefers the original V1.1 Arial/Helvetica-style language: heavy, broad, tight negative tracking, monumental scale. The prototypes declare Arial/Helvetica at weight 1000 for the wordmark and 900/800 for display headings. That weight is not a real Arial weight; in the tested Chromium/Windows environment the rendered metrics strongly match Arial Black, a metric-derived identification not confirmed through direct platform-font inspection.

Approved production system (UNF-004A specimen validation, owner-approved; implemented in UNF-004B):

- Archivo Black 400 (intrinsic black face) for the wordmark and monumental display.
- Archivo 900 for monumental editorial headings; Archivo 800 for secondary editorial headings.
- Archivo 900 Italic for selective kinetic typography. True italic asset; never synthetic oblique.
- Arial/Helvetica for body copy. Space Grotesk is a development candidate only and is not shipped.
- IBM Plex Mono 400 for navigation, indices, and technical labels. Weight 500 is not shipped unless an actual approved component requires it.

Rules:

- Use Archivo Black at its declared weight. Never apply synthetic bold.
- Do not use Barlow Condensed or any narrow display face.
- Display roles carry a 0.1em word-spacing correction that compensates Archivo's narrower space glyph (0.18em) against the reference's Arial rendering (0.278em); the approved size, weight, tracking, and line-height baselines are untouched.
- The approved lockup-width direction governs the wordmark: judge the lockup by its glyph-run proportion (about 95.68% of the container, measured in the tested environment and matched by Archivo Black at the approved baseline), not by cap-height calibration. Archivo Black renders caps approximately 4.35% shorter than the measured reference face at the same size; that difference is documented and accepted.
- Do not download font binaries from untrusted sources. Production WOFF2 files live in `public/fonts/` with SIL OFL 1.1 texts beside them.
- Keep OFL license records with shipped fonts.
- Typography changes must not alter approved layout, artwork, palette, content, or motion direction.

The specimen validation was completed in UNF-004A; `docs/DESIGN.md` section 6 records the approved result and the UNF-004B specimen (`/foundation-dev.html`) demonstrates the implemented system.

### Layout and interaction

- Sharp edges, no decorative radius, no glass, no shadow decoration.
- No generic card grid.
- No scroll hijacking.
- No artificial loading screen or delayed access to content.
- No hover-only interaction.
- No custom cursor, sound, or theme switching without approval.

## 6. Technology Boundaries

Approved stack: React, Vite, TypeScript, custom CSS, DOM and SVG. GSAP 3.15.1 and Lenis 1.3.29 are installed. ScrollTrigger is registered centrally in `src/motion/gsap.ts`. SplitText and Flip are approved future plugins but remain unregistered until their first real consumer. MorphSVG requires a specific justification and owner approval and must stay unregistered.

Forbidden without explicit approval:

- Three.js, React Three Fiber, WebGL, Blender workflows.
- Tailwind CSS, UI component libraries, CSS frameworks.
- Additional animation frameworks.
- Backend services, databases, authentication.
- Analytics, tracking, external form providers.
- Additional runtime dependencies.
- Multiple package managers or competing lockfiles.

Use npm. Preserve `package-lock.json`. Do not add another dependency, animation framework, or duplicate lockfile without owner approval.

TypeScript is 5.9.3 because `typescript-eslint` 8.74.0 supports TypeScript below 6.1. Do not upgrade to TypeScript 7 without verifying lint compatibility.

## 7. Single-Writer Workflow

- Operate as the only writer to this workspace.
- Do not delegate repository modifications to another agent.
- Do not launch parallel agents that write to the same workspace.
- Parallel read-only exploration is allowed.
- One checkpoint at a time. Do not mix work from a future checkpoint into the current one.

## 8. Read-Only Discovery First

Before writing or installing anything:

1. Verify the working directory and workspace contents, including hidden files.
2. Check Git status, branch, history, remotes, and untracked files.
3. Inspect existing manifests, lockfiles, documentation, and agent instructions.
4. Verify OS, shell, Node.js, package managers, and Git.
5. Check for existing assets, prototypes, and design references.
6. Confirm the workspace is safe to modify.

If the workspace contains unexpected work, conflicting instructions, unrelated code, or an ambiguous repository state, stop and report before modifying anything.

Do not assume the workspace path exists or is empty. Do not assume package versions. Verify against the registry and the installed environment.

## 9. Change Safety Rules

- Read a file before editing it.
- Preserve existing user work and configuration.
- Make the smallest change that satisfies the checkpoint.
- Do not delete or overwrite files you cannot identify as scaffold-generated.
- Do not modify unrelated repositories, global configuration, global packages, or user files.
- Do not run destructive commands such as `git reset --hard`, `git clean -fd`, force push, history rewrite, or recursive deletion outside the workspace.
- Do not weaken TypeScript, linting, security, or validation configuration to make a check pass.
- Do not run automatic dependency fixes that introduce unreviewed breaking changes.
- Do not introduce speculative abstractions, empty directory trees, or premature component systems.

## 10. Git Approval Requirements

Do not perform any of the following without explicit owner approval:

- Commit.
- Push.
- Merge.
- Rebase.
- Tag.
- Release.
- Deploy.
- Create or delete a branch.
- Rewrite history.

Leave changes unstaged unless the owner asks otherwise. Review `git status` and the diff before reporting. Never commit secrets, `node_modules`, `dist`, or generated caches.

## 11. Validation Requirements

Run the checks appropriate to the checkpoint. For scaffold work from UNF-002 onward:

```text
npm run typecheck
npm run lint
npm run build
npm run dev
```

Also verify:

- The development server starts and serves the checkpoint screen.
- The browser console has no application errors, when browser tooling is available.
- Contrast pairings still meet the documented results.
- Documentation is internally consistent with installed versions.
- No unintended dependencies were added.
- Git changes stay within the authorized scope.
- No unrelated files were overwritten.
- No secrets or dependency directories are tracked.

For documentation-only checkpoints, also verify reference checksums, internal links, and that no file in `src/`, configuration, or dependencies changed. Run typecheck, lint, and build to confirm the scaffold still passes.

If browser tooling is unavailable, report browser validation as not performed. If a command fails, diagnose the real failure. Do not claim success.

## 12. Reporting Format

End each checkpoint with:

1. Checkpoint status: PASS, PARTIAL, or BLOCKED, plus a summary.
2. Environment discovery: workspace, OS, Node.js, package manager, Git, branch, skills, references.
3. Implementation summary: files created, files modified, scaffold decisions, installed versions, deferred dependencies.
4. Documentation summary: what each required document covers.
5. Validation evidence: command, result, errors or warnings, PASS or FAIL or NOT RUN.
6. Design fidelity: preserved decisions, provisional decisions, typography status, missing references, open questions.
7. Risks and deviations: environment limits, tradeoffs, unavailable skills, deviations from the proposed structure.
8. Git summary: branch, working tree, change summary, confirmation that no commit, push, merge, tag, or deployment occurred.
9. Next checkpoint recommendation and prerequisites.

Do not begin the next checkpoint in the report.

## 13. Forbidden Actions

- Implementing the production homepage, hero, gallery, marquee, manifesto, artwork, accordion, experience, or inquiry flow before the authorized checkpoint.
- Creating placeholder case study pages or a full production route tree during UNF-002 or UNF-002R.
- Using Google Stitch or recreating the design through it.
- Fabricating clients, awards, testimonials, metrics, URLs, features, test coverage, or performance results.
- Adding unauthorized colors, fonts, packages, analytics, or backend services.
- Committing, pushing, merging, tagging, releasing, or deploying without approval.
- Hiding an unresolved dependency or provisional decision, including production mobile-menu integration, the unconfirmed contact address, and responsive IN MOTION travel validation.
- Presenting a proposal as an owner-approved decision.

## 14. Guidance for Future Motion Work

UNF-003 is implemented. These rules remain mandatory for all motion work:

- Install animation dependencies with npm, preserving the existing lockfile.
- Use GSAP for imperative timelines. Do not drive animation through React state on every frame.
- One Lenis instance at the app shell. Native scrolling must remain functional if it is disabled or fails.
- Scope every timeline and ScrollTrigger with a root ref or `gsap.context()`. Use `useMotionContext` rather than inventing a second scoping pattern. Never select globally.
- One component owns its own triggers. Do not kill other sections' triggers.
- Clean up timelines, triggers, SplitText wrappers, Flip state, listeners, tickers, and timers on unmount.
- Treat StrictMode double-mounting as a test case. Initialization must be idempotent.
- Kill outgoing route triggers before initializing the incoming route.
- Use the shared `useMotionPreference` store instead of adding a second media-query listener.
- Animate transform, opacity, and clip-path. Avoid layout properties. Use FLIP for layout changes.
- No scroll hijacking, no artificial loading delay, no repeated entrance animations.
- Reduced-motion users get the same content, navigation, and actions without the full animated experience.
- The development harness (`/motion-dev.html`, `dev/motion/`) is diagnostic tooling. Do not import it from `src/` and do not turn it into a general test framework.
- The homepage marquee is a seamless constant-speed loop (50 px/s in UNF-008R) over one measured repeat. The whole strip is a keyboard-operable pause/resume control; the loop stops while paused, offscreen, or while the document is hidden, and reduced motion shows the static readable statement. No other autonomous ambient loop is approved.
- The marquee and Selected Work cards use empty overlay controls: the visible strip/cover text stays outside the control so the accessible name names the action or project, not decorative lettering. Keep their card/strip states on `:has(.marquee__button…)` / `:has(.project__link…)` rather than moving the overlay.
- The horizontal gallery needs keyboard controls and a vertical fallback.
- IN MOTION is one continuous full-bleed homepage canvas. No Focus Mode, playback surface, or mandatory entry exists.
- IN MOTION uses 24 persistent rectangles: nested formation, expansion, fragmentation, and a responsive 6×4 reconstruction. All palette plates share geometry. Preserve sharp diagonal color wipes, monumental kinetic typography, desktop cropping with responsive protection, reversible scroll motion, and subtle pointer interaction.
- IN MOTION scroll travel is 225svh desktop, 200svh at widths up to 700px, and 180svh at widths up to 480px, subject to production usability verification. Motion preference changes require live switching regression coverage.
- No inquiry form, submission, validation, collection, or simulated success state may be introduced. The closing contact block is a non-interactive placeholder (`role="note"`, GET IN TOUCH over CONTACT ADDRESS TO BE CONFIRMED), not a link, button, or handler. Header LET'S TALK navigates to the closing section. Contact address remains unconfirmed; never invent one.
- The sticky-header offset is measured from the header element and published as `--header-offset`. The header must not consume that variable, and `--nav-height` (58px) stays the approved hero and closing baseline. Section anchors subtract the measured height and resolve only after fonts and one ScrollTrigger refresh have settled.
- The hero field is 19 sharp-corner rectangles with four Nitro Orange accents. Keep the geometry from `docs/HERO-SPEC.md`; do not round the corners or add idle rotation.
- The hero scroll transformation is reversible and unpinned. Do not add a mid-hero horizontal mask, bounce, elastic easing, particles, or 3D effects.
- The hero entrance start is guarded. A failure after the font wait restores the static composition, clears direct styles, and releases the paused timeline; do not remove that recovery path.
- The static hero must render without animation and without JavaScript-injected artwork.
- Measure performance on a mid-range device. Do not claim frame rates without evidence.

## 15. File Map

- `README.md`: project overview, status, commands, roadmap.
- `docs/DESIGN.md`: visual system, color, typography, sections, art direction, accessibility.
- `docs/MOTION.md`: motion philosophy, sequence specifications, lifecycle, performance.
- `docs/ARCHITECTURE.md`: environment, stack, dependencies, routes, content models, testing, risks.
- `docs/PROTOTYPE-REFERENCE.md`: reference hierarchy, checksums, source-derived section and interaction specifications, V1.1 versus V1.1+ comparison, prototype-to-production mapping, risks.
- `docs/MOTION-VERIFICATION.md`: UNF-003V verification record, measured resource counts, production isolation evidence, bundle sizes, NOT RUN checks.
- `docs/VISUAL-VERIFICATION.md`: UNF-004V verification record for the production visual foundation: font declarations and network payload, word-spacing and lockup measurements, responsive and accessibility results, production isolation, remaining limitations.
- `docs/HERO-VERIFICATION.md`: UNF-005V verification record for the signature hero: source-review findings, opening and scroll measurements, lifecycle and failure tests, font loading, responsive comparison, build sizes, remaining limitations.
- `docs/PROTOTYPE-V41-VERIFICATION.md` records the approved V4.1-R2 prototype lock and verification.
- `docs/IN-MOTION-VERIFICATION.md` records the UNF-006V static checks, UNF-006V-R1 browser smoke test, and remaining QA gaps.
- `docs/FUNCTIONAL-VERIFICATION.md` records the UNF-007V browser verification: viewports, functional integration results, confirmed defects and fixes, static validation, and remaining release-level QA limitations.
- `docs/RELEASE-VERIFICATION.md` records the UNF-009 release readiness review: metadata and crawl files, deep links and SPA fallback behavior, accessibility fixes, production-build browser measurements, and remaining deployment requirements.
- `public/robots.txt`, `public/favicon.svg`: static crawl policy and browser icon, copied unchanged into the production build.
- `src/router/useRouteTransition.ts` also keeps `og:title`, `og:description`, and their Twitter counterparts in step with each route.
- `docs/HERO-SPEC.md`: approved V1.1+ hero composition, artwork geometry, opening and scroll choreography, reduced motion, production strategy, UNF-005 acceptance criteria.
- `src/motion/gsap.ts`: the only GSAP plugin registration point.
- `src/motion/motionPreferences.ts`, `src/motion/useMotionPreference.ts`: shared `prefers-reduced-motion` store and React binding.
- `src/motion/scrollRuntime.ts`, `src/motion/useScrollRuntime.ts`: the single Lenis runtime, ticker integration, and refresh scheduling.
- `src/motion/scrollToTarget.ts`: scrolling abstraction with native fallback.
- `src/motion/useMotionContext.ts`: scoped, revertible component animation context.
- `src/motion/revealOnEntry.ts`: shared once-only editorial reveal for sections that are below the fold on entry; skipped on route restoration and for content already in view.
- `dev/motion/`, `motion-dev.html`: development-only harness. Never imported by `src/` and never part of the production build.
- `dev/typography/`, `typography-dev.html`: development-only UNF-004A typography specimen. Never imported by `src/`.
- `dev/foundation/`, `foundation-dev.html`: development-only UNF-004B visual foundation specimen. Imports the real production stylesheets; never part of the production build.
- `public/fonts/`: approved production WOFF2 assets and SIL OFL 1.1 license texts, served same-origin. Unselected font candidates stay out of this directory.
- `references/UNFORM-prototype-v1.1.html`: approved reference for the non-hero homepage sections. Do not edit.
- `references/UNFORM-v1.1-plus-hero.html`: approved reference for the revised hero. Do not edit.
- `src/styles/tokens.css`: the only source of base color values, and the record of the approved type scale and layout tokens.
- `src/styles/fonts.css`: the only production `@font-face` declarations (Archivo Black, Archivo normal and italic, IBM Plex Mono 400).
- `src/styles/global.css`: reset, base typography, focus, selection, sticky-header offset, reduced-motion reset.
- `src/styles/layout.css`: page container, section container, surface contexts, clipping boundary.
- `src/styles/primitives.css`: micro label, wordmark, editorial display roles, body copy, links, buttons, CTA circle, rules, accent underline.
- `src/components/navigation/SiteHeader.tsx`, `site-header.css`: the navigation shell. WORK and the wordmark are route links (UNF-007A). STUDIO, IN MOTION, and LET'S TALK are section anchors resolved through the router from any route (UNF-007B). Below 700px a MENU disclosure exposes the same destinations with `aria-expanded`/`aria-controls`, Escape close, focus return, and close-on-activate.
- `src/components/navigation/headerOffset.ts`: the measured sticky-header height, published as `--header-offset` for both `scroll-padding-top` and anchor offsets. `--nav-height` remains the approved baseline and is never overwritten.
- `src/router/anchor.ts`, `src/router/useAnchorScroll.ts`: the queued cross-route section-anchor request and its homepage resolver. One request at a time; Back, Forward, and newer navigation cancel it.
- `src/components/capabilities/`: the THINK. / MAKE. MOVE. accordion (one panel at a time, item 01 open, R2 wording and copy).
- `src/components/closing/`: the closing contact stage, the non-interactive contact placeholder, and the footer with BACK TO TOP.
- `src/components/hero/Hero.tsx`, `hero.css`: the hero composition, the owner-approved wordmark clearance, and the container-query breakpoints.
- `src/components/hero/OpticalField.tsx`: the 19-frame rectilinear optical field as declarative SVG, with the scroll and opening transform groups.
- `src/components/hero/heroMotion.ts`: approved timing constants and the pure transform/easing math shared by the opening and the scroll mapping.
- `src/components/hero/useHeroMotion.ts`: the hero's scoped choreography (opening timeline, ScrollTrigger, replay policy, reduced-motion and teardown handling).
- `src/components/marquee/` contains the constant-speed statement marquee, its integrated pause/resume control, and its static reduced-motion fallback.
- `src/components/manifesto/` contains the studio statement and its one-time reveal.
- `src/components/in-motion/` contains the full-bleed kinetic stage, static chapters, frame geometry, and reduced-motion switching.
- `src/App.tsx` owns the skip link, header, single scroll runtime, and homepage section order.

If a future change conflicts with this file, stop and ask the owner.
