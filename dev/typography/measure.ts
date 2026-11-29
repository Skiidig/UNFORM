/*
 * Measurement helpers for the UNF-004A typography specimen.
 *
 * Everything here reads the live document: canvas metrics for faces the
 * browser has actually loaded, DOM metrics for rendered lockups, and DOM
 * metrics read out of the approved reference document inside a same-origin
 * iframe. Nothing is hard-coded from a previous session.
 */

import {
  REFERENCE_DISPLAY,
  WORDMARK,
  type Typeface,
} from './specimenData'

export type TextMetricsSummary = {
  readonly advance: number
  readonly capHeight: number
  readonly xHeight: number
}

export type Calibration = {
  /* font-size expressed as a multiple of the reference 21cqw strategy */
  readonly scale: number
  readonly trackingEm: number
  readonly lineHeight: number
}

export type ReferenceHero = {
  readonly viewportWidth: number
  readonly siteWidth: number
  readonly fontSizePx: number
  readonly computedFamily: string
  readonly computedWeight: string
  readonly computedLetterSpacing: string
  readonly computedLineHeight: string
  readonly h1BoxWidth: number
  readonly glyphWidth: number
  readonly glyphRatio: number
  readonly capHeightPx: number
  readonly lineBoxPx: number
  readonly taglineFamily: string
  readonly taglineWeight: string
  readonly bodyFamily: string
  readonly monoFamily: string
}

export type ResolvedWeightEvidence = {
  readonly family: string
  readonly widths: readonly { readonly weight: number; readonly width: number }[]
  readonly matchesBold: boolean
}

let canvasContext: CanvasRenderingContext2D | null = null

function context(): CanvasRenderingContext2D {
  if (canvasContext) return canvasContext
  const canvas = document.createElement('canvas')
  const next = canvas.getContext('2d')
  if (!next) throw new Error('Canvas 2D context unavailable in this browser')
  canvasContext = next
  return next
}

function fontString(typeface: Typeface, sizePx: number): string {
  return `${typeface.style} ${typeface.weight} ${sizePx}px ${typeface.family}`
}

/** Advance width of `text` in px, with no letter spacing applied. */
export function advanceWidth(typeface: Typeface, sizePx: number, text: string): number {
  const ctx = context()
  ctx.font = fontString(typeface, sizePx)
  return ctx.measureText(text).width
}

/** Cap height of `H` in px for the given face at the given size. */
export function capHeight(typeface: Typeface, sizePx: number): number {
  const ctx = context()
  ctx.font = fontString(typeface, sizePx)
  return ctx.measureText('H').actualBoundingBoxAscent
}

/** x-height of `x` in px for the given face at the given size. */
export function xHeight(typeface: Typeface, sizePx: number): number {
  const ctx = context()
  ctx.font = fontString(typeface, sizePx)
  return ctx.measureText('x').actualBoundingBoxAscent
}

export function textMetrics(typeface: Typeface, sizePx: number, text: string): TextMetricsSummary {
  const ctx = context()
  ctx.font = fontString(typeface, sizePx)
  const measured = ctx.measureText(text)
  return {
    advance: measured.width,
    capHeight: ctx.measureText('H').actualBoundingBoxAscent,
    xHeight: ctx.measureText('x').actualBoundingBoxAscent,
  }
}

/*
 * Availability probe. When a family is present, `<family>, monospace` and
 * `<family>, serif` both resolve to it and produce identical metrics. When it
 * is absent the two fallbacks differ, so the metrics differ.
 */
export function familyAvailable(family: string, weight = 400): boolean {
  const probe = (fallback: string): number =>
    advanceWidth({ family: `${family}, ${fallback}`, weight, style: 'normal' }, 100, WORDMARK)
  return probe('monospace') === probe('serif')
}

/*
 * The prototype declares the bare `monospace` keyword. On Windows Chromium
 * that resolves to a specific installed face; identify it by metric equality
 * against the usual system monospace families.
 */
