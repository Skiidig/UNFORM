import { useCallback, useId, useRef, useState, type RefObject } from 'react'
import { useMotionContext, type MotionSetup } from '../../motion/useMotionContext'
import './marquee.css'

const PHRASES = ['NOTHING STANDS STILL', 'BEYOND CONVENTION'] as const
const PIXELS_PER_SECOND = 50

function Asterisk() {
  return (
    <span className="marquee__star" aria-hidden="true">
      <svg viewBox="0 0 24 24" focusable="false">
        <path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19" />
      </svg>
    </span>
  )
}

function MarqueeGroup() {
  return (
    <span className="marquee__group" aria-hidden="true">
      <span>{PHRASES[0]}</span>
      <Asterisk />
      <span>{PHRASES[1]}</span>
      <Asterisk />
    </span>
  )
}

export function KineticMarquee({ headerRef }: { readonly headerRef: RefObject<HTMLElement | null> }) {
  const rootRef = useRef<HTMLElement | null>(null)
  const syncPlayback = useRef<(() => void) | null>(null)
  const userPaused = useRef(false)
  const [paused, setPaused] = useState(false)
  const statementId = useId()

  const setup = useCallback<MotionSetup<HTMLElement>>((context, root) => {
    const viewport = root.querySelector<HTMLElement>('.marquee__viewport')
    const track = root.querySelector<HTMLElement>('.marquee__track')
    const group = track?.firstElementChild
    if (!viewport || !track || !group || !track.animate || !window.IntersectionObserver) return

    const copies: Element[] = []
    let duration = 0
    let visible = false
    let headerHeight = -1
    let intersection: IntersectionObserver | undefined
    let resize: ResizeObserver | undefined
    const listeners = new AbortController()
    const animation = track.animate([{ transform: 'translateX(0px)' }], { duration: 1 })
    animation.pause()

    const update = () => {
      const play = visible && !document.hidden && !userPaused.current && duration > 0
      if (play && animation.playState !== 'running') animation.play()
      if (!play && animation.playState === 'running') animation.pause()
    }

    context.add(() => () => {
      animation.cancel()
      intersection?.disconnect()
      resize?.disconnect()
      listeners.abort()
      copies.forEach((copy) => copy.remove())
      delete root.dataset.kinetic
      syncPlayback.current = null
    })

    root.dataset.kinetic = 'true'
    const measure = () => {
      const nextHeader = headerRef.current?.offsetHeight ?? 0
      if (nextHeader !== headerHeight) {
        headerHeight = nextHeader
        visible = false
        intersection?.disconnect()
        intersection = new IntersectionObserver(([entry], observer) => {
          if (!entry || observer !== intersection) return
          visible = entry.isIntersecting
          update()
        }, { rootMargin: '-' + headerHeight + 'px 0px 0px' })
        intersection.observe(root)
      }

      const width = group.getBoundingClientRect().width
      if (!width || !animation.effect) return

      const required = Math.ceil(viewport.clientWidth / width)
      while (copies.length < required) {
        const copy = group.cloneNode(true) as Element
        copies.push(copy)
        track.append(copy)
      }
      while (copies.length > required) copies.pop()?.remove()

      const nextDuration = 1000 * width / PIXELS_PER_SECOND
      if (duration !== nextDuration) {
        const offset = duration ? Number(animation.currentTime ?? 0) % duration : 0
        duration = nextDuration
        const effect = animation.effect as KeyframeEffect
        effect.setKeyframes([{ transform: 'translateX(0px)' }, { transform: 'translateX(-' + width + 'px)' }])
        effect.updateTiming({ duration, iterations: Infinity, easing: 'linear' })
        animation.currentTime = offset % duration
      }
      update()
    }

    syncPlayback.current = update
    document.addEventListener('visibilitychange', update, { signal: listeners.signal })
    window.addEventListener('resize', measure, { signal: listeners.signal })
    if (window.ResizeObserver) {
      resize = new ResizeObserver(measure)
      resize.observe(viewport)
      resize.observe(group)
      if (headerRef.current) resize.observe(headerRef.current)
    }
    measure()
  }, [headerRef])

  useMotionContext(rootRef, setup)

  const togglePlayback = () => {
    userPaused.current = !userPaused.current
    setPaused(userPaused.current)
    syncPlayback.current?.()
  }

  return (
    <section
      className="marquee u-surface--orange"
      aria-label="Studio statement"
      data-paused={paused}
      ref={rootRef}
    >
      <p className="u-sr-only" id={statementId}>{PHRASES.join('. ')}.</p>
      <p className="marquee__static" aria-hidden="true"><MarqueeGroup /></p>
      <div className="marquee__row">
        <span className="marquee__viewport">
          <span className="marquee__track"><MarqueeGroup /></span>
        </span>
        <span className="marquee__transport u-micro" aria-hidden="true">
          <svg viewBox="0 0 16 16" focusable="false">
            <path d={paused ? 'M5 2.5 13 8l-8 5.5z' : 'M5 3v10m6-10v10'} />
          </svg>
          <span>{paused ? 'RESUME' : 'PAUSE'}</span>
        </span>
      </div>
      {/*
        * The visible statement stays outside the control so the button's
        * accessible name is the action, not the repeated strip copy. The empty
        * overlay keeps the whole strip clickable and keyboard-operable,
        * matching the approved behaviour (UNF-009).
        */}
      <button
        className="marquee__button"
        type="button"
        aria-label={paused ? 'Resume marquee' : 'Pause marquee'}
        aria-describedby={statementId}
        aria-pressed={paused}
        onClick={togglePlayback}
      />
    </section>
  )
}
