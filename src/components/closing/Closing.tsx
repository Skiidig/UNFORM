import { useRef, type MouseEvent } from 'react'
import { gsap, ScrollTrigger } from '../../motion/gsap'
import { useMotionContext, type MotionSetup } from '../../motion/useMotionContext'
import { getScrollRuntime } from '../../motion/scrollRuntime'
import { getMotionPreference } from '../../motion/motionPreferences'
import './closing.css'

/*
 * UNF-007B closing section and footer.
 *
 * Composition follows the approved V4.1-R2 prototype: a full-viewport Nitro
 * Orange field, the NEXT CHAPTER index row, the monumental IN MOTION title,
 * the two-column closing copy with the contact placeholder, and the footer
 * row with the wordmark, the standing note, and the back-to-top action.
 *
 * The title carries the reference's one-time reveal (`.reveal` in R2: 24px
 * rise plus opacity, 650ms). Only the title reveals, exactly as in the
 * reference, and only once: the ScrollTrigger is scoped, killed on unmount by
 * useMotionContext, and absent under reduced motion.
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

  if (!title || root.dataset.revealed ||
    title.getBoundingClientRect().top < document.documentElement.clientHeight) {
    return
  }

  const reveal = gsap.fromTo(
    title,
    { y: 24, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.65,
      ease: 'power3.out',
      paused: true,
      clearProps: 'transform,opacity',
    },
  )

  const play = () => {
    root.dataset.revealed = 'true'
    reveal.play()
  }

  ScrollTrigger.create({
    trigger: title,
    start: () => `top ${document.documentElement.clientHeight - title.offsetHeight * 0.12}px`,
    once: true,
    onEnter: play,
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
          <h2 className="closing__title" id="closing-title">
            LET'S<br />UNFORM<br />IT.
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
