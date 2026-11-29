import {
  BODY_COPY,
  META_LINES,
  NAV_LABELS,
  TAGLINE_LINES,
  WORDMARK,
  type DisplayCandidate,
  type SupportingKey,
} from './specimenData'
import type { Calibration } from './measure'

/*
 * Static composition study of the approved V1.1+ hero.
 *
 * Geometry, layout proportions, palette, artwork construction and copy are
 * transcribed from references/UNFORM-v1.1-plus-hero.html. Only typography
 * related properties are driven by variables so font candidates can be
 * compared inside the approved composition. Nothing here is a production
 * component and nothing here animates.
 */

type Frame = {
  readonly width: number
  readonly height: number
  readonly angle: number
  readonly accent: boolean
}

const FRAMES: readonly Frame[] = Array.from({ length: 19 }, (_, index) => ({
  width: 535 - 14 * index,
  height: 324 - 8 * index,
  angle: -19 + 7.2 * index,
  accent: index % 6 === 0,
}))

export type HeroTypeStudyProps = {
  readonly display: DisplayCandidate
  readonly calibration: Calibration
  readonly supporting: SupportingKey
}

const SUPPORT = {
  reference: {
    taglineFamily: 'Arial, Helvetica, sans-serif',
    taglineWeight: 900,
    bodyFamily: 'Arial, Helvetica, sans-serif',
    monoFamily: 'monospace',
  },
  candidate: {
    taglineFamily: 'Archivo, Arial, sans-serif',
    taglineWeight: 900,
    bodyFamily: '"Space Grotesk", Arial, sans-serif',
    monoFamily: '"IBM Plex Mono", monospace',
  },
} as const

export function HeroTypeStudy({ display, calibration, supporting }: HeroTypeStudyProps) {
  const stack = SUPPORT[supporting]

  const variables: Record<string, string> = {
    '--study-display': display.typeface.family,
    '--study-display-weight': String(display.typeface.weight),
    '--study-wm-scale': String(calibration.scale),
    '--study-wm-tracking': `${calibration.trackingEm}em`,
    '--study-wm-lh': String(calibration.lineHeight),
    '--study-tagline-family': stack.taglineFamily,
    '--study-tagline-weight': String(stack.taglineWeight),
    '--study-body-family': stack.bodyFamily,
    '--study-mono-family': stack.monoFamily,
  }

  return (
    <div className="study-site" data-study-root data-stage style={variables}>
      <nav className="study-nav">
        <span className="study-logo">
          UNFORM<span className="study-accent">.</span>
        </span>
        <span className="study-navlinks">
          {NAV_LABELS.slice(0, 3).map((label) => (
            <span className="study-navlink" key={label}>
              {label}
            </span>
          ))}
          <span className="study-contact">{NAV_LABELS[3]}</span>
        </span>
      </nav>

      <section className="study-hero">
        <div className="study-topline">
          <span className="study-micro">
            {META_LINES[0][0]}
            <br />
            {META_LINES[0][1]}
          </span>
          <span className="study-micro study-micro--right">
            {META_LINES[1][0]}
            <br />
            {META_LINES[1][1]}
          </span>
        </div>

        <div className="study-object" aria-hidden="true">
          <svg viewBox="0 0 720 650" preserveAspectRatio="xMaxYMid meet" focusable="false">
            <g transform="translate(475 300)">
              {FRAMES.map((frame, index) => (
                <rect
                  key={index}
                  className="study-frame"
                  x={-frame.width / 2}
                  y={-frame.height / 2}
                  width={frame.width}
                  height={frame.height}
                  fill="none"
                  stroke={frame.accent ? '#FB5607' : '#E9ECEF'}
                  strokeWidth={frame.accent ? 5.5 : 1.7}
                  opacity={frame.accent ? 1 : 0.86}
                  transform={`rotate(${frame.angle})`}
                />
              ))}
            </g>
          </svg>
        </div>

        <h1 className="study-wordmark" aria-label={WORDMARK}>
          <span className="study-wordmask" data-wordmark aria-hidden="true">
            {WORDMARK.split('').map((glyph, index) => (
              <span
                className={glyph === '.' ? 'study-glyph study-accent' : 'study-glyph'}
                key={`${glyph}-${index}`}
              >
                {glyph}
              </span>
            ))}
          </span>
        </h1>

        <div className="study-copy">
          <div>
            <h2 className="study-tagline">
              {TAGLINE_LINES[0]}
              <br />
              {TAGLINE_LINES[1]}
            </h2>
            <p className="study-body">{BODY_COPY}</p>
          </div>
          <span className="study-arrow" role="img" aria-label="Explore campaign">
            ↘
          </span>
        </div>

        <div className="study-foot study-micro">
          <span>{META_LINES[2][0]}</span>
          <span>{META_LINES[2][1]}</span>
        </div>
      </section>
    </div>
  )
}
