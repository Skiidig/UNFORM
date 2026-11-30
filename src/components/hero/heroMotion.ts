const GROUP_X = 475
const GROUP_Y = 300

export const STATIC_FIELD_TRANSFORM = `translate(${GROUP_X} ${GROUP_Y})`

const clamp = (value: number): number => Math.min(1, Math.max(0, value))
const round = (value: number): number => Math.round(value * 1000) / 1000
const smooth = (value: number): number => {
  const t = clamp(value)
  return t * t * (3 - 2 * t)
}

// Accent frames lead four clusters into the same resting geometry. Adjacent
// clusters wind in opposite directions. Translation leads the turn, while
// expansion and rotation carry through to the resting pose.
export function frameOpeningState(time: number, index: number) {
  const anchor = Math.round(index / 6)
  const distance = Math.abs(index - anchor * 6)
  const direction = anchor % 2 === 0 ? 1 : -1
  const local = clamp((time - anchor * 0.061 - distance * 0.035) / 1.82)
  const drift = 1 - smooth(local / 0.91)
  const turn = 1 - smooth((local - 0.03) / 0.97)
  const x = direction * drift * (124 + distance * 25)
  const y = drift * (80 - anchor * 49)
  const angle = direction * turn * (77 + distance * 12)
  const scale = 1 - (1 - smooth(local)) * (0.72 - anchor * 0.08)
  const initialInk = distance === 0 ? 0.62 : 0.06

  return {
    transform: `translate(${round(x)} ${round(y)}) rotate(${round(angle)}) scale(${round(scale)})`,
    opacity: round(initialInk + (1 - initialInk) * smooth(local / 0.52)),
  }
}

export function scrollFieldTransform(progress: number): string {
  const release = smooth(progress / 0.94)
  const pressure = smooth(progress / 0.29) * (1 - smooth((progress - 0.29) / 0.58))
  const x = GROUP_X - 106 * release + 25 * pressure
  const y = GROUP_Y - 48 * release + 52 * pressure
  return `translate(${round(x)} ${round(y)}) scale(${round(1 + 0.37 * release - 0.13 * pressure)})`
}

export function scrollFrameTransform(progress: number, index: number): string {
  const release = smooth((progress - index * 0.004) / 0.88)
  const shear = smooth(progress / 0.39) * (1 - smooth((progress - 0.39) / 0.57))
  const distance = index - 9
  const direction = Math.floor(index / 3) % 2 === 0 ? 1 : -1
  const x = distance * 5.2 * release + 31 * direction * shear
  const y = distance * 2.6 * release - 15 * direction * shear
  const angle = (32 + 2.5 * index) * release + 22 * direction * shear
  return `translate(${round(x)} ${round(y)}) rotate(${round(angle)})`
}

export function scrollTitleOffset(progress: number): number {
  return round(-54 * smooth(progress))
}
