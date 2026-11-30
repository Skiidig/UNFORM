import { useCallback, useRef, type MouseEvent } from 'react'
import { scrollToTarget } from '../../motion/scrollToTarget'
import { OpticalField } from './OpticalField'
import { useHeroMotion } from './useHeroMotion'
import './hero.css'

/*
 * Production signature hero.
 *
 * Composition, content, and ordering follow the approved V1.1+ reference and
 * docs/HERO-SPEC.md. The static composition is the authoritative state and the
 * CSS default; the opening sequence and the FORM / DEFORM / REFORM scroll
 * transformation are enhancements owned by useHeroMotion and applied only under
 * full motion.
 *
 * The campaign CTA is the hero's only control and it reaches the IN MOTION
 * canvas (UNF-006A). It is a real anchor: the hash URL is meaningful, the
 * native fallback scrolls without scripting, and the click handler routes
 * through the shared scrollToTarget() abstraction so Lenis, reduced motion, and
 * the sticky-header offset all behave the way the rest of the site does.
 */

const WORDMARK = 'UNFORM'

export function Hero() {
  const rootRef = useRef<HTMLElement | null>(null)

  useHeroMotion(rootRef)

  const handleCtaClick = useCallback((event: MouseEvent<HTMLAnchorElement>) => {
    /*
     * Offset by the live header height rather than the --nav-height token:
     * the canvas must land directly beneath the sticky bar, not under it. A
     * false return (target missing) leaves the native anchor to its default
     * behaviour instead of swallowing the navigation.
     */
    const header = document.querySelector<HTMLElement>('.site-header')
    const offset = header?.offsetHeight ?? 0

    if (scrollToTarget('#in-motion', { offset })) {
      event.preventDefault()
    }
  }, [])

  return (
    <section
      ref={rootRef}
      className="hero u-clip u-surface--blue"
      id="hero"
      aria-labelledby="hero-title"
    >
      <div className="hero__topline">
        <span className="hero__meta u-micro">
          INDEPENDENT DIGITAL STUDIO
          <br />
          DESIGN / CULTURE / TECHNOLOGY
        </span>
        <span className="hero__meta hero__meta--right u-micro">
          AVAILABLE FOR THE UNEXPECTED.
          <br />
          VOL. 001 — CONCEPT
        </span>
      </div>

      <OpticalField />

      <h1 className="hero__title u-wordmark" id="hero-title" aria-label="UNFORM.">
        <span className="hero__wordmask" aria-hidden="true">
          {Array.from(WORDMARK, (glyph, index) => (
            <span className="hero__glyph" key={`${glyph}-${index}`}>
              {glyph}
            </span>
          ))}
          <span className="hero__glyph u-wordmark__accent">.</span>
        </span>
      </h1>

      <div className="hero__copy">
        <div className="hero__copy-text">
          <h2 className="hero__tagline">
            FORM IS
            <br />
            TEMPORARY.
          </h2>
          <p className="u-body-hero">
            Independent creative practice at the intersection of design and digital expression.
          </p>
        </div>

        <a
          className="u-cta-circle hero__cta"
          href="#in-motion"
          onClick={handleCtaClick}
          aria-label="Explore campaign"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path
              d="M6 6 L17.2 17.2 M17.2 9.4 V17.2 H9.4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            />
          </svg>
        </a>
      </div>

      <div className="hero__footer u-micro">
        <span>SCROLL TO EXPERIENCE</span>
        <span>01 / ∞</span>
      </div>
    </section>
  )
}
