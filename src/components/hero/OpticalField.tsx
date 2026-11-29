/*
 * UNFORM signature artwork — Integrated Optical Field, Full Rectilinear,
 * Extended Vertical Presence.
 *
 * Geometry is the approved V1.1+ construction recorded in docs/HERO-SPEC.md
 * section 4.2: 19 sharp-corner frames, width 535 - 14i, height 324 - 8i,
 * rotation -19 + 7.2i degrees, accent on every sixth frame. The frames are
 * declarative markup, not runtime-injected DOM, so the resolved artwork exists
 * in the first paint and with scripting disabled.
 *
 * Presentation (stroke family, stroke width, opacity) lives in hero.css so the
 * colors stay token-owned. Geometry stays here.
 *
 * Structure exists so UNF-005B can move one channel per element:
 *
 *   .hero__field-scroll   scroll: group translate + scale
 *     .hero__frame-motion scroll: per-frame translate + rotation
 *       .hero__frame-open opening: per-frame translate + rotation + scale
 *         <rect>          resolved rotation only (approved frame angle)
 *
 * At rest no wrapper carries a transform and the rect carries only its approved
 * rotation, so this is byte-for-byte the UNF-005A resolved markup.
 */

const FRAME_COUNT = 19

type OpticalFrame = {
  readonly width: number
  readonly height: number
  readonly angle: number
  readonly accent: boolean
}

const FRAMES: readonly OpticalFrame[] = Array.from({ length: FRAME_COUNT }, (_, index) => ({
  width: 535 - 14 * index,
  height: 324 - 8 * index,
  // Two decimals is the precision of the approved frame table; the reference's
  // unrounded float expansion renders identically.
  angle: Number((-19 + 7.2 * index).toFixed(2)),
  accent: index % 6 === 0,
}))

export function OpticalField() {
  return (
    <div className="hero__field">
      <svg
        className="hero__field-svg"
        viewBox="0 0 720 650"
        preserveAspectRatio="xMaxYMid meet"
        aria-hidden="true"
        focusable="false"
      >
        <g className="hero__field-scroll" transform="translate(475 300)">
          {FRAMES.map((frame, index) => (
            <g className="hero__frame-motion" data-frame={index} key={index}>
              <g className="hero__frame-open" data-frame={index}>
                <rect
                  className={frame.accent ? 'hero__frame hero__frame--accent' : 'hero__frame'}
                  x={-frame.width / 2}
                  y={-frame.height / 2}
                  width={frame.width}
                  height={frame.height}
                  transform={`rotate(${frame.angle})`}
                />
              </g>
            </g>
          ))}
        </g>
      </svg>
    </div>
  )
}