export function genericMonoMatch(): string {
  const probe = (family: string): number =>
    advanceWidth({ family, weight: 400, style: 'normal' }, 100, '0123456789ABCDEF')
  const generic = probe('monospace')
  const candidates = ['Consolas', 'Courier New', 'Lucida Console', 'DejaVu Sans Mono', 'Menlo']
  for (const candidate of candidates) {
    if (probe(candidate) === generic) return candidate
  }
  return 'no metric match found'
}

/*
 * Weight-resolution evidence for the reference face: if the width at weight
 * 1000 equals the width at weight 700, the browser stopped at Bold and added
 * no further synthesis.
 */
export function weightEvidence(family: string): ResolvedWeightEvidence {
  const weights = [400, 700, 800, 900, 1000]
  const widths = weights.map((weight) => ({
    weight,
    width: advanceWidth({ family, weight, style: 'normal' }, 100, WORDMARK),
  }))
  const bold = widths.find((entry) => entry.weight === 700)
  const top = widths.find((entry) => entry.weight === 1000)
  return {
    family,
    widths,
    matchesBold: Boolean(bold && top && Math.abs(bold.width - top.width) < 0.01),
  }
}

export type LockupMeasurement = {
  readonly widthPx: number
  readonly fontSizePx: number
  readonly trackingEm: number
  readonly lineHeight: number
  readonly ratio: number
  readonly capHeightPx: number
}

/** Measure a rendered lockup element against its container's content box. */
export function measureLockup(
  lockup: HTMLElement | null,
  container: HTMLElement | null,
  typeface: Typeface,
): LockupMeasurement | null {
  if (!lockup || !container) return null
  const box = lockup.getBoundingClientRect()
  /*
   * cqw resolves against the container's content box, so the ratio must use
   * the same basis as the approved reference (whose .site has no padding).
   * clientWidth includes padding, so it is removed explicitly.
   */
  const containerStyle = window.getComputedStyle(container)
  const parentWidth =
    container.clientWidth -
    Number.parseFloat(containerStyle.paddingLeft) -
    Number.parseFloat(containerStyle.paddingRight)
  if (parentWidth <= 0) return null
  const style = window.getComputedStyle(lockup)
  const fontSizePx = Number.parseFloat(style.fontSize)
  const trackingEm = Number.parseFloat(style.letterSpacing) / (fontSizePx || 1)
  const lineHeightPx = Number.parseFloat(style.lineHeight)
  return {
    widthPx: box.width,
    fontSizePx,
    trackingEm: Number.isFinite(trackingEm) ? trackingEm : 0,
    lineHeight: fontSizePx > 0 && Number.isFinite(lineHeightPx) ? lineHeightPx / fontSizePx : 0,
    ratio: box.width / parentWidth,
    capHeightPx: capHeight(typeface, fontSizePx || 100),
  }
}

/*
 * Solve the wordmark parameters against ratios measured from the approved
 * reference. Only font size, tracking and line height are solved; no scaling
 * transform is used anywhere.
 */
export function calibrateWordmark(
  typeface: Typeface,
  target: {
    readonly widthRatio: number
    readonly capRatioOfSite: number
    readonly trackingEm: number
    readonly lineHeight: number
    readonly glyphCount: number
  },
  strategy: 'identical' | 'width' | 'cap',
): Calibration {
  const probeSize = 1000
  const advanceEm = advanceWidth(typeface, probeSize, WORDMARK) / probeSize
  const capRatio = capHeight(typeface, probeSize) / probeSize
  const identical: Calibration = {
    scale: 1,
    trackingEm: target.trackingEm,
    lineHeight: target.lineHeight,
  }

  if (strategy === 'identical' || capRatio === 0) return identical

  if (strategy === 'width') {
    const denominator = advanceEm + target.glyphCount * target.trackingEm
    if (denominator === 0) return identical
    const fontSizeRatio = target.widthRatio / denominator
    return {
      scale: fontSizeRatio / REFERENCE_DISPLAY.sizeBaseRatio,
      trackingEm: target.trackingEm,
      lineHeight: target.lineHeight,
    }
  }

  const fontSizeRatio = target.capRatioOfSite / capRatio
  if (fontSizeRatio === 0) return identical
  const trackingEm = (target.widthRatio / fontSizeRatio - advanceEm) / target.glyphCount
  return {
    scale: fontSizeRatio / REFERENCE_DISPLAY.sizeBaseRatio,
    trackingEm,
    lineHeight: target.lineHeight,
  }
}

