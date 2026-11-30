import { useCallback, useRef, type RefObject } from 'react'
import { ScrollTrigger } from '../../motion/gsap'
import { useMotionContext, type MotionSetup } from '../../motion/useMotionContext'
import './marquee.css'

const PHRASES = ['NOTHING STANDS STILL', 'BEYOND CONVENTION'] as const

const GROUP_COUNT = 6

function Asterisk() {
  return (
    <span className="marquee__star" aria-hidden="true">
      <svg viewBox="0 0 24 24" focusable="false">
        <path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19" />
      </svg>
    </span>
  )
}

function MarqueeGroup({ decorative }: { readonly decorative: boolean }) {
  return (
    <div className="marquee__group" aria-hidden={decorative ? 'true' : undefined}>
      <span>{PHRASES[0]}</span>
      <Asterisk />
      <span>{PHRASES[1]}</span>
      <Asterisk />
    </div>
  )
}

export function KineticMarquee({ headerRef }: {
  readonly headerRef: RefObject<HTMLElement | null>
}) {
  const rootRef = useRef<HTMLElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)

  const setup = useCallback<MotionSetup<HTMLElement>>((context, root) => {
    const track = trackRef.current
    const group = track?.firstElementChild
    const header = headerRef.current
    if (!track || !group || !header) return

    const extraGroups: Element[] = []
    let repetitionWidth = 0
    let observer: ResizeObserver | undefined
    context.add(() => () => {
      observer?.disconnect()
      extraGroups.forEach((repeat) => repeat.remove())
      track.style.removeProperty('--marquee-x')
    })

    const measure = () => {
      repetitionWidth = group.getBoundingClientRect().width
      if (!repetitionWidth) return

      // One additional group covers the leftward travel of one full repeat.
      const required = Math.ceil(root.clientWidth / repetitionWidth) + 1
      while (GROUP_COUNT + extraGroups.length < required) {
        const repeat = group.cloneNode(true) as Element
        repeat.setAttribute('aria-hidden', 'true')
        track.append(repeat)
        extraGroups.push(repeat)
      }
      while (extraGroups.length && GROUP_COUNT + extraGroups.length > required) {
        extraGroups.pop()?.remove()
      }
    }

    const render = ({ progress }: ScrollTrigger) => {
      track.style.setProperty('--marquee-x', `${-repetitionWidth * progress}px`)
    }
    measure()
    const trigger = ScrollTrigger.create({
      trigger: root,
      start: 'top bottom',
      end: () => `bottom ${header.getBoundingClientRect().height}px`,
      onUpdate: render,
      onRefresh: (self) => {
        measure()
        render(self)
      },
    })
    render(trigger)

    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => trigger.refresh())
      observer.observe(root)
      observer.observe(group)
      observer.observe(header)
    }
  }, [headerRef])

  useMotionContext(rootRef, setup)

  return (
    <section className="marquee u-surface--orange" aria-label="Studio statement" ref={rootRef}>
      <div className="marquee__viewport">
        <div className="marquee__track" ref={trackRef}>
          {Array.from({ length: GROUP_COUNT }, (_, index) => (
            <MarqueeGroup key={index} decorative={index > 0} />
          ))}
        </div>
      </div>
    </section>
  )
}
