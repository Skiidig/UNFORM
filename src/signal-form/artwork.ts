const INK = '#111111'
const PAPER = '#f0eee8'
const SIGNAL = '#ff5100'
const TAU = Math.PI * 2

export const clamp = (value: number) => Math.max(0, Math.min(1, value))

export type Surface = {
  context: CanvasRenderingContext2D
  width: number
  height: number
  ratio: number
  x: number
  y: number
}

function smoothstep(value: number) {
  const t = clamp(value)
  return t * t * (3 - 2 * t)
}

function smootherstep(value: number) {
  const t = clamp(value)
  return t * t * t * (t * (6 * t - 15) + 10)
}

function broadBell(value: number) {
  const s = Math.sin(Math.PI * clamp(value))
  return s * (2 - s)
}

// --- Hero precomputed constants & reusable buffers ---
const HERO_STEPS = 128
const HERO_LEN = HERO_STEPS + 1
const heroCenter = new Float64Array(HERO_LEN)
const heroSpread = new Float64Array(HERO_LEN)
const heroHeight = new Float64Array(HERO_LEN)
const heroWave = new Float64Array(HERO_LEN)
const heroSinPhase = new Float64Array(HERO_LEN)
const heroCosPhase = new Float64Array(HERO_LEN)

const HERO_DESKTOP_COUNT = 62
const HERO_MOBILE_COUNT = 43
const buildHeroLines = (count: number) => {
  const line = new Float64Array(count)
  const sinL = new Float64Array(count)
  const cosL = new Float64Array(count)
  for (let i = 0; i < count; i++) {
    const k = i / (count - 1) - 0.5
    line[i] = k
    sinL[i] = Math.sin(k * 2.2)
    cosL[i] = Math.cos(k * 2.2)
  }
  return { line, sinL, cosL }
}
const heroDesktopLines = buildHeroLines(HERO_DESKTOP_COUNT)
const heroMobileLines = buildHeroLines(HERO_MOBILE_COUNT)

function hero({ context: g, width: w, height: h, x, y }: Surface, time: number) {
  const mobile = w <= 700
  const count = mobile ? HERO_MOBILE_COUNT : HERO_DESKTOP_COUNT
  const lines = mobile ? heroMobileLines : heroDesktopLines
  const phase = time * 0.34
  const phase07 = phase * 0.7
  const tilt = 0.035 * Math.sin(phase)
  const centerBase = mobile ? 0.77 : 0.76
  const centerAmp = mobile ? 0.16 : 0.19
  const spreadScale = w * (mobile ? 0.83 : 0.72)
  const rippleAmp = w * 0.021
  const ptrX = x * 0.045
  const ptrY = y * 0.045

  for (let step = 0; step <= HERO_STEPS; step++) {
    const t = step / HERO_STEPS
    // Continue the waveform past both edges of the desktop canvas.
    const v = mobile ? t : -0.10 + t * 1.20
    const piV = Math.PI * v
    const envelope = Math.sin(piV)
    const pinch = 0.08 + 0.92 * Math.abs(Math.cos(Math.PI * (v + tilt))) ** 1.7
    const samplePhase = v * 11 + phase
    heroSinPhase[step] = Math.sin(samplePhase)
    heroCosPhase[step] = Math.cos(samplePhase)
    heroCenter[step] = w * (centerBase + centerAmp * Math.sin(v * TAU * 1.09 + phase07) + ptrX * envelope)
    heroSpread[step] = spreadScale * pinch
    heroHeight[step] = h * (0.015 + v * 0.99 + ptrY * envelope)
    heroWave[step] = h * 0.065 * Math.sin(v * TAU)
  }

  g.strokeStyle = SIGNAL
  g.lineWidth = Math.max(0.8, w / 1100)
  g.lineJoin = 'bevel'
  g.beginPath()

  const { line: lineArr, sinL, cosL } = lines
  for (let i = 0; i < count; i++) {
    const k = lineArr[i]!
    const sL = sinL[i]!
    const cL = cosL[i]!
    g.moveTo(
      heroCenter[0]! + k * heroSpread[0]! + rippleAmp * (heroSinPhase[0]! * cL + heroCosPhase[0]! * sL),
      heroHeight[0]! + k * heroWave[0]!,
    )
    for (let step = 1; step <= HERO_STEPS; step++) {
      const xx = heroCenter[step]! + k * heroSpread[step]! + rippleAmp * (heroSinPhase[step]! * cL + heroCosPhase[step]! * sL)
      g.lineTo(xx, heroHeight[step]! + k * heroWave[step]!)
    }
  }
  g.stroke()
}

