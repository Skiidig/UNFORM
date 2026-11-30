import type { JSX } from 'react'
import type { ProjectSlug } from '../../content/projects'
import './artwork.css'

/*
 * Declarative project artwork — UNF-007A.
 *
 * The approved V4.1-R2 reference draws these three covers by injecting SVG
 * template strings at runtime. Production re-expresses the same geometry as
 * declarative React markup so the covers exist in the document from first
 * paint and need no scripting: no `dangerouslySetInnerHTML`, no string
 * concatenation, no artwork generated after mount.
 *
 * What changed and what did not:
 *
 *   - Geometry, composition, numbering and label copy are the reference values.
 *   - Palette comes from the three approved tokens through classes in
 *     `artwork.css`; no hex literal appears in the markup.
 *   - Type comes from the approved families and weights through classes. The
 *     reference's inline `font-family`/`font-style`/`font-weight` attributes are
 *     replaced by `.art__type--display`, `.art__type--editorial`, and
 *     `.art__type--italic` so the covers cannot drift from the shipped faces.
 *   - `font-size` and `letter-spacing` stay as geometry attributes because they
 *     describe the artwork's scale inside an 800x600 viewBox, not running text.
 *
 * The SVGs are decorative: every cover sits inside a link that carries the
 * accessible name, so the artwork is hidden from assistive technology exactly
 * as it is in the reference.
 */

const VIEW_BOX = '0 0 800 600'

/** Reference rounding helper: two decimals, used for bar opacity values. */
function round(value: number, digits: number): number {
  const factor = 10 ** digits
  return Math.round(value * factor) / factor
}

function InMotionCover() {
  const lines = Array.from({ length: 12 }, (_, index) => (
    <path key={index} d={`M${230 + index * 46} 0 L${10 + index * 46} 600`} />
  ))

  return (
    <svg
      className="art"
      viewBox={VIEW_BOX}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="800" height="600" className="art__fill-ink" />
      <path d="M600 0H800L360 600H190Z" className="art__fill-accent" />

      <g className="art__stroke-paper" fill="none" strokeWidth={1} opacity={0.34}>
        {lines}
      </g>

      <rect
        x="24"
        y="24"
        width="48"
        height="48"
        fill="none"
        strokeWidth={2}
        className="art__stroke-paper"
      />

      <text
        x="32"
        y="210"
        className="art__type art__type--display art__fill-paper"
        fontSize={122}
        letterSpacing={-8}
      >
        IN
      </text>
      <text
        x="24"
        y="318"
        className="art__type art__type--italic art__fill-paper"
        fontSize={102}
        letterSpacing={-6}
      >
        MOTION.
      </text>

      <rect x="24" y="486" width="126" height="2" className="art__fill-accent" />

      <text
        x="24"
        y="516"
        className="art__type art__type--mono art__fill-paper"
        fontSize={11}
        letterSpacing={1}
      >
        UNFORM ORIGINALS / 001
      </text>
      <text
        x="24"
        y="540"
        className="art__type art__type--mono art__fill-paper"
        fontSize={11}
        letterSpacing={1}
      >
        FORM / ENERGY / TRANSFORMATION
      </text>
    </svg>
  )
}

function CounterformCover() {
  const squares = Array.from({ length: 14 }, (_, index) => {
    const size = 320 - index * 18
    const strokeClass = index % 3 === 0 ? 'art__stroke-accent' : 'art__stroke-ink'

    return (
      <rect
        key={index}
        x={-size / 2}
        y={-size / 2}
        width={size}
        height={size}
        fill="none"
        strokeWidth={3}
        transform={`rotate(${index * 11})`}
        className={strokeClass}
      />
    )
  })

  return (
    <svg
      className="art"
      viewBox={VIEW_BOX}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="800" height="600" className="art__fill-paper" />

      <g transform="translate(566 300)">{squares}</g>

      <rect x="24" y="48" width="286" height="252" className="art__fill-ink" />

      <text
        x="44"
        y="120"
        className="art__type art__type--editorial art__fill-paper"
        fontSize={44}
        letterSpacing={-2}
      >
        NEGATIVE
      </text>
      <text
        x="44"
        y="172"
        className="art__type art__type--editorial art__fill-paper"
        fontSize={44}
        letterSpacing={-2}
      >
        SPACE.
      </text>

      <path d="M44 210H286" strokeWidth={2} className="art__stroke-accent" />

      <rect x="0" y="448" width="800" height="152" className="art__fill-ink" />

      <text
        x="24"
        y="512"
        className="art__type art__type--display art__fill-paper"
        fontSize={66}
        letterSpacing={-5}
      >
        COUNTERFORM.
      </text>
      <text
        x="24"
        y="550"
        className="art__type art__type--mono art__fill-accent"
        fontSize={11}
        letterSpacing={1}
      >
        VISUAL IDENTITY / 002
      </text>
      <text
        x="776"
        y="36"
        textAnchor="end"
        className="art__type art__type--mono art__fill-ink"
        fontSize={10}
        letterSpacing={1}
      >
        FIGURE / GROUND
      </text>
    </svg>
  )
}

function NoiseCover() {
  const bars = Array.from({ length: 34 }, (_, index) => {
    const height = 96 + Math.abs(Math.sin(index * 1.7)) * 330

    return (
      <rect
        key={index}
        x={index * 24}
        y={600 - height}
        width={6 + (index % 3) * 5}
        height={height}
        opacity={round(0.14 + Math.abs(Math.sin(index)) * 0.38, 2)}
        transform="skewX(-10)"
        className="art__fill-ink"
      />
    )
  })

  return (
    <svg
      className="art"
      viewBox={VIEW_BOX}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="800" height="600" className="art__fill-accent" />

      <g>{bars}</g>

      <g className="art__stroke-ink" strokeWidth={1} opacity={0.6}>
        <path d="M470 50H780M470 64H780M470 78H780M470 92H780M470 106H780M470 120H780M470 134H780M470 148H780" />
      </g>

      <rect x="0" y="354" width="800" height="206" className="art__fill-accent" />
      <path d="M0 354H800" strokeWidth={2} className="art__stroke-ink" />

      <text
        x="24"
        y="484"
        className="art__type art__type--display art__fill-ink"
        fontSize={166}
        letterSpacing={-13}
      >
        NOISE.
      </text>
      <text
        x="24"
        y="530"
        className="art__type art__type--mono art__fill-ink"
        fontSize={11}
        letterSpacing={1}
      >
        ART DIRECTION / 003
      </text>
      <text
        x="776"
        y="530"
        textAnchor="end"
        className="art__type art__type--mono art__fill-ink"
        fontSize={10}
        letterSpacing={1}
      >
        INTERFERENCE STUDY
      </text>

      <rect
        x="552"
        y="54"
        width="226"
        height="226"
        fill="none"
        strokeWidth={2}
        className="art__stroke-ink"
      />
    </svg>
  )
}

const COVERS: Record<ProjectSlug, () => JSX.Element> = {
  'in-motion': InMotionCover,
  counterform: CounterformCover,
  noise: NoiseCover,
}

export function ProjectArtwork({ slug }: { readonly slug: ProjectSlug }) {
  const Cover = COVERS[slug]

  return <Cover />
}
