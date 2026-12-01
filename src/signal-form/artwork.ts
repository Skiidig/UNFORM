const INK = '#111111'
const PAPER = '#f0eee8'
const SIGNAL = '#ff5100'
const TAU = Math.PI * 2

export const clamp = (value: number) => Math.max(0, Math.min(1, value))

export type Surface = {
  context: CanvasRenderingContext2D
  width: number
  height: number
  x: number
  y: number
}

function point(context: CanvasRenderingContext2D, step: number, x: number, y: number) {
  if (step === 0) context.moveTo(x, y)
  else context.lineTo(x, y)
}

function hero({ context: g, width: w, height: h, x, y }: Surface, time: number) {
  const mobile = w < 700
  const count = mobile ? 43 : 62
  const phase = time * 0.34
  const tilt = 0.035 * Math.sin(phase)
  g.strokeStyle = SIGNAL
  g.lineWidth = Math.max(0.8, w / 1100)
  g.beginPath()

  // Compute the common waveform once at each height, then fan the lines out.
  // Each polyline must stay contiguous in the path, so cache the shared terms.
  for (let step = 0; step <= heroSteps; step++) {
    const t = step / heroSteps
    // Continue the waveform past both edges of the desktop canvas.
    const v = mobile ? t : -0.10 + t * 1.20
    const envelope = Math.sin(Math.PI * v)
    const pinch = 0.08 + 0.92 * Math.abs(Math.cos(Math.PI * (v + tilt))) ** 1.7
    const sample = heroSamples[step]!
    sample.phase = v * 11 + phase
    sample.center = w * ((mobile ? 0.77 : 0.76) + (mobile ? 0.16 : 0.19) * Math.sin(v * TAU * 1.09 + phase * 0.7) + x * 0.045 * envelope)
    sample.spread = w * (mobile ? 0.83 : 0.72) * pinch
    sample.height = h * (0.015 + v * 0.99 + y * 0.045 * envelope)
    sample.wave = h * 0.065 * Math.sin(v * TAU)
  }
  for (let i = 0; i < count; i++) {
    const line = i / (count - 1) - 0.5
    for (let step = 0; step < heroSamples.length; step++) {
      const sample = heroSamples[step]!
      const xx = sample.center + line * sample.spread + w * 0.021 * Math.sin(sample.phase + line * 2.2)
      point(g, step, xx, sample.height + line * sample.wave)
    }
  }
  g.stroke()
}

const heroSteps = 150

const heroSamples = Array.from({ length: heroSteps + 1 }, () => ({ phase: 0, center: 0, spread: 0, height: 0, wave: 0 }))

function smootherstep(value: number) {
  const t = clamp(value)
  return t * t * t * (t * (6 * t - 15) + 10)
}

function stage({ context: g, width: w, height: h, x, y }: Surface, time: number, progress: number) {
  const wide = w >= 700
  const count = wide ? 78 : 48
  const toInterference = smootherstep((progress - 0.12) / 0.28)
  const toFlux = smootherstep((progress - 0.40) / 0.31)
  const toReformation = smootherstep((progress - 0.71) / 0.26)
  const formation = (1 - toInterference) * (1 - toFlux) * (1 - toReformation)
  const interference = toInterference * (1 - toFlux) * (1 - toReformation)
  const flux = toFlux * (1 - toReformation)
  const open = interference + flux
  // The closed curves share an off-canvas seam on the right. As they open,
  // lead the tips through the top and bottom before they can enter the frame.
  const tailStrength = wide ? smootherstep(open / 0.018) : 0
  const blend = 1 - Math.max(formation, interference, flux, toReformation)
  const tailLength = 0.075 + 0.13 * smootherstep(blend / 0.35)
  g.lineWidth = Math.max(0.75, w / 1250)

  for (let i = 0; i < count; i++) {
    const line = i / (count - 1) - 0.5
    g.strokeStyle = i % 9 === 0 ? SIGNAL : PAPER
    g.globalAlpha = i % 9 === 0 ? 1 : 0.46 + 0.22 * Math.cos(line * Math.PI)
    g.beginPath()

    for (let step = 0; step <= 150; step++) {
      const v = step / 150
      const theta = v * TAU
      const envelope = Math.sin(Math.PI * v)
      let xx = x * 0.035 * envelope
      let yy = y * 0.035 * envelope

      if (formation > 0) {
        const rotation = line * 0.7 + time * 0.1
        const angle = wide ? theta : theta + rotation
        const phase = wide ? theta - rotation : theta
        const breath = 1 + 0.035 * Math.sin(phase * 3 + time * 0.28 + line * 4)
        xx += formation * ((wide ? 0.75 : 0.68) + (0.21 + line * 0.19) * (wide ? 2.7 : 1) * breath * Math.cos(angle))
        yy += formation * (0.49 + (0.34 + line * 0.18) * (wide ? 1.6 : 1) * breath * Math.sin(angle))
      }
      if (interference > 0) {
        const pinch = 0.12 + 0.88 * Math.abs(Math.cos(v * Math.PI))
        xx += interference * (0.66 + (wide ? 0.30 : 0.20) * Math.sin(theta + time * 0.24) + line * (wide ? 0.89 : 0.66) * pinch)
        yy += interference * ((wide ? -0.14 + 1.28 * v : -0.03 + 1.06 * v) + 0.04 * Math.sin(line * 4 + v * 9))
      }
      if (flux > 0) {
        xx += flux * (wide ? -0.23 + v * 1.46 : 0.08 + v * 0.94)
        yy += flux * (0.48 + (wide ? 1.28 : 1) * (line * 0.69 + 0.13 * Math.sin(v * 8 + time * 0.2 + line * 5)
          + 0.08 * Math.cos(v * 15 - line * 4)))
      }
      if (toReformation > 0) {
        const phase = wide ? theta + Math.PI / 2 - time * 0.16 : theta
        xx += toReformation * ((wide ? 0.76 : 0.74) + line * 0.43 + (wide ? 0.48 : 0.14) * Math.sin(phase + time * 0.16))
        yy += toReformation * (0.5 + (0.28 + line * 0.13) * (wide ? 1.72 : 1) * Math.sin(phase + line * 0.8))
      }

      const fromTip = Math.min(v, 1 - v)
      if (tailStrength > 0 && fromTip < tailLength) {
        const exit = v < 0.5 ? -0.18 : 1.18
        yy += (exit - yy) * tailStrength * smootherstep(1 - fromTip / tailLength)
      }
      point(g, step, w * xx, h * yy)
    }
    g.stroke()
  }
  g.globalAlpha = 1
}