// --- IN MOTION (stage) precomputed constants & reusable buffers ---
const STAGE_STEPS = 120
const STAGE_LEN = STAGE_STEPS + 1
const STAGE_TIP_SPAN = 0.13

const stageV = new Float64Array(STAGE_LEN)
const stageSinTheta = new Float64Array(STAGE_LEN)
const stageCosTheta = new Float64Array(STAGE_LEN)
const stageSinPiV = new Float64Array(STAGE_LEN)
const stagePinch = new Float64Array(STAGE_LEN)
const stageSin9V = new Float64Array(STAGE_LEN)
const stageCos9V = new Float64Array(STAGE_LEN)
const stageCos15V = new Float64Array(STAGE_LEN)
const stageSin15V = new Float64Array(STAGE_LEN)
const stageTipWeight = new Float64Array(STAGE_LEN)
const stageIsStart = new Uint8Array(STAGE_LEN)

for (let step = 0; step <= STAGE_STEPS; step++) {
  const v = step / STAGE_STEPS
  const theta = v * TAU
  stageV[step] = v
  stageSinTheta[step] = Math.sin(theta)
  stageCosTheta[step] = Math.cos(theta)
  stageSinPiV[step] = Math.sin(Math.PI * v)
  stagePinch[step] = 0.12 + 0.88 * Math.abs(Math.cos(v * Math.PI))
  stageSin9V[step] = Math.sin(v * 9)
  stageCos9V[step] = Math.cos(v * 9)
  stageCos15V[step] = Math.cos(v * 15)
  stageSin15V[step] = Math.sin(v * 15)
  const fromTip = Math.min(v, 1 - v)
  stageTipWeight[step] = fromTip < STAGE_TIP_SPAN ? smootherstep(1 - fromTip / STAGE_TIP_SPAN) : 0
  stageIsStart[step] = v < 0.5 ? 1 : 0
}

// Per-frame shared step arrays for stage
const stagePtrX = new Float64Array(STAGE_LEN)
const stagePtrY = new Float64Array(STAGE_LEN)
const stageF0Sin = new Float64Array(STAGE_LEN)
const stageF0Cos = new Float64Array(STAGE_LEN)
const stageF0AngSin = new Float64Array(STAGE_LEN)
const stageF0AngCos = new Float64Array(STAGE_LEN)
const stageF1BaseX = new Float64Array(STAGE_LEN)
const stageF1BaseY = new Float64Array(STAGE_LEN)
const stageF2BaseX = new Float64Array(STAGE_LEN)
const stageF2Sin8 = new Float64Array(STAGE_LEN)
const stageF2Cos8 = new Float64Array(STAGE_LEN)
const stageF3Sin = new Float64Array(STAGE_LEN)
const stageF3Cos = new Float64Array(STAGE_LEN)
const stageF3XSin = new Float64Array(STAGE_LEN)

// Precomputed per-line stage tables (grouped into alpha buckets + orange accent pass)
const STAGE_BUCKETS = 14
type StageLineTable = {
  count: number
  line: Float64Array
  sinF0Wide: Float64Array
  cosF0Wide: Float64Array
  sinF0Rot: Float64Array
  cosF0Rot: Float64Array
  sin4L: Float64Array
  cos4L: Float64Array
  sin5L: Float64Array
  cos5L: Float64Array
  sin08L: Float64Array
  cos08L: Float64Array
  buckets: Array<{ alpha: number; indices: number[] }>
  signalIndices: number[]
}

