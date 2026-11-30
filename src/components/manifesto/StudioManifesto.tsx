import { useRef } from 'react'
import { gsap, ScrollTrigger } from '../../motion/gsap'
import { useMotionContext, type MotionSetup } from '../../motion/useMotionContext'
import './manifesto.css'

/*
 * UNF-006A studio manifesto.
 *
 * Composition follows the approved V4.1-R2 prototype: a Whiteout field with
 * Royal Blue ink, the facing section index row, the three-line statement with
 * a Nitro Orange underline on the third line, the two-column editorial aside,
 * and the closing foot row.
 *
 * The statement lines are hard breaks, not wrapped text: each line is a block
 * that never wraps, so the editorial line breaks survive every width. The
 * statement's size, leading, and tracking are the R2 values, which supersede
 * the V1.1-derived --type-display-md token baseline for this section (the
 * token stays in tokens.css as the recorded V1.1 measurement).
 */

const setupReveal: MotionSetup<HTMLElement> = (_context, root) => {
  const statement = root.querySelector<HTMLElement>('.manifest__statement')
  if (!statement || root.dataset.revealed ||
    statement.getBoundingClientRect().top < document.documentElement.clientHeight) {
    return
  }

  const reveal = gsap.fromTo(statement.children, { y: 25, opacity: 0 }, {
    y: 0,
    opacity: 1,
    duration: 0.65,
    stagger: 0.06,
    ease: 'power3.out',
    paused: true,
    clearProps: 'transform,opacity',
  })
  const play = () => {
    root.dataset.revealed = 'true'
    reveal.play()
  }
  ScrollTrigger.create({
    trigger: statement,
    start: () => `top ${document.documentElement.clientHeight - statement.offsetHeight * 0.12}px`,
    once: true,
    onEnter: play,
  })
}

export function StudioManifesto() {
  const rootRef = useRef<HTMLElement | null>(null)
  useMotionContext(rootRef, setupReveal)

  return (
    <section className="manifest" id="studio" aria-labelledby="manifest-title" ref={rootRef}>
      <div className="u-sectiontop u-micro">
        <span>01 / THE STUDIO</span>
        <span>OUR PERSPECTIVE</span>
      </div>

      <div className="manifest__layout">
        <h2 className="manifest__statement" id="manifest-title">
          <span>WE DON'T</span>
          <span>FOLLOW FORM.</span>
          <em className="manifest__em">WE REDEFINE IT.</em>
        </h2>

        <div className="manifest__aside">
          <span className="u-micro">
            INDEPENDENT IN THOUGHT.
            <br />
            UNRESTRICTED IN EXPRESSION.
          </span>
          <p className="manifest__copy">
            UNFORM explores the space between graphic identity, digital environments and
            contemporary culture. Built around curiosity, experimentation and a refusal to
            stand still.
          </p>
        </div>
      </div>

      <div className="manifest__foot u-micro">
        <span>FORM IS TEMPORARY.</span>
        <span>STRUCTURE IS DELIBERATE.</span>
        <span>01 — 03</span>
      </div>
    </section>
  )
}
