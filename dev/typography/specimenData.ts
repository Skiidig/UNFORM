/*
 * Shared constants for the UNF-004A typography specimen.
 *
 * This module contains data only: no components, no side effects. The copy
 * below is transcribed from the approved references (V1.1+ for the hero,
 * V1.1 for the remaining sections) and must not be edited for style.
 */

export const WORDMARK = 'UNFORM.'

export const TAGLINE_LINES = ['FORM IS', 'TEMPORARY.'] as const

export const BODY_COPY =
  'Independent creative practice at the intersection of design and digital expression.'

export const MANIFEST_LINES = ["WE DON'T", 'FOLLOW FORM.', 'WE REDEFINE IT.'] as const

export const CAPABILITY_LINES = ['THINK.', 'MAKE. MOVE.'] as const

export const CLOSING_LINES = ["LET'S", 'UNFORM', 'IT.'] as const

export const NAV_LABELS = [
  'WORK',
  'STUDIO',
  'IN MOTION',
  "LET'S TALK ↗",
] as const

export const META_LINES = [
  ['INDEPENDENT DIGITAL STUDIO', 'DESIGN / CULTURE / TECHNOLOGY'],
  ['AVAILABLE FOR THE UNEXPECTED.', 'VOL. 001 — CONCEPT'],
  ['SCROLL TO EXPERIENCE', '01 / ∞'],
] as const

export const MONO_LABELS = [
  'WORK',
  'STUDIO',
  'IN MOTION',
  "LET'S TALK ↗",
  'INDEPENDENT DIGITAL STUDIO',
  'SCROLL TO EXPERIENCE',
  '01 / ∞',
] as const

export type Typeface = {
  readonly family: string
  readonly weight: number
  readonly style: 'normal' | 'italic'
}

export type DisplayKey = 'reference' | 'archivo-black' | 'archivo-900'

export type DisplayCandidate = {
  readonly key: DisplayKey
  readonly label: string
  readonly short: string
  readonly typeface: Typeface
  readonly note: string
}

/*
 * The reference column keeps the exact declaration of the approved prototype:
 * Arial / Helvetica at font-weight 1000. Arial has no 1000 face, so the
 * browser resolves it to Arial Bold. The measurement panel records what the
 * browser actually resolves rather than what the CSS asks for.
 */
export const DISPLAY_CANDIDATES: readonly DisplayCandidate[] = [
  {
    key: 'reference',
    label: 'Arial / Helvetica — approved reference',
    short: 'Arial (reference)',
    typeface: { family: 'Arial, Helvetica, sans-serif', weight: 1000, style: 'normal' },
    note: 'Declared weight 1000 in both references; measured here as resolving to the Arial Black face.',
  },
  {
    key: 'archivo-black',
    label: 'Archivo Black 400',
    short: 'Archivo Black',
    typeface: { family: '"Archivo Black", Arial, sans-serif', weight: 400, style: 'normal' },
    note: 'Single intrinsic black weight. Never apply synthetic bold.',
  },
  {
    key: 'archivo-900',
    label: 'Archivo 900',
    short: 'Archivo 900',
    typeface: { family: 'Archivo, Arial, sans-serif', weight: 900, style: 'normal' },
    note: 'Variable weight axis instance of the Archivo family.',
  },
] as const

export type EditorialKey = 'reference' | 'archivo-800' | 'archivo-900' | 'archivo-black'

export type EditorialCandidate = {
  readonly key: EditorialKey
  readonly label: string
  readonly typeface: Typeface
}

export const EDITORIAL_CANDIDATES: readonly EditorialCandidate[] = [
  {
    key: 'reference',
    label: 'Arial (reference declaration)',
    typeface: { family: 'Arial, Helvetica, sans-serif', weight: 1000, style: 'normal' },
  },
  {
    key: 'archivo-800',
    label: 'Archivo 800',
    typeface: { family: 'Archivo, Arial, sans-serif', weight: 800, style: 'normal' },
  },
  {
    key: 'archivo-900',
    label: 'Archivo 900',
    typeface: { family: 'Archivo, Arial, sans-serif', weight: 900, style: 'normal' },
  },
  {
    key: 'archivo-black',
    label: 'Archivo Black 400',
    typeface: { family: '"Archivo Black", Arial, sans-serif', weight: 400, style: 'normal' },
  },
] as const