function buildStageLines(count: number): StageLineTable {
  const line = new Float64Array(count)
  const sinF0Wide = new Float64Array(count)
  const cosF0Wide = new Float64Array(count)
  const sinF0Rot = new Float64Array(count)
  const cosF0Rot = new Float64Array(count)
  const sin4L = new Float64Array(count)
  const cos4L = new Float64Array(count)
  const sin5L = new Float64Array(count)
  const cos5L = new Float64Array(count)
  const sin08L = new Float64Array(count)
  const cos08L = new Float64Array(count)
  const rawBuckets: number[][] = Array.from({ length: STAGE_BUCKETS }, () => [])
  const bucketAlphaSum = new Float64Array(STAGE_BUCKETS)
  const signalIndices: number[] = []

  for (let i = 0; i < count; i++) {
    const k = i / (count - 1) - 0.5
    line[i] = k
    // Desktop Formation: (theta - (k*0.7 + time*0.1))*3 + time*0.28 + k*4 = (3*theta - 0.02*time) + k*1.9
    sinF0Wide[i] = Math.sin(k * 1.9)
    cosF0Wide[i] = Math.cos(k * 1.9)
    sinF0Rot[i] = Math.sin(k * 0.7)
    cosF0Rot[i] = Math.cos(k * 0.7)
    sin4L[i] = Math.sin(k * 4)
    cos4L[i] = Math.cos(k * 4)
    sin5L[i] = Math.sin(k * 5)
    cos5L[i] = Math.cos(k * 5)
    sin08L[i] = Math.sin(k * 0.8)
    cos08L[i] = Math.cos(k * 0.8)

    if (i % 9 === 0) {
      signalIndices.push(i)
    } else {
      const alpha = 0.46 + 0.22 * Math.cos(k * Math.PI)
      const norm = (alpha - 0.46) / 0.22
      const b = Math.min(STAGE_BUCKETS - 1, Math.floor(norm * STAGE_BUCKETS))
      rawBuckets[b]!.push(i)
      bucketAlphaSum[b]! += alpha
    }
  }

  const buckets: Array<{ alpha: number; indices: number[] }> = []
  for (let b = 0; b < STAGE_BUCKETS; b++) {
    const indices = rawBuckets[b]!
    if (indices.length > 0) {
      buckets.push({ alpha: bucketAlphaSum[b]! / indices.length, indices })
    }
  }

  return {
    count, line, sinF0Wide, cosF0Wide, sinF0Rot, cosF0Rot,
    sin4L, cos4L, sin5L, cos5L, sin08L, cos08L, buckets, signalIndices,
  }
}

const stageDesktopLines = buildStageLines(78)
const stageMobileLines = buildStageLines(48)