export type FontFaceRow = {
  readonly family: string
  readonly weight: string
  readonly style: string
  readonly status: string
  readonly source: string
}

export function fontFaceRows(): FontFaceRow[] {
  const rows: FontFaceRow[] = []
  document.fonts.forEach((face) => {
    const withUrl = face as FontFace & { readonly url?: string }
    rows.push({
      family: face.family,
      weight: String(face.weight),
      style: face.style,
      status: face.status,
      source: withUrl.url || 'declared in dev/typography/fonts.css',
    })
  })
  return rows
}

/** Content length of a same-origin font file, in bytes. */
export async function assetBytes(path: string): Promise<number | null> {
  try {
    const response = await fetch(path, { method: 'HEAD' })
    if (!response.ok) return null
    const length = response.headers.get('content-length')
    return length === null ? null : Number.parseInt(length, 10)
  } catch {
    return null
  }
}

/* ------------------------------------------------------------------ reference */

function numberOrZero(value: string): number {
  const parsed = Number.parseFloat(value)
  return Number.isFinite(parsed) ? parsed : 0
}

/**
 * Read the approved V1.1+ hero out of a same-origin iframe. The reference file
 * is never modified; this only observes what it rendered.
 */
export function readReferenceHero(frame: HTMLIFrameElement | null): ReferenceHero | null {
  const doc = frame?.contentDocument
  const win = frame?.contentWindow
  if (!doc || !win) return null

  const site = doc.querySelector('.site')
  const h1 = doc.querySelector('.hero h1')
  const glyphs = doc.querySelectorAll('.hero h1 .glyph')
  if (!site || !h1 || glyphs.length === 0) return null

  const style = win.getComputedStyle(h1)
  const fontSizePx = numberOrZero(style.fontSize)

  let glyphWidth = 0
  glyphs.forEach((glyph) => {
    glyphWidth += glyph.getBoundingClientRect().width
  })

  const siteWidth = site.getBoundingClientRect().width
  const range = doc.createRange()
  range.selectNodeContents(h1)
  const rangeWidth = range.getBoundingClientRect().width

  const tagline = doc.querySelector('.hero-copy h2')
  const body = doc.querySelector('.hero-copy p')
  const micro = doc.querySelector('.hero .micro')

  return {
    viewportWidth: win.innerWidth,
    siteWidth,
    fontSizePx,
    computedFamily: style.fontFamily,
    computedWeight: style.fontWeight,
    computedLetterSpacing: style.letterSpacing,
    computedLineHeight: style.lineHeight,
    h1BoxWidth: h1.getBoundingClientRect().width,
    glyphWidth: Math.max(glyphWidth, rangeWidth),
    glyphRatio: siteWidth > 0 ? Math.max(glyphWidth, rangeWidth) / siteWidth : 0,
    capHeightPx: capHeight(
      { family: style.fontFamily, weight: numberOrZero(style.fontWeight), style: 'normal' },
      fontSizePx || 100,
    ),
    lineBoxPx: numberOrZero(style.lineHeight),
    taglineFamily: tagline ? win.getComputedStyle(tagline).fontFamily : '',
    taglineWeight: tagline ? win.getComputedStyle(tagline).fontWeight : '',
    bodyFamily: body ? win.getComputedStyle(body).fontFamily : '',
    monoFamily: micro ? win.getComputedStyle(micro).fontFamily : '',
  }
}
