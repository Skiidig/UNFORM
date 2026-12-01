import { useCallback, useRef, type RefObject } from 'react'
import { gsap, ScrollTrigger } from '../motion/gsap'
import { useMotionContext, type MotionSetup } from '../motion/useMotionContext'
import { clamp } from './artwork'

const chapters = [
  { start: 0, title: '01 / Formation', copy: 'A signal takes shape.' },
  { start: 0.26, title: '02 / Interference', copy: 'Order meets resistance.' },
  { start: 0.55, title: '03 / Flux', copy: 'Structure becomes movement.' },
  { start: 0.84, title: '04 / Reformation', copy: 'Form returns, never the same.' },
] as const

export function InMotion({ progressRef }: { progressRef: RefObject<number> }) {
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const captionWrapRef = useRef<HTMLDivElement>(null)
  const nameRef = useRef<HTMLSpanElement>(null)
  const captionRef = useRef<HTMLSpanElement>(null)
  const barsRef = useRef<HTMLDivElement>(null)
  const setup = useCallback<MotionSetup<HTMLElement>>((context, section) => {
    const stage = stageRef.current
    const captionWrap = captionWrapRef.current
    const name = nameRef.current
    const caption = captionRef.current
    const fills = barsRef.current?.querySelectorAll<HTMLElement>('.chapter-bar-fill')
    if (!stage || !captionWrap || !name || !caption || !fills) return

    let activeChapter: (typeof chapters)[number] = chapters[0]
    let initialized = false
    const lastFills = new Float64Array(fills.length).fill(-1)

    const applyProgress = (progress: number) => {
      progressRef.current = progress
      const active = chapters.findLast((chapter) => progress >= chapter.start) ?? chapters[0]
      if (active !== activeChapter) {
        activeChapter = active
        name.textContent = active.title
        caption.textContent = active.copy
        if (initialized) {
          gsap.fromTo(
            captionWrap,
            { opacity: 0.55, y: 3 },
            { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out', overwrite: 'auto', clearProps: 'opacity,transform' },
          )
        }
      }
      for (let index = 0; index < fills.length; index++) {
        const start = chapters[index]?.start ?? 0
        const end = chapters[index + 1]?.start ?? 1
        const next = clamp((progress - start) / (end - start))
        const prev = lastFills[index]!
        const atEdge = (next === 0 || next === 1) && next !== prev
        if (atEdge || Math.abs(next - prev) > 0.0005) {
          lastFills[index] = next
          fills[index]!.style.transform = `scaleX(${next})`
        }
      }
      initialized = true
    }

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: () => 'top ' + getComputedStyle(stage).top,
      end: () => '+=' + Math.max(1, section.offsetHeight - stage.offsetHeight),
      invalidateOnRefresh: true,
      onRefresh: (self) => applyProgress(self.progress),
      onUpdate: (self) => applyProgress(self.progress),
    })

    context.add(() => () => {
      trigger.kill()
      gsap.killTweensOf(captionWrap)
      gsap.set(captionWrap, { clearProps: 'opacity,transform' })
      progressRef.current = 0
      name.textContent = chapters[0].title
      caption.textContent = chapters[0].copy
      fills.forEach((fill) => { fill.style.transform = '' })
    })
  }, [progressRef])
  useMotionContext(sectionRef, setup)

  return (
    <section id="motion" className="motion-section section" ref={sectionRef} aria-labelledby="motion-title" tabIndex={-1}>
      <div className="stage" ref={stageRef}>
        <canvas data-art="stage" aria-hidden="true" />
        <div className="register meta">
          <span>03 / Signature study</span>
        </div>
        <h2 id="motion-title"><span>IN</span><span>MOTION.</span></h2>
        <div className="bottomline meta live-chapter">
          <div className="caption" ref={captionWrapRef}>
            <span ref={nameRef}>{chapters[0].title}</span>
            <span ref={captionRef}>{chapters[0].copy}</span>
          </div>
          <div className="chapter-progress" ref={barsRef} aria-hidden="true">
            {chapters.map((chapter) => (
              <span key={chapter.title}>
                <i className="chapter-bar-fill" />
              </span>
            ))}
          </div>
        </div>
        <ol className="chapter-list meta">
          {chapters.map((chapter) => (
            <li key={chapter.title}><strong>{chapter.title}</strong><span>{chapter.copy}</span></li>
          ))}
        </ol>
      </div>
    </section>
  )
}
