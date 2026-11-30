import { useRef, type MouseEvent } from 'react'
import { gsap } from '../../motion/gsap'
import { revealOnEntry } from '../../motion/revealOnEntry'
import { useMotionContext, type MotionSetup } from '../../motion/useMotionContext'
import { getScrollRuntime } from '../../motion/scrollRuntime'
import { getMotionPreference } from '../../motion/motionPreferences'
import './closing.css'

/*
 * UNF-007B closing section and footer.
 *
 * Composition follows the approved V4.1-R2 prototype: a full-viewport Nitro
 * Orange field, the NEXT CHAPTER index row, the monumental closing title,
 * the two-column closing copy with the contact placeholder, and the footer
 * row with the wordmark, the standing note, and the back-to-top action.
 *
 * The three title lines register in their own masks, with the period landing
 * after the final line. The contact note and footer stay in normal flow.
 *
 * The contact block is the approved non-interactive placeholder, reproduced
 * exactly: a role="note" element reading "GET IN TOUCH ↗" over "CONTACT
 * ADDRESS TO BE CONFIRMED". It is not a link, has no handler, and announces
 * itself as a note. No email address exists yet, and inventing one is a
 * forbidden fabrication.
 *
 * Back to top uses the one shared scroll runtime with a native fallback, and
 * the jump is instant under reduced motion.
 */

const setupReveal: MotionSetup<HTMLElement> = (_context, root) => {
  const title = root.querySelector<HTMLElement>('.closing__title')
  const lines = root.querySelectorAll<HTMLElement>('.closing__line > span')
  const period = root.querySelector<HTMLElement>('.closing__period')
  if (!title || !period) return

  revealOnEntry(root, title, (timeline) => {
    gsap.set(lines, {
      yPercent: 108,
      xPercent: (index: number) => index === 1 ? 6 : -3,
      scaleY: 0.83,
    })
    gsap.set(period, { yPercent: 145, scale: 0.6 })
    lines.forEach((line, index) => {
      timeline.to(line, {
        yPercent: 0,
        xPercent: 0,
        scaleY: 1,
        duration: index === 1 ? 1.12 : 0.96,
        ease: 'sine.inOut',
        clearProps: 'transform',
      }, index * 0.205)
    })
    timeline.to(period, {
      yPercent: 0, scale: 1, duration: 0.67, ease: 'sine.inOut', clearProps: 'transform',
    }, 1.06)
  })
}

const scrollToTop = (event: MouseEvent<HTMLButtonElement>): void => {
  event.preventDefault()
  const reduced = getMotionPreference() === 'reduced'
  const runtime = getScrollRuntime()

  if (runtime) {
    runtime.scrollTo(0, reduced ? { immediate: true } : undefined)
  } else {
    window.scrollTo({ top: 0, left: 0, behavior: reduced ? 'auto' : 'smooth' })
  }
}

export function Closing() {
  const rootRef = useRef<HTMLElement | null>(null)
  useMotionContext(rootRef, setupReveal)

  return (
    <>
      <section
        className="closing u-surface--orange"
        id="contact"
        aria-labelledby="closing-title"
        ref={rootRef}
      >
        <div className="u-sectiontop u-micro">
          <span>05 / NEXT CHAPTER</span>
          <span>OPEN TO POSSIBILITIES</span>
        </div>

        <div className="closing__stage">
          <h2 className="closing__title" id="closing-title" aria-label="LET'S UNFORM IT.">
            <span className="closing__line"><span>LET'S</span></span>
            <span className="closing__line"><span>UNFORM</span></span>
            <span className="closing__line"><span>IT<span className="closing__period">.</span></span></span>
          </h2>
        </div>

        <div className="closing__contact">
          <p className="closing__copy">
            Have something in mind?<br />
            Let's give it a different form.
          </p>
          <p className="closing__contact-action u-micro" role="note">
            <span>GET IN TOUCH ↗</span>
            <small>CONTACT ADDRESS TO BE CONFIRMED</small>
          </p>
        </div>

        <footer className="site-footer">
          <span className="site-footer__logo">
            UNFORM<span className="site-footer__logo-accent">.</span>
          </span>
          <p className="u-micro">INDEPENDENT CREATIVE CONCEPT.</p>
          <button
            className="site-footer__top u-micro"
            type="button"
            onClick={scrollToTop}
          >
            BACK TO TOP
            <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" focusable="false">
              <path d="M8 14V2M3 7l5-5 5 5" />
            </svg>
          </button>
        </footer>
      </section>
    </>
  )
}
