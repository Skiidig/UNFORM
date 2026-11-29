import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import {
  BODY_CANDIDATES,
  BODY_COPY,
  CAPABILITY_LINES,
  CLOSING_LINES,
  DISPLAY_CANDIDATES,
  EDITORIAL_CANDIDATES,
  FONT_ASSETS,
  FONT_SOURCE_NOTE,
  MANIFEST_LINES,
  MONO_CANDIDATES,
  MONO_LABELS,
  PARAM_MODES,
  REFERENCE_DISPLAY,
  RESPONSIVE_WIDTHS,
  SUPPORTING_STACKS,
  TAGLINE_LINES,
  WORDMARK,
  type DisplayCandidate,
  type DisplayKey,
  type ParamMode,
  type SupportingKey,
} from './specimenData'
import {
  advanceWidth,
  assetBytes,
  calibrateWordmark,
  capHeight,
  familyAvailable,
  fontFaceRows,
  genericMonoMatch,
  measureLockup,
  readReferenceHero,
  weightEvidence,
  xHeight,
  type Calibration,
  type LockupMeasurement,
  type ReferenceHero,
} from './measure'
import { useFontsReady } from './useFontsReady'

/* Documented fallback used only if the approved reference frame cannot be read. */
const FALLBACK_TARGET = {
  widthRatio: 0.918,
  capRatioOfSite: 0.1514,
  trackingEm: REFERENCE_DISPLAY.trackingEm,
  lineHeight: REFERENCE_DISPLAY.lineHeight,
  glyphCount: REFERENCE_DISPLAY.glyphCount,
}

type DisplaySpec = {
  readonly size: string
  readonly weight: number
  readonly tracking: string
  readonly lineHeight: number
  readonly label: string
  readonly lines: readonly string[]
}

/* Reference declarations, transcribed from the approved files. */
const DISPLAY_SPECS: readonly DisplaySpec[] = [
  {
    label: 'Hero tagline — V1.1+ `.hero-copy h2`',
    lines: TAGLINE_LINES,
    size: 'clamp(24px, 4.5cqw, 66px)',
    weight: 900,
    tracking: '-0.05em',
    lineHeight: 0.91,
  },
  {
    label: 'Studio manifesto — V1.1 `.manifest h2`',
    lines: MANIFEST_LINES,
    size: 'clamp(32px, 9.3cqw, 80px)',
    weight: 1000,
    tracking: '-0.075em',
    lineHeight: 0.94,
  },
  {
    label: 'Capabilities — V1.1 `.services h2`',
    lines: CAPABILITY_LINES,
    size: 'clamp(37px, 10cqw, 74px)',
    weight: 1000,
    tracking: '-0.08em',
    lineHeight: 0.85,
  },
  {
    label: 'Closing — V1.1 `.closing h2`',
    lines: CLOSING_LINES,
    size: 'clamp(54px, 16cqw, 115px)',
    weight: 1000,
    tracking: '-0.09em',
    lineHeight: 0.79,
  },
]

type Controls = {
  readonly display: DisplayKey
  readonly params: ParamMode
  readonly support: SupportingKey
}

const DEFAULT_CONTROLS: Controls = {
  display: 'reference',
  params: 'identical',
  support: 'reference',
}

const SECTION_LINKS: readonly (readonly [string, string])[] = [
  ['wordmark', 'A · Wordmark'],
  ['display', 'B · Display'],
  ['kinetic', 'C · Kinetic'],
  ['body', 'D · Body'],
  ['metadata', 'E · Metadata'],
  ['hero', 'F · Hero context'],
  ['responsive', 'G · Responsive'],
  ['loading', 'H · Loading'],
]

function ScaledFrame({
  src,
  title,
  width,
  height,
  onFrame,
  onLoad,
}: {
  src: string
  title: string
  width: number
  height: number
  onFrame?: (node: HTMLIFrameElement | null) => void
  onLoad?: () => void
}) {
  const fitRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const fit = fitRef.current
    if (!fit) return
    const update = (): void => {
      const available = fit.clientWidth
      if (available > 0) setScale(Math.min(1, available / width))
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(fit)
    return () => observer.disconnect()
  }, [width])

  return (
    <div className="frame-fit" ref={fitRef}>
      <div className="frame-fit__box" style={{ width: width * scale, height: height * scale }}>
        <iframe
          ref={onFrame}
          onLoad={onLoad}
          className="spec-frame spec-frame--scaled"
          title={title}
          src={src}
          width={width}
          height={height}
          style={{ transform: `scale(${scale})` }}
        />
      </div>
      <p className="frame-fit__note">
        {scale < 1
          ? `shown at ${Math.round(scale * 100)}% of ${width} × ${height}px; measurements are taken inside the frame at full size`
          : `shown at 100% of ${width} × ${height}px`}
      </p>
    </div>
  )
}

