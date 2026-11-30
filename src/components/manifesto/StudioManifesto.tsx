import { useRef } from 'react'
import { gsap } from '../../motion/gsap'
import { revealOnEntry } from '../../motion/revealOnEntry'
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
  const lines = root.querySelectorAll<HTMLElement>('.manifest__line > *')
  const rule = root.querySelector<HTMLElement>('.manifest__rule')
  const aside = root.querySelectorAll<HTMLElement>('.manifest__aside > *')
  if (!statement || !rule) return

  revealOnEntry(root, statement, (timeline) => {
    gsap.set(lines, { yPercent: (index: number) => index === 1 ? -108 : 113 })
    gsap.set(rule, { scaleX: 0 })
    gsap.set(aside, { y: 10, opacity: 0 })

    const beats = [0, 0.17, 0.37]
    lines.forEach((line, index) => {
      timeline.to(line, {
        yPercent: 0, duration: index === 2 ? 0.92 : 0.76, ease: 'power2.inOut', clearProps: 'transform',
      }, beats[index])
    })
    timeline
      .to(rule, { scaleX: 1, duration: 0.77, ease: 'sine.inOut', clearProps: 'transform' }, 0.71)
      .to(aside, {
        y: 0, opacity: 1, duration: 0.57, stagger: 0.06, ease: 'sine.out', clearProps: 'transform,opacity',
      }, 0.85)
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
        <h2 className="manifest__statement" id="manifest-title" aria-label="WE DON'T FOLLOW FORM. WE REDEFINE IT.">
          <span className="manifest__line"><span>WE DON'T</span></span>
          <span className="manifest__line"><span>FOLLOW FORM.</span></span>
          <span className="manifest__line">
            <em className="manifest__em">WE REDEFINE IT.</em>
          </span>
          <span className="manifest__rule" aria-hidden="true" />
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
