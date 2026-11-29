import { useRef } from 'react'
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
 * Pending destinations: the campaign CTA is the only control in the hero and
 * its destination (the IN MOTION experience) does not exist yet. It stays in
 * the tab order and announces itself as unavailable, and it has no hover
 * affordance, so it cannot be mistaken for working navigation.
 */

const WORDMARK = 'UNFORM'

export function Hero() {
  const rootRef = useRef<HTMLElement | null>(null)

  useHeroMotion(rootRef)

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

        <button
          type="button"
          className="u-cta-circle hero__cta"
          aria-label="Explore campaign"
          aria-disabled="true"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path
              d="M6 6 L17.2 17.2 M17.2 9.4 V17.2 H9.4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            />
          </svg>
        </button>
      </div>

      <div className="hero__footer u-micro">
        <span>SCROLL TO EXPERIENCE</span>
        <span>01 / ∞</span>
      </div>
    </section>
  )
}