function Section({
  id,
  index,
  title,
  lede,
  children,
}: {
  id: string
  index: string
  title: string
  lede?: string
  children: ReactNode
}) {
  return (
    <section className="spec-section" id={id} aria-labelledby={`${id}-heading`}>
      <header className="spec-section__head">
        <h2 id={`${id}-heading`}>
          <span className="spec-section__index" aria-hidden="true">
            {index}
          </span>
          {title}
        </h2>
        {lede ? <p className="spec-section__lede">{lede}</p> : null}
      </header>
      {children}
    </section>
  )
}

function ControlGroup({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string
  name: string
  options: readonly { readonly key: string; readonly label: string }[]
  value: string
  onChange: (key: string) => void
}) {
  return (
    <fieldset className="control">
      <legend>{legend}</legend>
      <div className="control__options">
        {options.map((option) => (
          <label className="control__option" key={option.key}>
            <input
              type="radio"
              name={name}
              value={option.key}
              checked={value === option.key}
              onChange={() => onChange(option.key)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function readEmbedReport(frame: HTMLIFrameElement | null): string | null {
  const doc = frame?.contentDocument
  if (!doc) return null
  const output = doc.querySelector('[data-report]')
  const text = output?.textContent?.trim()
  return text && text !== 'pending' ? text : null
}

/* Turn the embed's JSON report into one readable line. */
function formatEmbedReport(text: string | undefined): string {
  if (!text) return 'awaiting embed…'
  try {
    const parsed = JSON.parse(text) as {
      viewport?: number
      container?: number
      fontSize?: number
      ratio?: number
      overflow?: boolean
      faceLoaded?: boolean
      kind?: string
    }
    if (parsed.viewport === undefined || parsed.ratio === undefined) return text
    return [
      `${parsed.viewport}px viewport`,
      `${(parsed.container ?? 0).toFixed(1)}px container`,
      `font-size ${(parsed.fontSize ?? 0).toFixed(1)}px`,
      `lockup ${(parsed.ratio * 100).toFixed(2)}%`,
      parsed.overflow ? 'horizontal overflow' : 'no overflow',
      parsed.faceLoaded ? 'face loaded' : 'face NOT loaded',
    ].join(' · ')
  } catch {
    return text
  }
}

/*
 * Evidence for what the browser actually resolves at the reference weight.
 * The advances of the requested weight are compared with the Arial and
 * Arial Black faces so the report names the real face instead of guessing
 * that a synthetic bold is in use.
 */
function describeReferenceWeights(): string {
  const evidence = weightEvidence(REFERENCE_DISPLAY.family)
  const bold = evidence.widths.find((entry) => entry.weight === 700)
  const top = evidence.widths.find((entry) => entry.weight === 1000)
  const boldWidth = bold ? bold.width.toFixed(1) : '—'
  const topWidth = top ? top.width.toFixed(1) : '—'

  const blackWidth = advanceWidth(
    { family: '"Arial Black"', weight: 400, style: 'normal' },
    100,
    WORDMARK,
  )
  const blackMatch = top !== undefined && Math.abs(top.width - blackWidth) < 0.05

  return (
    `weight 700 → ${boldWidth}px, weight 1000 → ${topWidth}px (per 100px, “${WORDMARK}”); ` +
    (blackMatch
      ? `the 1000 request matches Arial Black (${blackWidth.toFixed(1)}px), so the reference renders a genuine black face`
      : 'the 1000 request does not match Arial Black, so synthesis is present')
  )
}

export function TypographySpecimen() {
  const fontsReady = useFontsReady()
  const [controls, setControls] = useState<Controls>(DEFAULT_CONTROLS)
  const [heroWidth, setHeroWidth] = useState(1440)
  const [reference, setReference] = useState<ReferenceHero | null>(null)
  const [referenceFailed, setReferenceFailed] = useState(false)
  const [rows, setRows] = useState<Record<string, LockupMeasurement>>({})
  const [sizes, setSizes] = useState<Record<string, number>>({})
  const [embedReports, setEmbedReports] = useState<Record<string, string>>({})

  const referenceFrameRef = useRef<HTMLIFrameElement>(null)
  const wordmarkSectionRef = useRef<HTMLDivElement>(null)
  const embedFramesRef = useRef<Map<string, HTMLIFrameElement>>(new Map())

  const displayCandidate =
    DISPLAY_CANDIDATES.find((candidate) => candidate.key === controls.display) ??
    DISPLAY_CANDIDATES.find((candidate) => candidate.key === 'reference')

  const calibrationFor = useCallback(
    (candidate: DisplayCandidate, mode: ParamMode): Calibration => {
      const target = reference
        ? {
            widthRatio: reference.glyphRatio,
            capRatioOfSite: reference.capHeightPx / (reference.siteWidth || 1),
            trackingEm: REFERENCE_DISPLAY.trackingEm,
            lineHeight: REFERENCE_DISPLAY.lineHeight,
            glyphCount: REFERENCE_DISPLAY.glyphCount,
          }
        : FALLBACK_TARGET
      return calibrateWordmark(candidate.typeface, target, mode)
    },
    [reference],
  )

  /* ---------------------------------------------------- reference frame */

  const refreshReference = useCallback(() => {
    const measured = readReferenceHero(referenceFrameRef.current)
    if (measured && measured.siteWidth > 0) {
      setReference(measured)
      setReferenceFailed(false)
    }
  }, [])

  const handleReferenceLoad = useCallback(() => {
    const measured = readReferenceHero(referenceFrameRef.current)
    if (measured && measured.siteWidth > 0) {
      setReference(measured)
      setReferenceFailed(false)
    } else {
      setReferenceFailed(true)
    }
  }, [])

  useEffect(() => {
    refreshReference()
    const onResize = (): void => refreshReference()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [refreshReference])

  /* The reference frame reflows when the comparison width changes. */
  useEffect(() => {
    let frame = 0
    frame = requestAnimationFrame(() => refreshReference())
    return () => {
      if (frame !== 0) cancelAnimationFrame(frame)
    }
  }, [heroWidth, refreshReference])

  /* ------------------------------------------------------- wordmark rows */

  useEffect(() => {
    if (!fontsReady) return

    let frame = 0
    const run = (): void => {
      const root = wordmarkSectionRef.current
      if (!root) return
      const next: Record<string, LockupMeasurement> = {}
      for (const stage of Array.from(root.querySelectorAll<HTMLElement>('.wm-stage'))) {
        const key = stage.dataset.candidate
        const candidate = DISPLAY_CANDIDATES.find((entry) => entry.key === key)
        if (!candidate) continue
        const measured = measureLockup(stage.querySelector('.wm-lockup'), stage, candidate.typeface)
        if (measured) next[candidate.key] = measured
      }
      setRows(next)
    }

    run()
    const onResize = (): void => {
      if (frame !== 0) cancelAnimationFrame(frame)
      frame = requestAnimationFrame(run)
    }
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      if (frame !== 0) cancelAnimationFrame(frame)
    }
  }, [fontsReady, controls.params, reference])

  /* -------------------------------------------------------- font loading */

  const faces: ReturnType<typeof fontFaceRows> = fontsReady ? fontFaceRows() : []
  const monoMatch = fontsReady ? genericMonoMatch() : '—'
  const arialEvidence = fontsReady ? describeReferenceWeights() : '—'

  useEffect(() => {
    let cancelled = false
    const load = async (): Promise<void> => {
      const entries = await Promise.all(
        FONT_ASSETS.map(async (asset) => {
          const bytes = await assetBytes(`${asset.dir}/${asset.file}`)
          return [asset.file, bytes] as const
        }),
      )
      if (cancelled) return
      const next: Record<string, number> = {}
      for (const [file, bytes] of entries) {
        if (bytes !== null) next[file] = bytes
      }
      setSizes(next)
    }
    void load()
    return () => {
      cancelled = true
    }
  }, [])

  /* -------------------------------------------------------- embed reports */

  useEffect(() => {
    if (!fontsReady) return
    let attempts = 0
    const id = window.setInterval(() => {
      attempts += 1
      const next: Record<string, string> = {}
      embedFramesRef.current.forEach((frame, key) => {
        const report = readEmbedReport(frame)
        if (report) next[key] = report
      })
      setEmbedReports((prev) => {
        let changed = false
        const merged = { ...prev }
        for (const [key, value] of Object.entries(next)) {
          if (merged[key] !== value) {
            merged[key] = value
            changed = true
          }
        }
        return changed ? merged : prev
      })
      if (attempts > 40) window.clearInterval(id)
    }, 400)
    return () => window.clearInterval(id)
  }, [fontsReady, controls])

  /* -------------------------------------------------------------- derived */

  const selectedCalibration = displayCandidate ? calibrationFor(displayCandidate, controls.params) : null
  const referenceRatio = reference?.glyphRatio ?? FALLBACK_TARGET.widthRatio
  const selectedHeroUrl = buildEmbedUrl('hero', controls, selectedCalibration)
  const selectedHeroReport = embedReports['hero-study']

  return (
    <div className="spec">
      <header className="spec-header">
        <p className="spec-header__mark">
          UNFORM<span className="spec-dot">.</span>
        </p>
        <div className="spec-header__text">
          <h1>Typography specimen — UNF-004A</h1>
          <p>
            Development-only comparison against the approved V1.1 and V1.1+ references. Nothing on
            this page is production typography, and no recommendation here is approved until the
            owner signs it off.
          </p>
        </div>
        <dl className="spec-header__meta">
          <div>
            <dt>Reference</dt>
            <dd>references/UNFORM-v1.1-plus-hero.html + UNFORM-prototype-v1.1.html</dd>
          </div>
          <div>
            <dt>Palette</dt>
            <dd>Royal Blue #191970 · Nitro Orange #FB5607 · Whiteout #E9ECEF</dd>
          </div>
          <div>
            <dt>Fonts loaded</dt>
            <dd>{fontsReady ? 'confirmed via document.fonts' : 'loading…'}</dd>
          </div>
        </dl>
        <nav className="spec-index" aria-label="Specimen sections">
          {SECTION_LINKS.map(([id, label]) => (
            <a href={`#${id}`} key={id}>
              {label}
            </a>
          ))}
        </nav>
      </header>

      <div className="controls" role="group" aria-label="Specimen controls">
        <ControlGroup
          legend="Display candidate (sections F and G)"
          name="display"
          value={controls.display}
          options={DISPLAY_CANDIDATES.map((candidate) => ({
            key: candidate.key,
            label: candidate.short,
          }))}
          onChange={(key) => setControls((prev) => ({ ...prev, display: key as DisplayKey }))}
        />
        <ControlGroup
          legend="Wordmark parameters"
          name="params"
          value={controls.params}
          options={PARAM_MODES.map((mode) => ({ key: mode.key, label: mode.label }))}
          onChange={(key) => setControls((prev) => ({ ...prev, params: key as ParamMode }))}
        />
        <ControlGroup
          legend="Supporting stack (sections F and G)"
          name="support"
          value={controls.support}
          options={SUPPORTING_STACKS.map((stack) => ({ key: stack.key, label: stack.label }))}
          onChange={(key) => setControls((prev) => ({ ...prev, support: key as SupportingKey }))}
        />
        <p className="controls__note">
          {PARAM_MODES.find((mode) => mode.key === controls.params)?.detail}
        </p>
      </div>

      {/* ---------------------------------------------------------- A */}
      <Section
        id="wordmark"
        index="A"
        title="Wordmark comparison"
        lede={`Identical CSS parameters expose real metric differences; the calibrated modes solve font size and tracking only. Target: the approved reference lockup at ${referenceRatio.toFixed(4)} of container width.`}
      >
        <div className="wm-grid" ref={wordmarkSectionRef}>
          {DISPLAY_CANDIDATES.map((candidate) => {
            const calibration = calibrationFor(candidate, controls.params)
            const measured = rows[candidate.key]
            const delta = measured ? measured.ratio - referenceRatio : null
            return (
              <article className="wm-panel" key={candidate.key}>
                <header className="wm-panel__head">
                  <h3>{candidate.label}</h3>
                  <p>{candidate.note}</p>
                </header>
                <div
                  className="wm-stage"
                  data-candidate={candidate.key}
                  style={{ '--wm-scale': String(calibration.scale) } as CSSProperties}
                >
                  <span
                    className="wm-lockup"
                    style={{
                      fontFamily: candidate.typeface.family,
                      fontWeight: candidate.typeface.weight,
                      letterSpacing: `${calibration.trackingEm}em`,
                      lineHeight: calibration.lineHeight,
                    }}
                  >
                    {WORDMARK.split('').map((glyph, index) => (
                      <span
                        className={glyph === '.' ? 'wm-glyph wm-dot' : 'wm-glyph'}
                        key={`${glyph}-${index}`}
                      >
                        {glyph}
                      </span>
                    ))}
                  </span>
                </div>
                <dl className="readout">
                  <div>
                    <dt>Font size</dt>
                    <dd>{measured ? `${measured.fontSizePx.toFixed(1)} px` : '—'}</dd>
                  </div>
                  <div>
                    <dt>Tracking</dt>
                    <dd>{`${calibration.trackingEm.toFixed(4)} em`}</dd>
                  </div>
                  <div>
                    <dt>Line height</dt>
                    <dd>{calibration.lineHeight.toFixed(3)}</dd>
                  </div>
                  <div>
                    <dt>Lockup width</dt>
                    <dd>{measured ? `${measured.widthPx.toFixed(1)} px` : '—'}</dd>
                  </div>
                  <div>
                    <dt>Width ratio</dt>
                    <dd>{measured ? `${(measured.ratio * 100).toFixed(2)} %` : '—'}</dd>
                  </div>
                  <div>
                    <dt>Δ vs reference</dt>
                    <dd>
                      {delta === null
                        ? '—'
                        : `${delta >= 0 ? '+' : ''}${(delta * 100).toFixed(2)} pts`}
                    </dd>
                  </div>
                  <div>
                    <dt>Cap height</dt>
                    <dd>{measured ? `${measured.capHeightPx.toFixed(1)} px` : '—'}</dd>
                  </div>
                  <div>
                    <dt>Face loaded</dt>
                    <dd>{fontsReady ? (familyAvailable(candidate.typeface.family, candidate.typeface.weight) ? 'yes' : 'no') : '—'}</dd>
                  </div>
                </dl>
              </article>
            )
          })}
        </div>

        <div className="table-wrap">
          <table className="spec-table">
            <caption>Approved reference, measured live from the reference document</caption>
            <tbody>
              <tr>
                <th scope="row">Viewport / container</th>
                <td>
                  {reference
                    ? `${reference.viewportWidth} px viewport · ${reference.siteWidth.toFixed(1)} px container`
                    : referenceFailed
                      ? 'reference frame unavailable — documented fallback in use'
                      : 'reading reference frame…'}
                </td>
              </tr>
              <tr>
                <th scope="row">Declared family / weight</th>
                <td>
                  {reference
                    ? `${reference.computedFamily} · weight ${reference.computedWeight}`
                    : `${REFERENCE_DISPLAY.family} · weight ${REFERENCE_DISPLAY.weight}`}
                </td>
              </tr>
              <tr>
                <th scope="row">Resolved face evidence</th>
                <td>{arialEvidence}</td>
              </tr>
              <tr>
                <th scope="row">Font size</th>
                <td>{reference ? `${reference.fontSizePx.toFixed(1)} px` : '—'}</td>
              </tr>
              <tr>
                <th scope="row">Letter spacing / line height</th>
                <td>
                  {reference
                    ? `${reference.computedLetterSpacing} / ${reference.computedLineHeight}`
                    : `${REFERENCE_DISPLAY.trackingEm} em / ${REFERENCE_DISPLAY.lineHeight}`}
                </td>
              </tr>
              <tr>
                <th scope="row">Wordmark text width</th>
                <td>{reference ? `${reference.glyphWidth.toFixed(1)} px` : '—'}</td>
              </tr>
              <tr>
                <th scope="row">Width ratio</th>
                <td>{`${(referenceRatio * 100).toFixed(2)} % of container`}</td>
              </tr>
              <tr>
                <th scope="row">Cap height / line box</th>
                <td>
                  {reference
                    ? `${reference.capHeightPx.toFixed(1)} px / ${reference.lineBoxPx.toFixed(1)} px`
                    : '—'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      {/* ---------------------------------------------------------- B */}
      <Section
        id="display"
        index="B"
        title="Monumental display"
        lede="Approved copy at the reference declarations. Each block uses the same size, tracking and line height as the prototype; only the family and its true weight change."
      >
        {DISPLAY_SPECS.map((spec) => (
          <div className="display-spec" key={spec.label}>
            <p className="display-spec__label">
              {spec.label} — {spec.size} · {spec.weight} · {spec.tracking} · line-height{' '}
              {spec.lineHeight}
            </p>
            <div className="display-spec__rows">
              {EDITORIAL_CANDIDATES.map((candidate) => (
                <div className="display-row" key={candidate.key}>
                  <p className="display-row__label">{candidate.label}</p>
                  <div
                    className="type-stage"
                    style={{
                      fontFamily: candidate.typeface.family,
                      fontWeight: candidate.typeface.weight,
                      fontSize: spec.size,
                      letterSpacing: spec.tracking,
                      lineHeight: spec.lineHeight,
                    }}
                  >
                    {spec.lines.map((line, index) => (
                      <span className="type-line" key={line}>
                        {index > 0 ? <br /> : null}
                        {line === 'WE REDEFINE IT.' ? (
                          <span className="type-underline">{line}</span>
                        ) : (
                          line
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </Section>

      {/* ---------------------------------------------------------- C */}
      <Section
        id="kinetic"
        index="C"
        title="Kinetic accent"
        lede="IN MOTION. at the V1.1 campaign declaration. The italic is evaluated as a selective accent only; Archivo Black has no italic and synthetic oblique stays prohibited."
      >
        <div className="kinetic-grid">
          {[
            {
              key: 'reference',
              label: 'Arial italic — reference declaration',
              family: 'Arial, Helvetica, sans-serif',
              weight: 1000,
              style: 'italic' as const,
              note: 'font-style: italic on Arial resolves to Arial Italic.',
            },
            {
              key: 'archivo-italic',
              label: 'Archivo 900 Italic',
              family: 'Archivo, Arial, sans-serif',
              weight: 900,
              style: 'italic' as const,
              note: 'True italic from the Archivo variable italic file.',
            },
            {
              key: 'archivo-black',
              label: 'Archivo Black 400 — no italic',
              family: '"Archivo Black", Arial, sans-serif',
              weight: 400,
              style: 'normal' as const,
              note: 'Shown upright: Archivo Black ships no italic face.',
            },
          ].map((candidate) => (
            <article className="kinetic-panel" key={candidate.key}>
              <header>
                <h3>{candidate.label}</h3>
                <p>{candidate.note}</p>
              </header>
              <div
                className="type-stage kinetic-stage"
                style={{
                  fontFamily: candidate.family,
                  fontWeight: candidate.weight,
                  fontStyle: candidate.style,
                  fontSize: 'clamp(50px, 15cqw, 115px)',
                  letterSpacing: '-0.09em',
                  lineHeight: 0.77,
                }}
              >
                IN
                <br />
                <span className="kinetic-accent">MOTION.</span>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* ---------------------------------------------------------- D */}
      <Section
        id="body"
        index="D"
        title="Body copy"
        lede="The approved supporting sentence at the reference measure, then at 16px for a legibility check."
      >
        <div className="body-grid">
          {BODY_CANDIDATES.map((candidate) => (
            <article className="body-panel" key={candidate.key}>
              <header>
                <h3>{candidate.label}</h3>
                <p>{candidate.note}</p>
              </header>
              <div
                className="type-stage body-stage"
                style={{
                  fontFamily: candidate.typeface.family,
                  fontWeight: candidate.typeface.weight,
                }}
              >
                <p className="body-reference-size">{BODY_COPY}</p>
                <p className="body-16">{BODY_COPY}</p>
              </div>
              <dl className="readout">
                <div>
                  <dt>Reference size</dt>
                  <dd>clamp(12px, 1.2cqw, 17px) · line-height 1.5 · max 310px</dd>
                </div>
                <div>
                  <dt>x-height @100px</dt>
                  <dd>{`${xHeight(candidate.typeface, 100).toFixed(1)} px`}</dd>
                </div>
                <div>
                  <dt>Cap height @100px</dt>
                  <dd>{`${capHeight(candidate.typeface, 100).toFixed(1)} px`}</dd>
                </div>
                <div>
                  <dt>Sentence width @17px</dt>
                  <dd>{`${advanceWidth(candidate.typeface, 17, BODY_COPY).toFixed(1)} px`}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </Section>

      {/* ---------------------------------------------------------- E */}
      <Section
        id="metadata"
        index="E"
        title="Navigation and metadata"
        lede="The prototype declares the bare `monospace` keyword. IBM Plex Mono is compared at 400 and 500 with the same labels, sizes and tracking."
      >
        <div className="mono-grid">
          {MONO_CANDIDATES.map((candidate) => (
            <article className="mono-panel" key={candidate.key}>
              <header>
                <h3>{candidate.label}</h3>
                <p>{candidate.note}</p>
              </header>
              <ul className="mono-list" style={{ fontFamily: candidate.family, fontWeight: candidate.weight }}>
                {MONO_LABELS.map((label) => (
                  <li key={label}>{label}</li>
                ))}
              </ul>
              <dl className="readout">
                <div>
                  <dt>Navigation</dt>
                  <dd>10px · line-height normal</dd>
                </div>
                <div>
                  <dt>Micro label</dt>
                  <dd>10px / 1.5 · letter-spacing 0.04em</dd>
                </div>
                <div>
                  <dt>Advance @100px</dt>
                  <dd>{`${advanceWidth({ family: candidate.family, weight: candidate.weight, style: 'normal' }, 100, '0123456789').toFixed(1)} px`}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
        <div className="table-wrap">
          <table className="spec-table">
            <caption>Generic monospace resolution and family availability</caption>
            <tbody>
              <tr>
                <th scope="row">`monospace` resolves to</th>
                <td>{monoMatch}</td>
              </tr>
              <tr>
                <th scope="row">IBM Plex Mono loaded</th>
                <td>{fontsReady ? String(familyAvailable('"IBM Plex Mono"', 400)) : '—'}</td>
              </tr>
              <tr>
                <th scope="row">Archivo loaded</th>
                <td>{fontsReady ? String(familyAvailable('Archivo', 900)) : '—'}</td>
              </tr>
              <tr>
                <th scope="row">Archivo Black loaded</th>
                <td>{fontsReady ? String(familyAvailable('"Archivo Black"', 400)) : '—'}</td>
              </tr>
              <tr>
                <th scope="row">Space Grotesk loaded</th>
                <td>{fontsReady ? String(familyAvailable('"Space Grotesk"', 400)) : '—'}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      {/* ---------------------------------------------------------- F */}
      <Section
        id="hero"
        index="F"
        title="Hero context comparison"
        lede="The approved V1.1+ composition above, the candidate study below, both at the same container width. Artwork, layout, palette, copy and CTA placement are unchanged; only typography variables differ."
      >
        <div className="width-picker" role="group" aria-label="Comparison width">
          {RESPONSIVE_WIDTHS.map((entry) => (
            <label className="control__option" key={entry.width}>
              <input
                type="radio"
                name="hero-width"
                value={entry.width}
                checked={heroWidth === entry.width}
                onChange={() => setHeroWidth(entry.width)}
              />
              <span>{entry.width} px</span>
            </label>
          ))}
        </div>

        <figure className="frame-figure">
          <figcaption>
            Approved reference — references/UNFORM-v1.1-plus-hero.html at {heroWidth} px, unmodified
          </figcaption>
          <ScaledFrame
            src="/references/UNFORM-v1.1-plus-hero.html"
            title="Approved V1.1+ hero reference"
            width={heroWidth}
            height={900}
            onLoad={handleReferenceLoad}
            onFrame={(node) => {
              referenceFrameRef.current = node
            }}
          />
        </figure>

        <figure className="frame-figure">
          <figcaption>
            Candidate study — {displayCandidate?.label ?? 'reference'} ·{' '}
            {PARAM_MODES.find((mode) => mode.key === controls.params)?.label} ·{' '}
            {SUPPORTING_STACKS.find((stack) => stack.key === controls.support)?.label}
          </figcaption>
          <ScaledFrame
            src={selectedHeroUrl}
            title="Candidate hero typography study"
            width={heroWidth}
            height={900}
            onFrame={(node) => {
              if (node) embedFramesRef.current.set('hero-study', node)
              else embedFramesRef.current.delete('hero-study')
            }}
          />
          <dl className="readout readout--inline">
            <div>
              <dt>Scale</dt>
              <dd>{selectedCalibration ? selectedCalibration.scale.toFixed(4) : '—'}</dd>
            </div>
            <div>
              <dt>Tracking</dt>
              <dd>{selectedCalibration ? `${selectedCalibration.trackingEm.toFixed(4)} em` : '—'}</dd>
            </div>
            <div>
              <dt>Report</dt>
              <dd className="readout__mono">{formatEmbedReport(selectedHeroReport)}</dd>
            </div>
          </dl>
        </figure>
      </Section>

      {/* ---------------------------------------------------------- G */}
      <Section
        id="responsive"
        index="G"
        title="Responsive sweep"
        lede="Same specimen, same candidate, five container widths. These are same-origin iframes with their own layout viewport — not device emulation."
      >
        <div className="sweep">
          {RESPONSIVE_WIDTHS.map((entry) => (
            <figure className="sweep__item" key={entry.width}>
              <figcaption>{entry.label}</figcaption>
              <ScaledFrame
                src={buildEmbedUrl('wordmark', controls, selectedCalibration, entry.width)}
                title={`Specimen at ${entry.width} pixels`}
                width={entry.width}
                height={360}
                onFrame={(node) => {
                  if (node) embedFramesRef.current.set(`w-${entry.width}`, node)
                  else embedFramesRef.current.delete(`w-${entry.width}`)
                }}
              />
              <p className="sweep__report">
                {formatEmbedReport(embedReports[`w-${entry.width}`])}
              </p>
            </figure>
          ))}
        </div>
      </Section>

      {/* ---------------------------------------------------------- H */}
      <Section
        id="loading"
        index="H"
        title="Font loading evidence"
        lede={FONT_SOURCE_NOTE}
      >
        <div className="table-wrap">
          <table className="spec-table">
            <caption>document.fonts faces in this document</caption>
            <thead>
              <tr>
                <th scope="col">Family</th>
                <th scope="col">Weight</th>
                <th scope="col">Style</th>
                <th scope="col">Status</th>
                <th scope="col">Source</th>
              </tr>
            </thead>
            <tbody>
              {faces.length === 0 ? (
                <tr>
                  <td colSpan={5}>{fontsReady ? 'no faces registered' : 'reading…'}</td>
                </tr>
              ) : (
                faces.map((face, index) => (
                  <tr key={`${face.family}-${face.weight}-${face.style}-${index}`}>
                    <td>{face.family}</td>
                    <td>{face.weight}</td>
                    <td>{face.style}</td>
                    <td>{face.status}</td>
                    <td className="spec-table__path">{face.source}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="table-wrap">
          <table className="spec-table">
            <caption>Candidate assets, byte sizes over HTTP</caption>
            <thead>
              <tr>
                <th scope="col">File</th>
                <th scope="col">Role</th>
                <th scope="col">Bytes</th>
              </tr>
            </thead>
            <tbody>
              {FONT_ASSETS.map((asset) => {
                const bytes = sizes[asset.file]
                return (
                  <tr key={asset.file}>
                    <td className="spec-table__path">{asset.file}</td>
                    <td>{asset.role}</td>
                    <td>{bytes === undefined ? '—' : bytes.toLocaleString()}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Section>

      <footer className="spec-footer">
        <p>
          Development specimen only. Production App, motion modules, design tokens and typography
          declarations are untouched, and no candidate font is referenced from <code>src/</code>.
        </p>
      </footer>
    </div>
  )
}

function buildEmbedUrl(
  kind: 'wordmark' | 'hero',
  controls: Controls,
  calibration: Calibration | null,
  width?: number,
): string {
  const params = new URLSearchParams()
  params.set('embed', kind)
  params.set('display', controls.display)
  params.set('params', controls.params)
  params.set('support', controls.support)
  if (calibration) {
    params.set('scale', calibration.scale.toFixed(6))
    params.set('tracking', calibration.trackingEm.toFixed(6))
    params.set('lh', calibration.lineHeight.toFixed(6))
  }
  if (width !== undefined) params.set('w', String(width))
  return `/typography-dev.html?${params.toString()}`
}