export type BodyKey = 'reference' | 'space-grotesk-400' | 'space-grotesk-500'

export type BodyCandidate = {
  readonly key: BodyKey
  readonly label: string
  readonly typeface: Typeface
  readonly note: string
}

export const BODY_CANDIDATES: readonly BodyCandidate[] = [
  {
    key: 'reference',
    label: 'Arial / Helvetica (reference)',
    typeface: { family: 'Arial, Helvetica, sans-serif', weight: 400, style: 'normal' },
    note: 'Prototype body face at the browser default weight.',
  },
  {
    key: 'space-grotesk-400',
    label: 'Space Grotesk 400',
    typeface: { family: '"Space Grotesk", Arial, sans-serif', weight: 400, style: 'normal' },
    note: 'Provisional body candidate, regular weight.',
  },
  {
    key: 'space-grotesk-500',
    label: 'Space Grotesk 500',
    typeface: { family: '"Space Grotesk", Arial, sans-serif', weight: 500, style: 'normal' },
    note: 'Provisional body strong weight.',
  },
] as const

export type MonoKey = 'reference' | 'plex-400' | 'plex-500'

export type MonoCandidate = {
  readonly key: MonoKey
  readonly label: string
  readonly family: string
  readonly weight: number
  readonly note: string
}

export const MONO_CANDIDATES: readonly MonoCandidate[] = [
  {
    key: 'reference',
    label: 'Generic monospace (reference)',
    family: 'monospace',
    weight: 400,
    note: 'Prototype declares the generic `monospace` keyword only.',
  },
  {
    key: 'plex-400',
    label: 'IBM Plex Mono 400',
    family: '"IBM Plex Mono", monospace',
    weight: 400,
    note: 'Provisional navigation and metadata candidate.',
  },
  {
    key: 'plex-500',
    label: 'IBM Plex Mono 500',
    family: '"IBM Plex Mono", monospace',
    weight: 500,
    note: 'Provisional navigation and metadata candidate, medium weight.',
  },
] as const

export type ParamMode = 'identical' | 'width' | 'cap'

export const PARAM_MODES: readonly {
  readonly key: ParamMode
  readonly label: string
  readonly detail: string
}[] = [
  {
    key: 'identical',
    label: 'Identical parameters',
    detail: 'Reference size strategy, −0.095em tracking, 0.76 line height for every candidate.',
  },
  {
    key: 'width',
    label: 'Calibrated — lockup width',
    detail: 'Font size solved so the wordmark keeps the reference 91.8% lockup width at reference tracking.',
  },
  {
    key: 'cap',
    label: 'Calibrated — cap height',
    detail: 'Font size solved to the reference cap height; tracking solved to the reference lockup width.',
  },
] as const

export type SupportingKey = 'reference' | 'candidate'

export const SUPPORTING_STACKS: readonly {
  readonly key: SupportingKey
  readonly label: string
  readonly detail: string
}[] = [
  {
    key: 'reference',
    label: 'Reference stack',
    detail: 'Arial for display and body, generic monospace for metadata.',
  },
  {
    key: 'candidate',
    label: 'Candidate stack',
    detail: 'Archivo for display and tagline, Space Grotesk for body, IBM Plex Mono for metadata.',
  },
] as const

export const RESPONSIVE_WIDTHS: readonly {
  readonly width: number
  readonly height: number
  readonly label: string
}[] = [
  { width: 1440, height: 900, label: '1440 × 900 — desktop' },
  { width: 1024, height: 768, label: '1024 × 768 — laptop' },
  { width: 768, height: 1024, label: '768 × 1024 — tablet' },
  { width: 390, height: 844, label: '390 × 844 — mobile' },
  { width: 320, height: 640, label: '320 × 640 — minimum supported' },
] as const