function stage({ context: g, width: w, height: h, x, y }: Surface, time: number, progress: number) {
  const wide = w > 700
  const lines = wide ? stageDesktopLines : stageMobileLines

  // Smooth C1 chapter windows centered on chapter boundaries (0.26, 0.55, 0.84)
  // with subtle overlap so transformations flow continuously without dead stops.
  const toInterference = smoothstep((progress - 0.10) / 0.32)
  const toFlux = smoothstep((progress - 0.39) / 0.32)
  const toReformation = smoothstep((progress - 0.70) / 0.27)
  const formation = (1 - toInterference) * (1 - toFlux) * (1 - toReformation)
  const interference = toInterference * (1 - toFlux) * (1 - toReformation)
  const flux = toFlux * (1 - toReformation)

  // Smooth bell-weighted corner arcs keep desktop curve tips outside the frame
  // throughout every morph without abrupt tip snapping at chapter boundaries.
  const b01 = wide ? broadBell(toInterference) * (1 - toFlux) : 0
  const b12 = wide ? broadBell(toFlux) * (1 - toReformation) : 0
  const b23 = wide ? broadBell(toReformation) : 0
  const hasTipRouting = wide && (b01 > 0 || b12 > 0 || b23 > 0)
  const b23XShift = (0.42 * toReformation - 0.34 * (1 - toReformation)) * b23
  const b23YPull = b23 * (1 - toReformation * 0.22)

  // Precompute all step-only terms once per frame (151 iterations instead of 78*151)
  const ptrXScale = x * 0.035
  const ptrYScale = y * 0.035
  const f0TimeWide = -0.02 * time
  const f0TimeMob = 0.28 * time
  const f0RotTime = 0.1 * time
  const f1Time = 0.24 * time
  const f2Time = 0.2 * time
  const f3Time = 0.16 * time

  const f0Cx = wide ? 0.75 : 0.68
  const f0ScaleX = wide ? 2.7 : 1
  const f0ScaleY = wide ? 1.6 : 1
  const f1AmpX = wide ? 0.30 : 0.20
  const f1Spread = wide ? 0.89 : 0.66
  const f2ScaleY = wide ? 1.28 : 1
  const f3Cx = wide ? 0.76 : 0.74
  const f3AmpX = wide ? 0.48 : 0.14
  const f3ScaleY = wide ? 1.72 : 1

  for (let step = 0; step <= STAGE_STEPS; step++) {
    const v = stageV[step]!
    const env = stageSinPiV[step]!
    stagePtrX[step] = ptrXScale * env
    stagePtrY[step] = ptrYScale * env
    const theta = v * TAU

    if (formation > 0) {
      const bArg = wide ? 3 * theta + f0TimeWide : 3 * theta + f0TimeMob
      stageF0Sin[step] = Math.sin(bArg)
      stageF0Cos[step] = Math.cos(bArg)
      if (!wide) {
        const mobAng = theta + f0RotTime
        stageF0AngSin[step] = Math.sin(mobAng)
        stageF0AngCos[step] = Math.cos(mobAng)
      }
    }
    if (interference > 0) {
      stageF1BaseX[step] = 0.66 + f1AmpX * Math.sin(theta + f1Time)
      stageF1BaseY[step] = wide ? -0.14 + 1.28 * v : -0.03 + 1.06 * v
    }
    if (flux > 0) {
      stageF2BaseX[step] = wide ? -0.23 + v * 1.46 : 0.08 + v * 0.94
      const arg8 = v * 8 + f2Time
      stageF2Sin8[step] = Math.sin(arg8)
      stageF2Cos8[step] = Math.cos(arg8)
    }
    if (toReformation > 0) {
      const ph = wide ? theta + Math.PI / 2 - f3Time : theta
      stageF3Sin[step] = Math.sin(ph)
      stageF3Cos[step] = Math.cos(ph)
      stageF3XSin[step] = f3AmpX * Math.sin(ph + f3Time)
    }
  }

  g.lineWidth = Math.max(0.75, w / 1250)
  g.lineJoin = 'bevel'

  const traceLine = (i: number) => {
    const k = lines.line[i]!
    const sF0 = wide ? lines.sinF0Wide[i]! : lines.sin4L[i]!
    const cF0 = wide ? lines.cosF0Wide[i]! : lines.cos4L[i]!
    const sRot = lines.sinF0Rot[i]!
    const cRot = lines.cosF0Rot[i]!
    const f0Rx = (0.21 + k * 0.19) * f0ScaleX
    const f0Ry = (0.34 + k * 0.18) * f0ScaleY
    const s4 = lines.sin4L[i]!
    const c4 = lines.cos4L[i]!
    const s5 = lines.sin5L[i]!
    const c5 = lines.cos5L[i]!
    const s08 = lines.sin08L[i]!
    const c08 = lines.cos08L[i]!
    const f1KSpread = k * f1Spread
    const f2KBase = k * 0.69
    const f3KBase = f3Cx + k * 0.43
    const f3Ry = (0.28 + k * 0.13) * f3ScaleY

    for (let step = 0; step <= STAGE_STEPS; step++) {
      let xx = stagePtrX[step]!
      let yy = stagePtrY[step]!

      if (formation > 0) {
        const breath = 1 + 0.035 * (stageF0Sin[step]! * cF0 + stageF0Cos[step]! * sF0)
        const cosA = wide
          ? stageCosTheta[step]!
          : stageF0AngCos[step]! * cRot - stageF0AngSin[step]! * sRot
        const sinA = wide
          ? stageSinTheta[step]!
          : stageF0AngSin[step]! * cRot + stageF0AngCos[step]! * sRot
        xx += formation * (f0Cx + f0Rx * breath * cosA)
        yy += formation * (0.49 + f0Ry * breath * sinA)
      }
      if (interference > 0) {
        xx += interference * (stageF1BaseX[step]! + f1KSpread * stagePinch[step]!)
        yy += interference * (stageF1BaseY[step]! + 0.04 * (stageSin9V[step]! * c4 + stageCos9V[step]! * s4))
      }
      if (flux > 0) {
        const wave8 = stageF2Sin8[step]! * c5 + stageF2Cos8[step]! * s5
        const wave15 = stageCos15V[step]! * c4 + stageSin15V[step]! * s4
        xx += flux * stageF2BaseX[step]!
        yy += flux * (0.48 + f2ScaleY * (f2KBase + 0.13 * wave8 + 0.08 * wave15))
      }
      if (toReformation > 0) {
        xx += toReformation * (f3KBase + stageF3XSin[step]!)
        yy += toReformation * (0.5 + f3Ry * (stageF3Sin[step]! * c08 + stageF3Cos[step]! * s08))
      }

      if (hasTipRouting) {
        const wTip = stageTipWeight[step]!
        if (wTip > 0) {
          const isStart = stageIsStart[step] === 1
          if (b01 > 0) {
            xx += 0.58 * b01 * wTip
            yy += (isStart ? -0.34 : 0.34) * b01 * wTip
          }
          if (b12 > 0) {
            xx += (isStart ? -0.45 : 0.45) * b12 * wTip
            yy += (isStart ? -0.72 : 0.72) * b12 * wTip
          }
          if (b23 > 0 && isStart) {
            xx += b23XShift * wTip
            yy += (-0.36 - yy) * b23YPull * wTip
          }
        }
      }

      if (step === 0) g.moveTo(w * xx, h * yy)
      else g.lineTo(w * xx, h * yy)
    }
  }

  g.strokeStyle = PAPER
  for (let b = 0; b < lines.buckets.length; b++) {
    const bucket = lines.buckets[b]!
    g.globalAlpha = bucket.alpha
    g.beginPath()
    const indices = bucket.indices
    for (let j = 0; j < indices.length; j++) {
      traceLine(indices[j]!)
    }
    g.stroke()
  }

  g.strokeStyle = SIGNAL
  g.globalAlpha = 1
  g.beginPath()
  for (let j = 0; j < lines.signalIndices.length; j++) {
    traceLine(lines.signalIndices[j]!)
  }
  g.stroke()
}

