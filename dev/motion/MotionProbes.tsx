import { useCallback, useRef } from 'react'
import { gsap } from '../../src/motion/gsap'
import { useMotionContext } from '../../src/motion/useMotionContext'

/**
 * Probe A: scoped timeline with a CSS mask. The resolved text is the default
 * state, so disabling motion leaves it readable.
 */
export function RevealProbe({ revision }: { readonly revision: number }) {
  const rootRef = useRef<HTMLElement>(null)

  const setup = useCallback(() => {
    void revision

    if (!rootRef.current) {
      return
    }

    gsap.from('.reveal-line', {
      yPercent: 112,
      duration: 0.7,
      ease: 'power3.out',
    })
    gsap.from('.reveal-rule', {
      scaleX: 0,
      transformOrigin: 'left center',
      duration: 0.5,
      ease: 'power2.out',
    })
  }, [revision])

  useMotionContext(rootRef, setup)

  return (
    <section
      className="probe-card"
      data-harness-probe="reveal"
      ref={rootRef}
      aria-label="Timeline and mask probe"
    >
      <p className="probe-label">A / Timeline + mask</p>
      <div className="reveal-mask">
        <span className="reveal-line">FORM MOVES</span>
      </div>
      <div className="reveal-rule" />
    </section>
  )
}

/**
 * Probe B: component-owned scrubbed ScrollTrigger. The section is tall enough
 * to produce real document scroll and reversible progress.
 */
export function ScrollProbe() {
  const rootRef = useRef<HTMLElement>(null)

  const setup = useCallback(() => {
    if (!rootRef.current) {
      return
    }

    gsap.fromTo(
      '.scroll-block',
      { x: 0, rotation: 0 },
      {
        x: 360,
        rotation: 180,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: '+=650',
          scrub: true,
          onUpdate: (self) => {
            if (rootRef.current) {
              rootRef.current.dataset.progress = self.progress.toFixed(3)
            }
          },
        },
      },
    )
  }, [])

  useMotionContext(rootRef, setup)

  return (
    <section
      className="probe-scroll"
      data-harness-probe="scroll-scrub"
      ref={rootRef}
      aria-label="Scroll-linked probe"
    >
      <p className="probe-label">B / Scroll-linked scrub</p>
      <div className="scroll-block" aria-hidden="true" />
      <p className="probe-hint">Scroll 650px through this section to complete the range.</p>
    </section>
  )
}

/** Probe C: one of two components using the same local class name. */
export function IsolationProbe({
  id,
  offset,
}: {
  readonly id: 'a' | 'b'
  readonly offset: number
}) {
  const rootRef = useRef<HTMLElement>(null)

  const setup = useCallback(() => {
    if (!rootRef.current) {
      return
    }

    gsap.to('.isolation-target', { x: offset, duration: 0.4, ease: 'power2.out' })

    gsap.to('.isolation-target', {
      backgroundColor: id === 'a' ? '#FB5607' : '#E9ECEF',
      duration: 0.4,
      scrollTrigger: {
        trigger: rootRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          if (rootRef.current) {
            rootRef.current.dataset.progress = self.progress.toFixed(3)
          }
        },
      },
    })
  }, [id, offset])

  useMotionContext(rootRef, setup)

  return (
    <section
      className="probe-card probe-card--isolation"
      data-harness-probe={`isolation-${id}`}
      ref={rootRef}
      aria-label={`Isolation probe ${id.toUpperCase()}`}
    >
      <p className="probe-label">C{id.toUpperCase()} / Isolation</p>
      <div
        className="isolation-target"
        style={{ color: id === 'a' ? '#191970' : '#191970' }}
      >
        {id.toUpperCase()}
      </div>
    </section>
  )
}

/**
 * Probe E: creates real GSAP resources and then throws, so the harness can
 * verify rollback and style restoration.
 */
export function FailingProbe() {
  const rootRef = useRef<HTMLElement>(null)

  const setup = useCallback(() => {
    if (!rootRef.current) {
      return
    }

    gsap.to('.fail-target', { x: 140, duration: 0.3 })
    gsap.to('.fail-target', {
      scaleX: 0.5,
      scrollTrigger: {
        trigger: rootRef.current,
        start: 'top bottom',
        end: 'bottom top',
      },
    })

    throw new Error('Injected section setup failure from the motion harness')
  }, [])

  useMotionContext(rootRef, setup)

  return (
    <section
      className="probe-card probe-card--fail"
      data-harness-probe="failure"
      ref={rootRef}
      aria-label="Section failure probe"
    >
      <p className="probe-label">E / Section failure</p>
      <div className="fail-target" style={{ color: 'rgb(2, 3, 4)' }}>
        STATIC FALLBACK
      </div>
    </section>
  )
}
