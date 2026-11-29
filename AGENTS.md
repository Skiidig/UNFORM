# AGENTS.md

Persistent instructions for any coding agent working on UNFORM. Read this file before making changes.

## 1. Project Identity

UNFORM is a fictional independent digital and creative studio.

- Tagline: **Form is temporary.**
- Signature experience: **IN MOTION**.
- Creative direction: Kinetic Brutalism × Swiss Editorial × Digital Avant-Garde.
- Primary objective: a premium, immersive, motion-first studio website with meaningful functionality.
- All portfolio projects are self-initiated concept works. Never fabricate clients, awards, testimonials, business statistics, or commercial achievements.

The production site is not implemented. The current repository is a minimal scaffold plus specification documents.

## 2. Current Checkpoint

- Completed: UNF-001, Creative Direction (conceptual).
- Current: UNF-002, Project Initialization & Design Specification.
- Next: UNF-003, Motion Foundation. Do not start it without explicit owner approval.

Checkpoint sequence:

1. UNF-001, Creative Direction.
2. UNF-002, Project Initialization & Design Specification.
3. UNF-003, Motion Foundation.
4. UNF-004, Visual Foundation.
5. UNF-005, Signature Hero.
6. UNF-006, IN MOTION Experience.
7. UNF-007, Functional Experience.
8. UNF-008, Art Direction Polish.
9. UNF-009, QA & Release.

## 3. Authority and Precedence

Project-specific owner decisions take precedence over every generic skill recommendation, design pattern, framework default, or agent preference.

1. Explicit owner instruction.
2. `AGENTS.md` and the checkpoint brief.
3. `docs/DESIGN.md`, `docs/MOTION.md`, `docs/ARCHITECTURE.md`.
4. Existing code and configuration.
5. Generic skill advice.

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

The UNF V1.1 prototype is the primary visual reference. It was not present during UNF-002. Do not claim visual fidelity until the reference is supplied and compared. Google Stitch was rejected; do not use it.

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

The owner prefers the original V1.1 Arial/Helvetica-style language: heavy, broad, tight negative tracking, monumental scale.

Candidate system, not visually approved:

- Archivo Black 400 for the wordmark and monumental display.
- Archivo 800 to 900 for editorial headings.
- Archivo 900 Italic for selective kinetic typography.
- Space Grotesk 400 to 500 for body copy.
- IBM Plex Mono 400 to 500 for navigation, indices, and technical labels.

Rules:

- Use Archivo Black at its declared weight. Never apply synthetic bold.
- Do not use Barlow Condensed or any narrow display face.
- Do not treat the candidate system as approved.
- Do not lock display sizes, tracking, or grid measurements that have not been validated against V1.1.
- Do not download font binaries from untrusted sources.
- Keep OFL license records with shipped fonts.
- Typography changes must not alter approved layout, artwork, palette, content, or motion direction.

Run the validation procedure in `docs/DESIGN.md` section 6.4 before claiming typography is resolved.

### Layout and interaction

- Sharp edges, no decorative radius, no glass, no shadow decoration.
- No generic card grid.
- No scroll hijacking.
- No artificial loading screen or delayed access to content.
- No hover-only interaction.
- No custom cursor, sound, or theme switching without approval.

## 6. Technology Boundaries

Approved stack: React, Vite, TypeScript, custom CSS, DOM and SVG. GSAP, ScrollTrigger, SplitText, Flip, and Lenis are approved for UNF-003, not for UNF-002. MorphSVG requires a specific justification and owner approval.

Forbidden without explicit approval:

- Three.js, React Three Fiber, WebGL, Blender workflows.
- Tailwind CSS, UI component libraries, CSS frameworks.
- Additional animation frameworks.
- Backend services, databases, authentication.
- Analytics, tracking, external form providers.
- Additional runtime dependencies.
- Multiple package managers or competing lockfiles.

Use npm. Preserve `package-lock.json`. Do not install GSAP or Lenis until UNF-003 is authorized.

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

Run the checks appropriate to the checkpoint. For UNF-002 and later scaffold work:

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
- Creating placeholder case study pages or a full production route tree during UNF-002.
- Using Google Stitch or recreating the design through it.
- Fabricating clients, awards, testimonials, metrics, URLs, features, test coverage, or performance results.
- Adding unauthorized colors, fonts, packages, analytics, or backend services.
- Committing, pushing, merging, tagging, releasing, or deploying without approval.
- Hiding an unresolved dependency, especially the missing V1.1 reference.
- Presenting a proposal as an owner-approved decision.

## 14. Guidance for Future Motion Work

When UNF-003 is authorized:

- Install GSAP and Lenis with npm, preserving the existing lockfile.
- Use GSAP for imperative timelines. Do not drive animation through React state on every frame.
- One Lenis instance at the app shell. Native scrolling must remain functional if it is disabled or fails.
- Scope every timeline and ScrollTrigger with a root ref or `gsap.context()`. Never select globally.
- One component owns its own triggers. Do not kill other sections' triggers.
- Clean up timelines, triggers, SplitText wrappers, Flip state, listeners, tickers, and timers on unmount.
- Treat StrictMode double-mounting as a test case. Initialization must be idempotent.
- Kill outgoing route triggers before initializing the incoming route.
- Use `gsap.matchMedia()` for reduced motion and responsive variants.
- Animate transform, opacity, and clip-path. Avoid layout properties. Use FLIP for layout changes.
- No scroll hijacking, no artificial loading delay, no repeated entrance animations.
- Reduced-motion users get the same content, navigation, and actions without the full animated experience.
- The marquee needs a pause control.
- The horizontal gallery needs keyboard controls and a vertical fallback.
- The IN MOTION experience needs an exit, a skip, and static chapters.
- Measure performance on a mid-range device. Do not claim frame rates without evidence.

## 15. File Map

- `README.md`: project overview, status, commands, roadmap.
- `docs/DESIGN.md`: visual system, color, typography, sections, art direction, accessibility.
- `docs/MOTION.md`: motion philosophy, sequence specifications, lifecycle, performance.
- `docs/ARCHITECTURE.md`: environment, stack, dependencies, routes, content models, testing, risks.
- `src/styles/tokens.css`: the only source of base color values.
- `src/App.tsx`: development checkpoint screen, not the production homepage.

If a future change conflicts with this file, stop and ask the owner.