// --- Signal precomputed constants & reusable buffers ---
const SIGNAL_STEPS = 144
const SIGNAL_LEN = SIGNAL_STEPS + 1
const SIGNAL_COUNT = 49
const SIGNAL_HALF = 24

const sigV = new Float64Array(SIGNAL_LEN)
const sigEnv = new Float64Array(SIGNAL_LEN)
for (let step = 0; step <= SIGNAL_STEPS; step++) {
  const v = step / SIGNAL_STEPS
  sigV[step] = v
  sigEnv[step] = Math.sin(v * Math.PI) ** 1.15
}

const sigX = new Float64Array(SIGNAL_LEN)
const sigAmpEnv = new Float64Array(SIGNAL_LEN)
const sigBaseY = new Float64Array(SIGNAL_LEN)
const sigSinP1 = new Float64Array(SIGNAL_LEN)
const sigCosP1 = new Float64Array(SIGNAL_LEN)
const sigSinP2 = new Float64Array(SIGNAL_LEN)
const sigCosP2 = new Float64Array(SIGNAL_LEN)

const sigLine = new Float64Array(SIGNAL_COUNT)
const sigSin07 = new Float64Array(SIGNAL_COUNT)
const sigCos07 = new Float64Array(SIGNAL_COUNT)
const sigSin3 = new Float64Array(SIGNAL_COUNT)
const sigCos3 = new Float64Array(SIGNAL_COUNT)
const sigAlpha = new Float64Array(SIGNAL_HALF + 1)

for (let i = 0; i < SIGNAL_COUNT; i++) {
  const k = (i - SIGNAL_HALF) / SIGNAL_HALF
  sigLine[i] = k
  sigSin07[i] = Math.sin(k * 0.7)
  sigCos07[i] = Math.cos(k * 0.7)
  sigSin3[i] = Math.sin(k * 3)
  sigCos3[i] = Math.cos(k * 3)
}
for (let d = 0; d <= SIGNAL_HALF; d++) {
  const absLine = (SIGNAL_HALF - d) / SIGNAL_HALF
  sigAlpha[d] = 0.35 + 0.65 * (1 - absLine * 0.5)
}

