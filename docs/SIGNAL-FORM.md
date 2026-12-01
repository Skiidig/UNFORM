# Signal / Form

The `experiment/signal-form` worktree implements the owner-approved R1 as a single-page digital art platform. Its base is `d1b0019`. The V1 material in this repository documents that baseline.

## Milestone status

- **SF-001 through SF-003 complete.** The single-page Signal / Form experience is implemented.
- **SF-004A through SF-004A-R2 approved.** Desktop lockups and artwork bleed were refined, redundant copy was removed, and the chapter and Interlude labels were placed at the bottom left.
- **SF-004C local checkpoint.** The owner approved the current visual design for a local commit based on d1b0019.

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
- The sticky IN MOTION stage follows native scroll through Formation, Interference, Flux, and Reformation. ScrollTrigger scrubs one progress value in both directions. The wordforms remain fixed while the canvas interpolates between the R1 shapes.
- Canvas drawing reuses common terms, limits backing resolution to 1.6×, and runs on the shared GSAP ticker. The artwork and the 52 px/s marquee suspend offscreen and while the document is hidden. Pointer response is damped and ignores touch movement.
- The site setting persists across visits and honors the system preference. Reduced motion uses the static artwork, a readable marquee statement, and a single-stage view with all four chapter descriptions.

## Production adaptations

- Index, Experiments, and About anchor into the page. The mobile overlay uses a native modal dialog with keyboard focus wrapping, Escape, focus return, and close-on-navigation.
- The motion setting lives in the epilogue footer and mobile overlay. The marquee retains its keyboard-operable strip control.
- Responsive sizing keeps the full wordmark and opening link inside the viewport. Dark backing under small labels maintains contrast where artwork crosses them. Arial Black matches the R1 rendering on Windows. The existing self-hosted Archivo Black is the upright display fallback.