function signal({ context: g, width: w, height: h, x, y }: Surface, time: number) {
  g.strokeStyle = PAPER
  g.lineWidth = Math.max(0.8, w / 900)
  for (let i = 0; i < 49; i++) {
    const line = (i - 24) / 24
    g.globalAlpha = 0.35 + 0.65 * (1 - Math.abs(line) * 0.5)
    g.beginPath()
    for (let step = 0; step <= 180; step++) {
      const v = step / 180
      const envelope = Math.sin(v * Math.PI) ** 1.15
      const phase = v * 13 + time * 0.52 + line * 0.7 + x * 0.35 * envelope
      const amplitude = 0.105 + 0.15 * Math.sin(v * 5 + time * 0.18) ** 2
      const height = 0.5 + envelope * (line * 0.3 + amplitude * Math.sin(phase) + y * 0.08)
        + 0.035 * Math.sin(v * 24 + line * 3 + time * 0.4)
      point(g, step, v * w, height * h)
    }
    g.stroke()
  }
  g.globalAlpha = 1
}

function interference({ context: g, width: w, height: h, x, y }: Surface, time: number) {
  g.strokeStyle = INK
  g.lineWidth = Math.max(1, w / 750)
  const radius = Math.min(w, h) * 0.64
  for (const group of [0, 1]) {
    const xx = w * ((group ? 0.59 : 0.40) + x * 0.07 + Math.sin(time * 0.35 + group * 2) * 0.035)
    const yy = h * (0.52 + y * 0.06 + Math.cos(time * 0.28 + group) * 0.06)
    g.globalAlpha = group ? 0.76 : 0.98
    for (let i = 1; i < 34; i++) {
      const r = i * radius / 22
      g.beginPath()
      g.ellipse(xx, yy, r, r * 0.72, group ? 0.25 : -0.25, 0, TAU)
      g.stroke()
    }
  }
  g.globalAlpha = 1
}

function flux({ context: g, width: w, height: h, x, y }: Surface, time: number) {
  g.lineWidth = Math.max(0.65, w / 1200)
  const size = Math.min(w, h)
  for (let i = 0; i < 96; i++) {
    const line = i / 95
    const r = (0.16 + 0.46 * line) * size
    g.strokeStyle = i % 17 === 0 ? SIGNAL : PAPER
    g.globalAlpha = 0.38 + 0.4 * Math.sin(line * Math.PI)
    g.beginPath()
    for (let step = 0; step <= 110; step++) {
      const phase = step / 110 * TAU + time * 0.15
      const xx = w * (0.51 + x * 0.045) + r * 1.4 * Math.cos(phase + 1.9 * line + 0.55 * Math.sin(phase * 2 + time * 0.2))
      const yy = h * (0.51 + y * 0.06 + 0.07 * Math.sin(phase * 3 + line * 7 + time * 0.3))
        + r * 0.93 * Math.sin(phase + 1.2 * line)
      point(g, step, xx, yy)
    }
    g.stroke()
  }
  g.globalAlpha = 1
}

function interlude({ context: g, width: w, height: h }: Surface, time: number) {
  g.strokeStyle = PAPER
  g.lineWidth = 0.8
  for (let i = 0; i < 45; i++) {
    const line = i / 44
    g.globalAlpha = 0.09 + i * 0.0025
    g.beginPath()
    for (let step = 0; step <= 100; step++) {
      const v = step / 100
      point(g, step,
        w * (0.16 + line * 1.19 + 0.24 * Math.sin(v * TAU + time * 0.16 + line * 3)),
        h * (v * 1.22 - 0.11),
      )
    }
    g.stroke()
  }
  g.globalAlpha = 1
}

type DrawArtwork = (surface: Surface, time: number, progress: number) => void

export const artwork: Readonly<Record<string, DrawArtwork>> = {
  hero,
  stage,
  signal,
  interference,
  flux,
  interlude,
}
