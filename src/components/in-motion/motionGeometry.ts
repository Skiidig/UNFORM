/*
 * The V4 nested FORM and 6×4 UNFORM poses bookend the UNF-008 choreography.
 * Everything between them is derived from scroll progress and frame index.
 * All three plates receive the same positions, proportions and angles.
 */

/** Width of the art space in SVG units. Height derives from the stage ratio. */
export const ART_WIDTH = 1000

/** The persistent rectangle count. Never add, remove, or reseed a frame. */
export const FRAME_COUNT = 24

/** A pose is [centreX, centreY, width, height, rotationDegrees]. */
type Pose = readonly [number, number, number, number, number]

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value))

const lerp = (a: number, b: number, t: number): number => a + (b - a) * t

export const smoothstep = (a: number, b: number, value: number): number => {
  const t = clamp((value - a) / (b - a), 0, 1)
  // Quintic interpolation keeps both velocity and acceleration continuous
  // as adjacent phases start, overlap, and settle.
  return t * t * t * (t * (6 * t - 15) + 10)
}

export const impulse = (start: number, peak: number, end: number, progress: number): number =>
  smoothstep(start, peak, progress) * (1 - smoothstep(peak, end, progress))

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
export function buildGeoStates(progress: number, height: number): string[] {
  const mobile = ART_WIDTH / height < 0.85
  const centerX = ART_WIDTH * (mobile ? 0.63 : 0.77)
  const centerY = height * (mobile ? 0.36 : 0.45)
  const travelY = Math.min(height, 880)
  const pressure = impulse(0.015, 0.17, 0.34, progress)
  const recoil = 0.6 * impulse(0.31, 0.45, 0.59, progress)
  const burst = impulse(0.415, 0.58, 0.744, progress)

  return Array.from({ length: FRAME_COUNT }, (_, index) => {
    const width = mobile ? 340 - index * 7 : 520 - index * 11
    const frameHeight = mobile ? 510 - index * 12 : 325 - index * 6
    const lane = index - 11.5
    const column = index % 6
    const row = Math.floor(index / 6)
    const direction = row % 2 === 0 ? 1 : -1
    const wave = Math.sin(index * 0.94)
    const wind = smoothstep(index * 0.0018, 0.31, progress)

    const form: Pose = [
      centerX + wind * (-47 + lane * 1.6) + direction * 37 * pressure,
      centerY - travelY * 0.08 * pressure + lane * 2.8 * wind,
      width * (1 + 0.26 * wind - 0.26 * pressure),
      frameHeight * (1 + 0.21 * wind - 0.21 * pressure),
      -20 + index * 6.8 + wind * (17 + index * 2.5) + direction * 14 * pressure,
    ]
    const fragment: Pose = [
      ART_WIDTH * 0.53 + lane * (40 - 15 * recoil + 10 * burst) + direction * 94 * burst,
      centerY + wave * travelY * (0.22 - 0.1 * recoil + 0.18 * burst) + direction * travelY * 0.09 * burst,
      (42 + index * 3) * (1 + 0.7 * recoil + direction * 0.32 * burst),
      Math.min(height * 0.76, 242 + index * 4) * (1 - 0.38 * recoil + direction * 0.46 * burst),
      30 + index * 13 + direction * (31 * recoil + 72 * burst),
    ]
    const module: Pose = [
      ART_WIDTH * 0.38 + column * ART_WIDTH * 0.105,
      height * 0.14 + row * height * 0.16,
      ART_WIDTH * 0.085,
      Math.min(ART_WIDTH * 0.085, height * 0.12),
      0,
    ]

    const splitStart = 0.22 + (column + (3 - row) * 0.4) * 0.012
    const split = smoothstep(splitStart, splitStart + 0.22, progress)
    const registerStart = 0.59 + (5 - column + row * 1.5) * 0.01
    const register = smoothstep(registerStart, registerStart + 0.29, progress)
    const settle = impulse(registerStart + 0.11, registerStart + 0.20, registerStart + 0.29, progress)
    const [x, y, w, h, rotation] = mixPose(mixPose(form, fragment, split), module, register)

    return `translate(${round(x - 9 * settle)} ${round(y + 8 * settle)}) ` +
      `rotate(${round(rotation + direction * 4 * settle)}) scale(${round(w)} ${round(h)})`
  })
}
