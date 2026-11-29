# UNFORM production font assets

Self-hosted WOFF2 files served same-origin from this directory. No runtime font
CDN dependency, no npm font packages.

## Files

| File | Role | Family |
| --- | --- | --- |
| `archivo-black-latin.woff2` | Archivo Black 400, latin subset | Archivo Black |
| `archivo-black-latin-ext.woff2` | Archivo Black 400, latin-ext subset | Archivo Black |
| `archivo-var-latin.woff2` | Archivo variable 100–900, normal, latin subset | Archivo |
| `archivo-var-latin-ext.woff2` | Archivo variable 100–900, normal, latin-ext subset | Archivo |
| `archivo-italic-var-latin.woff2` | Archivo variable 100–900, italic, latin subset | Archivo |
| `archivo-italic-var-latin-ext.woff2` | Archivo variable 100–900, italic, latin-ext subset | Archivo |
| `plex-mono-400-latin.woff2` | IBM Plex Mono 400, latin subset | IBM Plex Mono |
| `plex-mono-400-latin-ext.woff2` | IBM Plex Mono 400, latin-ext subset | IBM Plex Mono |
| `plex-mono-400-symbols.woff2` | IBM Plex Mono 400, ↗ (U+2197) and ∞ (U+221E) subset | IBM Plex Mono |

## Source and licensing

- Source: official Google Fonts WOFF2 distribution files served from
  `fonts.gstatic.com`, fetched on 2026-11-29 during UNF-004A and verified in the
  UNF-004A typography specimen. No mirror or unofficial binary was used.
- License: SIL Open Font License 1.1. The complete license texts ship beside the
  files: `Archivo-OFL.txt` (Archivo, Omnibus-Type), `ArchivoBlack-OFL.txt`
  (Archivo Black, Omnibus-Type), and `IBMPlexMono-OFL.txt` (IBM Plex Mono).
- No proprietary font is redistributed.

## Loading policy

- Declarations live in `src/styles/fonts.css`. Every face is gated by
  `unicode-range`, so a file is fetched only when rendered text needs it.
- Only `archivo-black-latin.woff2` (the primary display face) is preloaded from
  `index.html`.
- The italic faces have no consumer in the current routes and are never
  requested until italic text ships (UNF-005/UNF-006).

Unselected development candidates (Space Grotesk, IBM Plex Mono 500) remain in
`dev/typography/fonts/` and are excluded from production builds.
