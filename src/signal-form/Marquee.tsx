import { useEffect, useRef, useState } from 'react'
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
    if (!strip || !track || !group || reduced) return

    let visible = false
    let width = group.getBoundingClientRect().width
    let anim: Animation | null = null

    function readOffset(): number {
      if (anim && width > 0) {
        const duration = (width / speed) * 1000
        const currentTime = typeof anim.currentTime === 'number' ? anim.currentTime : 0
        const phase = ((currentTime % duration) + duration) % duration
        offsetRef.current = (phase / duration) * width
      }
      return offsetRef.current
    }

    function syncPlayback() {
      if (!anim) return
      const shouldRun = !paused && visible && !document.hidden
      if (shouldRun) {
        if (anim.playState !== 'running') anim.play()
      } else if (anim.playState === 'running') {
        readOffset()
        anim.pause()
      }
    }

    function rebuild(nextWidth: number) {
      if (nextWidth <= 0) return
      readOffset()
      width = nextWidth
      offsetRef.current %= width
      anim?.cancel()
      anim = null

      if (typeof track!.animate === 'function') {
        const duration = (width / speed) * 1000
        anim = track!.animate(
          [
            { transform: 'translate3d(0, 0, 0)' },
            { transform: `translate3d(${-width}px, 0, 0)` },
          ],
          { duration, iterations: Infinity, easing: 'linear' },
        )
        anim.currentTime = (offsetRef.current / width) * duration
        track!.style.transform = ''
        if (paused || !visible || document.hidden) anim.pause()
      } else {
        track!.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`
      }
    }

    if (width > 0) rebuild(width)

    const measure = new ResizeObserver(() => {
      const nextWidth = group.getBoundingClientRect().width
      if (nextWidth > 0 && Math.abs(nextWidth - width) > 0.5) {
        rebuild(nextWidth)
      }
    })
    measure.observe(group)

    const intersection = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting && entry.intersectionRect.height > 0)
      syncPlayback()
    }, { threshold: [0, 0.01] })
    intersection.observe(strip)
    document.addEventListener('visibilitychange', syncPlayback)

    return () => {
      readOffset()
      measure.disconnect()
      intersection.disconnect()
      document.removeEventListener('visibilitychange', syncPlayback)
      anim?.cancel()
      track.style.transform = ''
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
          aria-label={paused ? 'Resume marquee' : 'Pause marquee'}
          aria-pressed={paused}
          onClick={() => setPaused(!paused)}
        />
      )}
    </div>
  )
}
