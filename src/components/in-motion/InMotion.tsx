import { useRef, type RefObject } from 'react'
import { ART_WIDTH, buildGeoStates } from './motionGeometry'
import { MOTION_CHAPTERS, useInMotionChoreography } from './useInMotionChoreography'
import './in-motion.css'

const FALLBACK_ART_HEIGHT = (ART_WIDTH * 842) / 1440

function Artwork({ progress = 0 }: { readonly progress?: number }) {
  const frames = buildGeoStates(progress, FALLBACK_ART_HEIGHT)

  return (
    <svg className="motion__art" viewBox={`0 0 ${ART_WIDTH} ${FALLBACK_ART_HEIGHT}`} focusable="false">
      <g className="motion__pointer">
        {frames.map((transform, index) => (
          <rect
            key={index}
            className={index % 6 === 0 ? 'motion__geo motion__geo--accent' : 'motion__geo'}
            x={-0.5}
            y={-0.5}
            width={1}
            height={1}
            transform={transform}
          />
        ))}
      </g>
    </svg>
  )
}

export function InMotion({ headerRef }: {
  readonly headerRef: RefObject<HTMLElement | null>
}) {
  const rootRef = useRef<HTMLElement | null>(null)
  useInMotionChoreography(rootRef, headerRef)

  return (
    <section
      className="motion u-surface--blue"
      id="in-motion"
      aria-labelledby="motion-title"
      ref={rootRef}
    >
      <h2 className="u-sr-only" id="motion-title">
        IN MOTION — The Anatomy of Change
      </h2>

      <div className="motion__scroller">
        <p className="u-sr-only">
          A continuous three-chapter artwork. Chapter one, Nothing Stands Still, establishes
          an ordered rhythm. Chapter two, Break the Frame, fractures and disperses the
          geometry. Chapter three, Beyond Form, reconstructs the fragments into a new modular
          structure.
        </p>
        <p className="u-sr-only motion__announcer" aria-live="polite"></p>

        <div className="motion__sticky" aria-hidden="true">
          <div className="motion__stage">
            {MOTION_CHAPTERS.map(({ kind }) => (
              <div className={`motion__plate motion__plate--${kind}`} key={kind}>
                <Artwork />
                <div className="motion__type">
                  <div className="motion__type-in">
                    <span className="motion__type-mask">
                      <span className="motion__type-line">IN</span>
                    </span>
                  </div>
                  <div className="motion__type-motion">
                    <span className="motion__type-mask">
                      <span className="motion__type-line">
                        MOTION<span className="motion__type-period" aria-hidden="true">.</span>
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="motion__hud">
            <span className="motion__label u-micro">THE ANATOMY OF CHANGE</span>
            <div className="motion__chapter u-micro">
              <span>02 / IN MOTION</span>
              {MOTION_CHAPTERS.map(({ kind, label }) => (
                <span className="motion__chapter-name" data-chapter={kind} key={kind}>{label}</span>
              ))}
            </div>
            <div className="motion__progress"><span /></div>
          </div>
        </div>
      </div>

      <div className="motion__static">
        {MOTION_CHAPTERS.map(({ kind, pose, meta, title, body }) => (
          <article className={`motion__static-chapter motion__plate--${kind}`} key={kind}>
            <div className="motion__static-art" aria-hidden="true">
              <Artwork progress={pose} />
            </div>
            <div className="motion__static-copy">
              <p className="u-micro">{meta} / STATIC VIEW</p>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