function signal({ context: g, width: w, height: h, x, y }: Surface, time: number) {
  const t52 = time * 0.52
  const t18 = time * 0.18
  const t40 = time * 0.4
  const x35 = x * 0.35
  const y08 = y * 0.08
  const h035 = h * 0.035

  for (let step = 0; step <= SIGNAL_STEPS; step++) {
    const v = sigV[step]!
    const env = sigEnv[step]!
    sigX[step] = v * w
    const p1 = v * 13 + t52 + x35 * env
    const p2 = v * 24 + t40
    const s5 = Math.sin(v * 5 + t18)
    const amp = 0.105 + 0.15 * s5 * s5
    sigAmpEnv[step] = h * env * amp
    sigBaseY[step] = h * (0.5 + env * y08)
    sigSinP1[step] = Math.sin(p1)
    sigCosP1[step] = Math.cos(p1)
    sigSinP2[step] = Math.sin(p2)
    sigCosP2[step] = Math.cos(p2)
  }

  g.strokeStyle = PAPER
  g.lineWidth = Math.max(0.8, w / 900)
  g.lineJoin = 'bevel'

  const traceSigLine = (i: number) => {
    const k = sigLine[i]!
    const kH03 = k * 0.3 * h
    const s07 = sigSin07[i]!
    const c07 = sigCos07[i]!
    const s3 = sigSin3[i]!
    const c3 = sigCos3[i]!
    for (let step = 0; step <= SIGNAL_STEPS; step++) {
      const yy = sigBaseY[step]!
        + sigEnv[step]! * kH03
        + sigAmpEnv[step]! * (sigSinP1[step]! * c07 + sigCosP1[step]! * s07)
        + h035 * (sigSinP2[step]! * c3 + sigCosP2[step]! * s3)
      if (step === 0) g.moveTo(sigX[0]!, yy)
      else g.lineTo(sigX[step]!, yy)
    }
  }

  // Pair symmetric lines (i and 48 - i) that share identical globalAlpha
  for (let d = 0; d <= SIGNAL_HALF; d++) {
    g.globalAlpha = sigAlpha[d]!
    g.beginPath()
    traceSigLine(d)
    const mirror = SIGNAL_COUNT - 1 - d
    if (mirror !== d) traceSigLine(mirror)
    g.stroke()
  }
  g.globalAlpha = 1
}

// --- Interference (cached rigid ellipse-family sprites; rebuilt only on resize) ---
type InterferenceCache = {
  key: string
  sizeCss: number
  halfCss: number
  left: HTMLCanvasElement
  right: HTMLCanvasElement
}

let interferenceCache: InterferenceCache | null = null

function buildInterferenceSprite(
  pixelSize: number,
  ratio: number,
  halfCss: number,
  radiusStep: number,
  lineWidth: number,
  rotation: number,
): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = pixelSize
  canvas.height = pixelSize
  const sg = canvas.getContext('2d')
  if (!sg) return canvas
  sg.setTransform(ratio, 0, 0, ratio, 0, 0)
  sg.strokeStyle = INK
  sg.lineWidth = lineWidth
  sg.beginPath()
  const cosR = Math.cos(rotation)
  const sinR = Math.sin(rotation)
  for (let i = 1; i < 34; i++) {
    const r = i * radiusStep
    sg.moveTo(halfCss + r * cosR, halfCss + r * sinR)
    sg.ellipse(halfCss, halfCss, r, r * 0.72, rotation, 0, TAU)
  }
  sg.stroke()
  return canvas
}

