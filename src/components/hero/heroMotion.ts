/*
 * UNF-005B hero choreography — approved timing and pure transform math.
 *
 * Every constant here is derived from the approved V1.1+ source and recorded in
 * docs/HERO-SPEC.md sections 9 and 10. This module holds no DOM, no GSAP, and no
 * React: it produces the exact transform strings and easing functions the
 * timelines write, so the numbers can be read and checked in one place.
 */

/** Opening sequence, in seconds and SVG user units (HERO-SPEC 9.1–9.4). */
export const OPENING = {
  field: {
    /** Master clock: the reference runs the frame reveal over 1300ms. */
    duration: 1.3,
    frameDuration: 0.92,
    frameStagger: 0.014,
    offsetX: 55,
    offsetY: -24,
    extraRotation: 45,
    fromScale: 0.52,
  },
  glyph: {
    delay: 0.13,
    stagger: 0.062,
    duration: 0.7,
    fromPercent: 112,
  },
  copy: {
    delay: 0.85,
    duration: 0.46,
    fromY: 16,
  },
} as const

/** FORM / DEFORM / REFORM scroll mapping (HERO-SPEC 10.1–10.2). */
export const SCROLL = {
  /** Progress reaches 1 after 85% of the hero height has scrolled past. */
  range: 0.85,
  groupX: 475,
  groupY: 300,
  groupShiftX: -66,
  groupShiftY: -40,
  groupScale: 0.27,
  frameShiftX: 3,
  frameShiftY: 1.4,
  frameRotationBase: 27,
  frameRotationStep: 2.1,
  titleShift: -42,
} as const

/** The resolved field group transform, restored whenever the hero is torn down. */
export const STATIC_FIELD_TRANSFORM = `translate(${SCROLL.groupX} ${SCROLL.groupY})`

const round = (value: number): number => Math.round(value * 1000) / 1000

/**
 * Reference frame reveal: v = easeOut((opening * 1300 - i * 14) / 920), where
 * easeOut(x) = 1 - (1 - x)^3 and x is clamped. A frame is fully resolved before
 * the next ones finish, which is what makes the field resolve from the outside
 * in rather than as one rigid group.
 */
export function openingValue(progress: number, frameIndex: number): number {
  const x = (progress * 1300 - frameIndex * 14) / 920
  const clamped = Math.min(1, Math.max(0, x))
  return 1 - (1 - clamped) ** 3
}

/**
 * Opening transform and opacity for one frame. Opacity is the fade multiplier:
 * the frame keeps its own resolved stroke opacity in CSS, so accent frames fade
 * to 1 and secondary frames to 0.86 exactly as in the reference.
 */
export function frameOpeningState(
  progress: number,
  frameIndex: number,
): { readonly transform: string; readonly opacity: number } {
  const value = openingValue(progress, frameIndex)
  const remaining = 1 - value
  const scale = OPENING.field.fromScale + (1 - OPENING.field.fromScale) * value

  return {
    transform:
      `translate(${round(remaining * OPENING.field.offsetX)} ${round(remaining * OPENING.field.offsetY)}) ` +
      `rotate(${round(remaining * OPENING.field.extraRotation)}) ` +
      `scale(${round(scale)})`,
    opacity: round(value),
  }
}

/** Field group deformation: translate(475 - 66p, 300 - 40p) scale(1 + 0.27p). */
export function scrollFieldTransform(progress: number): string {
  const p = Math.min(1, Math.max(0, progress))
  return (
    `translate(${round(SCROLL.groupX + SCROLL.groupShiftX * p)} ${round(SCROLL.groupY + SCROLL.groupShiftY * p)}) ` +
    `scale(${round(1 + SCROLL.groupScale * p)})`
  )
}

/**
 * Per-frame deformation. Centre frames rotate furthest, which opens the
 * geometry instead of spinning the field as one rigid body. The resolved frame
 * rotation stays on the <rect>; this only carries the scroll contribution.
 */
export function scrollFrameTransform(progress: number, frameIndex: number): string {
  const p = Math.min(1, Math.max(0, progress))
  const distance = frameIndex - 9
  const x = distance * SCROLL.frameShiftX * p
  const y = distance * SCROLL.frameShiftY * p
  const rotation = p * (SCROLL.frameRotationBase + SCROLL.frameRotationStep * frameIndex)

  return `translate(${round(x)} ${round(y)}) rotate(${round(rotation)})`
}

/** Wordmark scroll displacement. */
export function scrollTitleOffset(progress: number): number {
  const p = Math.min(1, Math.max(0, progress))
  return round(SCROLL.titleShift * p)
}

/**
 * CSS cubic-bezier as a GSAP-compatible easing function, so the approved
 * cubic-bezier(0.2, 0.8, 0.2, 1) runs exactly instead of being approximated by
 * power3.out. Solves x(t) with Newton-Raphson, then evaluates y(t).
 */
export function cubicBezierEase(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
): (progress: number) => number {
  const ax = 1 - 3 * x2 + 3 * x1
  const bx = 3 * x2 - 6 * x1
  const cx = 3 * x1
  const ay = 1 - 3 * y2 + 3 * y1
  const by = 3 * y2 - 6 * y1
  const cy = 3 * y1

  const sampleX = (t: number) => ((ax * t + bx) * t + cx) * t
  const sampleY = (t: number) => ((ay * t + by) * t + cy) * t
  const slopeX = (t: number) => (3 * ax * t + 2 * bx) * t + cx

  return (progress: number) => {
    if (progress <= 0) {
      return 0
    }

    if (progress >= 1) {
      return 1
    }

    let t = progress

    for (let iteration = 0; iteration < 8; iteration += 1) {
      const offset = sampleX(t) - progress

      if (Math.abs(offset) < 1e-6) {
        break
      }

      const slope = slopeX(t)

      if (Math.abs(slope) < 1e-6) {
        break
      }

      t -= offset / slope
    }

    return sampleY(Math.min(1, Math.max(0, t)))
  }
}

/** The approved reveal curve shared by the wordmark and the supporting copy. */
export const REVEAL_EASE = cubicBezierEase(0.2, 0.8, 0.2, 1)
