import { useEffect, useRef, useState } from 'react'
import { gsap } from '../motion/gsap'
import { useMotionPreference } from '../motion/useMotionPreference'

const statement = 'Beyond convention ✳ Nothing stands still ✳ Form is temporary ✳'
const speed = 52

export function Marquee() {
  const stripRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const offsetRef = useRef(0)
  const [repeatCount, setRepeatCount] = useState(2)
  const [paused, setPaused] = useState(false)
  const reduced = useMotionPreference() === 'reduced'

  useEffect(() => {
    const strip = stripRef.current
    const sample = trackRef.current?.querySelector('span')
    if (!strip || !sample || reduced) return

    const observer = new ResizeObserver(() => {
      const tileWidth = sample.getBoundingClientRect().width
      if (tileWidth > 0) setRepeatCount(Math.max(2, Math.ceil(strip.clientWidth / tileWidth) + 1))
    })
    observer.observe(strip)
    observer.observe(sample)
    return () => observer.disconnect()
  }, [reduced])

  useEffect(() => {
    const strip = stripRef.current
    const track = trackRef.current
    const group = track?.firstElementChild
    if (!strip || !track || !group || reduced || paused) return
    let visible = false
    let width = 0

    const measure = new ResizeObserver(() => {
      width = group.getBoundingClientRect().width
    })
    measure.observe(group)

    function tick(_time: number, deltaMs: number) {
      if (!width) return
      offsetRef.current = (offsetRef.current + Math.min(deltaMs, 50) * speed / 1000) % width
      track!.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`
    }

    function sync() {
      gsap.ticker.remove(tick)
      if (visible && !document.hidden) gsap.ticker.add(tick)
    }

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false
      sync()
    })
    intersection.observe(strip)
    document.addEventListener('visibilitychange', sync)
    return () => {
      measure.disconnect()
      intersection.disconnect()
      document.removeEventListener('visibilitychange', sync)
      gsap.ticker.remove(tick)
    }
  }, [paused, reduced])

  return (
    <div className="ticker" ref={stripRef}>
      <p className="ticker-statement">{statement}</p>
      <div className="ticker-track" aria-hidden="true" ref={trackRef}>
        {[0, 1].map((group) => (
          <div key={group} className="ticker-group">
            {Array.from({ length: repeatCount }, (_, index) => <span key={index}>{statement}</span>)}
          </div>
        ))}
      </div>
      {!reduced && (
        <button
          type="button"
          className="ticker-control"
          aria-label="Pause marquee"
          aria-pressed={paused}
          onClick={() => setPaused(!paused)}
        />
      )}
    </div>
  )
}
