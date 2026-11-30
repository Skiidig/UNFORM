import { useRef, useState } from 'react'
import { gsap, ScrollTrigger } from '../../motion/gsap'
import { useMotionContext, type MotionSetup } from '../../motion/useMotionContext'
import './capabilities.css'

/*
 * UNF-007B capabilities section.
 *
 * Composition follows the approved V4.1-R2 prototype: a full-bleed Royal Blue
 * field, the facing section index row, the THINK. MAKE. MOVE. display heading
 * with the Nitro Orange third line, and the four-disclosure capability list
 * with item 01 open.
 *
 * Accessibility follows the reference disclosure pattern: each trigger is a
 * real button with aria-expanded/aria-controls, each panel a labelled region.
 * The reference animates the panel with the `grid-template-rows: 0fr → 1fr`
 * technique; that is the approved composition and it is kept, while every
 * other animation here stays on transform and opacity. Reduced motion
 * collapses the transition through the global reset.
 *
 * The one-time reveal is the section's only choreography and follows the
 * manifesto pattern: GSAP inside useMotionContext, reverted on unmount,
 * absent under reduced motion.
 */

type Capability = {
  readonly name: string
  readonly body: string
  readonly items: readonly string[]
}

const CAPABILITIES: readonly Capability[] = [
  {
    name: 'Creative Direction',
    body: 'Positioning, narrative and art direction for ideas that need a point of view. We define the argument before we make the surface.',
    items: ['STRATEGY / NARRATIVE', 'ART DIRECTION', 'EDITORIAL SYSTEMS'],
  },
  {
    name: 'Digital Experiences',
    body: 'Editorial websites and interactive environments built on clear structure, expressive typography and motion with a job to do.',
    items: ['CREATIVE DEVELOPMENT', 'INTERACTIVE EDITORIAL', 'DESIGN SYSTEMS'],
  },
  {
    name: 'Visual Identity',
    body: 'Wordmarks, typographic systems and graphic languages that stay recognizable while the form keeps moving.',
    items: ['WORDMARK / TYPE', 'GRAPHIC LANGUAGE', 'CAMPAIGN SYSTEMS'],
  },
  {
    name: 'Motion & Interaction',
    body: 'Kinetic systems, scroll choreography and interface behavior that make the work feel alive without taking control away from the visitor.',
    items: ['KINETIC TYPE', 'SCROLL CHOREOGRAPHY', 'PROTOTYPING'],
  },
]

const setupReveal: MotionSetup<HTMLElement> = (_context, root) => {
  const title = root.querySelector<HTMLElement>('.capabilities__title')
  const intro = root.querySelector<HTMLElement>('.capabilities__intro')

  if (!title || !intro || root.dataset.revealed ||
    title.getBoundingClientRect().top < document.documentElement.clientHeight) {
    return
  }

  const reveal = gsap.fromTo(
    [title, intro],
    { y: 25, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.86,
      stagger: 0.06,
      ease: 'sine.out',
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

const pad = (value: number): string => String(value).padStart(2, '0')

export function Capabilities() {
  const rootRef = useRef<HTMLElement | null>(null)
  // The reference keeps exactly one capability open and item 01 is it.
  const [openIndex, setOpenIndex] = useState(0)
  useMotionContext(rootRef, setupReveal)

  return (
    <section
      className="capabilities u-surface--blue"
      id="capabilities"
      aria-labelledby="capabilities-title"
      ref={rootRef}
    >
      <div className="u-sectiontop u-micro">
        <span>04 / WHAT WE DO</span>
        <span>CAPABILITIES</span>
      </div>

      <div className="capabilities__head">
        <h2 className="capabilities__title" id="capabilities-title">
          THINK.<br />MAKE.<br /><span className="capabilities__accent">MOVE.</span>
        </h2>
        <p className="capabilities__intro">
          Strategy with a point of view. Systems built to hold. Motion that earns its place.
        </p>
      </div>

      <div className="capabilities__list" role="presentation">
        {CAPABILITIES.map((capability, index) => {
          const open = openIndex === index
          const triggerId = `capability-trigger-${index}`
          const panelId = `capability-panel-${index}`

          return (
            <div className={`capability${open ? ' is-open' : ''}`} key={capability.name}>
              <h3 className="capability__heading">
                <button
                  className="capability__trigger"
                  id={triggerId}
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(open ? -1 : index)}
                >
                  <span className="capability__number u-micro">{pad(index + 1)}</span>
                  <span className="capability__name">{capability.name}</span>
                  <span className="capability__sign" aria-hidden="true" />
                </button>
              </h3>
              <div
                className="capability__panel"
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                aria-hidden={!open}
              >
                <div className="capability__panel-inner">
                  <p>{capability.body}</p>
                  <ul className="u-micro">
                    {capability.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