function getInterferenceCache(w: number, h: number, ratio: number): InterferenceCache {
  const roundedW = Math.round(w)
  const roundedH = Math.round(h)
  const roundedR = Math.round(ratio * 100)
  const key = `${roundedW}x${roundedH}@${roundedR}`
  if (interferenceCache?.key === key) return interferenceCache

  const radiusStep = Math.min(w, h) * 0.64 / 22
  const lineWidth = Math.max(1, w / 750)
  const maxR = 33 * radiusStep + lineWidth + 4
  const halfPx = Math.ceil(maxR * ratio)
  const pixelSize = halfPx * 2
  const halfCss = halfPx / ratio
  const sizeCss = pixelSize / ratio

  interferenceCache = {
    key,
    sizeCss,
    halfCss,
    left: buildInterferenceSprite(pixelSize, ratio, halfCss, radiusStep, lineWidth, -0.25),
    right: buildInterferenceSprite(pixelSize, ratio, halfCss, radiusStep, lineWidth, 0.25),
  }
  return interferenceCache
}

function interference({ context: g, width: w, height: h, ratio, x, y }: Surface, time: number) {
  const cache = getInterferenceCache(w, h, ratio)
  const { left, right, halfCss, sizeCss } = cache
  const x0 = w * (0.40 + x * 0.07 + Math.sin(time * 0.35) * 0.035)
  const y0 = h * (0.52 + y * 0.06 + Math.cos(time * 0.28) * 0.06)
  g.globalAlpha = 0.98
  g.drawImage(left, x0 - halfCss, y0 - halfCss, sizeCss, sizeCss)

  const x1 = w * (0.59 + x * 0.07 + Math.sin(time * 0.35 + 2) * 0.035)
  const y1 = h * (0.52 + y * 0.06 + Math.cos(time * 0.28 + 1) * 0.06)
  g.globalAlpha = 0.76
  g.drawImage(right, x1 - halfCss, y1 - halfCss, sizeCss, sizeCss)
  g.globalAlpha = 1
}

// --- Flux precomputed constants & reusable buffers ---
const FLUX_STEPS = 96
const FLUX_COUNT = 96

const fluxSinA = new Float64Array(FLUX_STEPS)
const fluxCosA = new Float64Array(FLUX_STEPS)
const fluxSinB = new Float64Array(FLUX_STEPS)
const fluxCosB = new Float64Array(FLUX_STEPS)
const fluxSinC = new Float64Array(FLUX_STEPS)
const fluxCosC = new Float64Array(FLUX_STEPS)

const fluxLine = new Float64Array(FLUX_COUNT)
const fluxSin19 = new Float64Array(FLUX_COUNT)
const fluxCos19 = new Float64Array(FLUX_COUNT)
const fluxSin7 = new Float64Array(FLUX_COUNT)
const fluxCos7 = new Float64Array(FLUX_COUNT)
const fluxSin12 = new Float64Array(FLUX_COUNT)
const fluxCos12 = new Float64Array(FLUX_COUNT)
const fluxAlpha = new Float64Array(FLUX_COUNT)

for (let i = 0; i < FLUX_COUNT; i++) {
  const k = i / (FLUX_COUNT - 1)
  fluxLine[i] = k
  fluxSin19[i] = Math.sin(1.9 * k)
  fluxCos19[i] = Math.cos(1.9 * k)
  fluxSin7[i] = Math.sin(7 * k)
  fluxCos7[i] = Math.cos(7 * k)
  fluxSin12[i] = Math.sin(1.2 * k)
  fluxCos12[i] = Math.cos(1.2 * k)
  fluxAlpha[i] = 0.38 + 0.4 * Math.sin(k * Math.PI)
}