export type FontAsset = {
  readonly file: string
  readonly role: string
  readonly family: string
  /*
   * Faces approved for production moved to /public/fonts in UNF-004B and are
   * served from the site root; unselected candidates remain beside the
   * specimen. The dev server serves both locations same-origin.
   */
  readonly dir: '/fonts' | '/dev/typography/fonts'
}

export const FONT_ASSETS: readonly FontAsset[] = [
  { file: 'archivo-var-latin.woff2', role: 'Archivo 100–900, latin', family: 'Archivo', dir: '/fonts' },
  { file: 'archivo-var-latin-ext.woff2', role: 'Archivo 100–900, latin-ext', family: 'Archivo', dir: '/fonts' },
  { file: 'archivo-italic-var-latin.woff2', role: 'Archivo Italic 100–900, latin', family: 'Archivo', dir: '/fonts' },
  { file: 'archivo-italic-var-latin-ext.woff2', role: 'Archivo Italic 100–900, latin-ext', family: 'Archivo', dir: '/fonts' },
  { file: 'archivo-black-latin.woff2', role: 'Archivo Black 400, latin', family: 'Archivo Black', dir: '/fonts' },
  { file: 'archivo-black-latin-ext.woff2', role: 'Archivo Black 400, latin-ext', family: 'Archivo Black', dir: '/fonts' },
  {
    file: 'space-grotesk-var-latin.woff2',
    role: 'Space Grotesk 300–700, latin',
    family: 'Space Grotesk',
    dir: '/dev/typography/fonts',
  },
  {
    file: 'space-grotesk-var-latin-ext.woff2',
    role: 'Space Grotesk 300–700, latin-ext',
    family: 'Space Grotesk',
    dir: '/dev/typography/fonts',
  },
  { file: 'plex-mono-400-latin.woff2', role: 'IBM Plex Mono 400, latin', family: 'IBM Plex Mono', dir: '/fonts' },
  {
    file: 'plex-mono-400-latin-ext.woff2',
    role: 'IBM Plex Mono 400, latin-ext',
    family: 'IBM Plex Mono',
    dir: '/fonts',
  },
  {
    file: 'plex-mono-400-symbols.woff2',
    role: 'IBM Plex Mono 400, ↗ ∞ subset',
    family: 'IBM Plex Mono',
    dir: '/fonts',
  },
  {
    file: 'plex-mono-500-latin.woff2',
    role: 'IBM Plex Mono 500, latin',
    family: 'IBM Plex Mono',
    dir: '/dev/typography/fonts',
  },
  {
    file: 'plex-mono-500-latin-ext.woff2',
    role: 'IBM Plex Mono 500, latin-ext',
    family: 'IBM Plex Mono',
    dir: '/dev/typography/fonts',
  },
  {
    file: 'plex-mono-500-symbols.woff2',
    role: 'IBM Plex Mono 500, ↗ ∞ subset',
    family: 'IBM Plex Mono',
    dir: '/dev/typography/fonts',
  },
] as const

export const FONT_SOURCE_NOTE =
  'Official Google Fonts WOFF2 distributions, fetched from fonts.gstatic.com on 2026-11-29. ' +
  'SIL Open Font License 1.1 texts are stored beside the files.'

/*
 * Reference hero declarations, transcribed from
 * references/UNFORM-v1.1-plus-hero.html. Used only as the starting point for
 * the identical-parameters mode; every rendered value is measured live.
 */
export const REFERENCE_DISPLAY = {
  family: 'Arial, Helvetica, sans-serif',
  weight: 1000,
  sizeExpression: 'clamp(50px, 21cqw, 440px)',
  /* the 21cqw term of the reference clamp, as a ratio of container width */
  sizeBaseRatio: 0.21,
  trackingEm: -0.095,
  lineHeight: 0.76,
  glyphCount: WORDMARK.length,
} as const
