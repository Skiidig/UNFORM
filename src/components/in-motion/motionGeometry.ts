/*
 * IN MOTION geometry — the approved V4 full-bleed pose table.
 *
 * Authority: `references/UNFORM-v4-fullbleed-reference.html` (exact IN MOTION
 * geometry) as rendered by the approved V4.1-R2 prototype. The values below are
 * a direct transcription of that system:
 *
 *   - A 1000-unit wide art space whose height follows the stage aspect ratio,
 *     so one unit maps to the same length on both axes (no shear, no letterbox).
 *   - Exactly 24 persistent rectangles, identical across every palette plate.
 *   - Four poses: FORM (nested formation), expansion, horizontal fragmentation
 *     with sinusoidal vertical offsets, and the ordered 6x4 reconstruction.
 *   - Phase boundaries at 0-23%, 23-61%, and 61-91% with a smoothstep ease, and
 *     the module pose held from 91% to 100%.
 *   - The mobile branch (art space taller than about 1.18:1) switches the
 *     formation centre and the frame dimensions.
 *
 * The sticky canvas and static chapters use the same pose table. Stroke
 * styles and colors live in in-motion.css.
 */

/** Width of the art space in SVG units. Height derives from the stage ratio. */
export const ART_WIDTH = 1000

/** The persistent rectangle count. Never add, remove, or reseed a frame. */
export const FRAME_COUNT = 24

/** Resolved state of one rectangle: box size plus its centre transform. */
export type GeoState = {
  readonly w: number
  readonly h: number
  readonly transform: string
}

/** A pose is [centreX, centreY, width, height, rotationDegrees]. */
type Pose = readonly [number, number, number, number, number]

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value))

const lerp = (a: number, b: number, t: number): number => a + (b - a) * t

export const smoothstep = (a: number, b: number, value: number): number => {
  const t = clamp((value - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}

/* Two decimals is the precision of the reference render; the unrounded float
 * expansion renders identically and only pollutes the DOM. */
const round = (value: number): number => Number(value.toFixed(2))

const mixPose = (from: Pose, to: Pose, amount: number): Pose => [
  lerp(from[0], to[0], amount),
  lerp(from[1], to[1], amount),
  lerp(from[2], to[2], amount),
  lerp(from[3], to[3], amount),
  lerp(from[4], to[4], amount),
]

/**
 * The four poses of one frame at the given progress.
 *
 * `height` is the art-space height (ART_WIDTH * stageHeight / stageWidth); the
 * mobile branch is derived from it exactly as the reference does, so the caller
 * never has to classify the viewport itself.
 */
export function buildGeoStates(progress: number, height: number): GeoState[] {
  const mobile = ART_WIDTH / height < 0.85
  const centerX = ART_WIDTH * (mobile ? 0.63 : 0.77)
  const centerY = height * (mobile ? 0.36 : 0.45)

  const expanding = progress < 0.23
  const fragmenting = progress < 0.61
  const amount = expanding
    ? smoothstep(0, 0.23, progress)
    : fragmenting
      ? smoothstep(0.23, 0.61, progress)
      : smoothstep(0.61, 0.91, progress)

  return Array.from({ length: FRAME_COUNT }, (_, index): GeoState => {
    const width = mobile ? 340 - index * 7 : 520 - index * 11
    const frameHeight = mobile ? 510 - index * 12 : 325 - index * 6

    const form: Pose = [centerX, centerY, width, frameHeight, -20 + index * 6.8]
    const expansion: Pose = [
      centerX,
      centerY,
      width * 1.15,
      frameHeight * 1.15,
      -20 + index * 9,
    ]
    const fragment: Pose = [
      ART_WIDTH * 0.56 + (index - 11.5) * 40,
      centerY + Math.sin(index * 0.94) * height * 0.17,
      42 + index * 3,
      Math.min(height * 0.76, 260 + index * 4),
      20 + index * 13,
    ]
    const module: Pose = [
      ART_WIDTH * 0.38 + (index % 6) * ART_WIDTH * 0.105,
      height * 0.14 + Math.floor(index / 6) * height * 0.16,
      ART_WIDTH * 0.085,
      Math.min(ART_WIDTH * 0.085, height * 0.12),
      0,
    ]

    const from = expanding ? form : fragmenting ? expansion : fragment
    const to = expanding ? expansion : fragmenting ? fragment : module
    const [x, y, w, h, rotation] = mixPose(from, to, amount)

    return {
      w: round(w),
      h: round(h),
      transform: `translate(${round(x)} ${round(y)}) rotate(${round(rotation)})`,
    }
  })
}