function flux({ context: g, width: w, height: h, x, y }: Surface, time: number) {
  const t15 = time * 0.15
  const t20 = time * 0.2
  const t30 = time * 0.3
  const baseX = w * (0.51 + x * 0.045)
  const baseY = h * (0.51 + y * 0.06)
  const h007 = h * 0.07
  const size = Math.min(w, h)

  for (let step = 0; step < FLUX_STEPS; step++) {
    const phase = step / FLUX_STEPS * TAU + t15
    const argA = phase + 0.55 * Math.sin(phase * 2 + t20)
    const argB = phase * 3 + t30
    fluxSinA[step] = Math.sin(argA)
    fluxCosA[step] = Math.cos(argA)
    fluxSinB[step] = Math.sin(argB)
    fluxCosB[step] = Math.cos(argB)
    fluxSinC[step] = Math.sin(phase)
    fluxCosC[step] = Math.cos(phase)
  }

  g.lineWidth = Math.max(0.65, w / 1200)
  g.lineJoin = 'bevel'

  const traceFluxLine = (i: number) => {
    const r = (0.16 + 0.46 * fluxLine[i]!) * size
    const rx = r * 1.4
    const ry = r * 0.93
    const s19 = fluxSin19[i]!
    const c19 = fluxCos19[i]!
    const s7 = fluxSin7[i]!
    const c7 = fluxCos7[i]!
    const s12 = fluxSin12[i]!
    const c12 = fluxCos12[i]!

    for (let step = 0; step < FLUX_STEPS; step++) {
      const xx = baseX + rx * (fluxCosA[step]! * c19 - fluxSinA[step]! * s19)
      const yy = baseY
        + h007 * (fluxSinB[step]! * c7 + fluxCosB[step]! * s7)
        + ry * (fluxSinC[step]! * c12 + fluxCosC[step]! * s12)
      if (step === 0) g.moveTo(xx, yy)
      else g.lineTo(xx, yy)
    }
    g.closePath()
  }

  // Pair symmetric PAPER lines (i and 95 - i share identical alpha); draw SIGNAL lines with exact alpha
  const half = FLUX_COUNT / 2
  for (let i = 0; i < half; i++) {
    const j = FLUX_COUNT - 1 - i
    const iSig = i % 17 === 0
    const jSig = j % 17 === 0
    g.globalAlpha = fluxAlpha[i]!

    if (!iSig && !jSig) {
      g.strokeStyle = PAPER
      g.beginPath()
      traceFluxLine(i)
      traceFluxLine(j)
      g.stroke()
    } else {
      g.strokeStyle = iSig ? SIGNAL : PAPER
      g.beginPath()
      traceFluxLine(i)
      g.stroke()
      g.strokeStyle = jSig ? SIGNAL : PAPER
      g.beginPath()
      traceFluxLine(j)
      g.stroke()
    }
  }
  g.globalAlpha = 1
}

// --- Interlude precomputed constants & reusable buffers ---
const INTERLUDE_STEPS = 80
const INTERLUDE_LEN = INTERLUDE_STEPS + 1
const INTERLUDE_COUNT = 45

const intSinP = new Float64Array(INTERLUDE_LEN)
const intCosP = new Float64Array(INTERLUDE_LEN)
const intY = new Float64Array(INTERLUDE_LEN)

const intLine = new Float64Array(INTERLUDE_COUNT)
const intSin3 = new Float64Array(INTERLUDE_COUNT)
const intCos3 = new Float64Array(INTERLUDE_COUNT)
for (let i = 0; i < INTERLUDE_COUNT; i++) {
  const k = i / (INTERLUDE_COUNT - 1)
  intLine[i] = k
  intSin3[i] = Math.sin(k * 3)
  intCos3[i] = Math.cos(k * 3)
}

function interlude({ context: g, width: w, height: h }: Surface, time: number) {
  const t16 = time * 0.16
  const w024 = w * 0.24
  for (let step = 0; step <= INTERLUDE_STEPS; step++) {
    const v = step / INTERLUDE_STEPS
    const p = v * TAU + t16
    intSinP[step] = Math.sin(p)
    intCosP[step] = Math.cos(p)
    intY[step] = h * (v * 1.22 - 0.11)
  }

  g.strokeStyle = PAPER
  g.lineWidth = 0.8
  g.lineJoin = 'bevel'
  // Group 3 adjacent lines (0.0025 alpha delta < 1/255 = 0.0039, visually identical)
  for (let i = 0; i < INTERLUDE_COUNT; i += 3) {
    g.globalAlpha = 0.09 + (i + 1) * 0.0025
    g.beginPath()
    const end = Math.min(i + 3, INTERLUDE_COUNT)
    for (let k = i; k < end; k++) {
      const baseX = w * (0.16 + intLine[k]! * 1.19)
      const s3 = intSin3[k]!
      const c3 = intCos3[k]!
      for (let step = 0; step <= INTERLUDE_STEPS; step++) {
        const xx = baseX + w024 * (intSinP[step]! * c3 + intCosP[step]! * s3)
        if (step === 0) g.moveTo(xx, intY[0]!)
        else g.lineTo(xx, intY[step]!)
      }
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
