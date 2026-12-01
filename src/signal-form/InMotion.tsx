import { useCallback, useRef, type RefObject } from 'react'
import { gsap } from '../motion/gsap'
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
  const nameRef = useRef<HTMLSpanElement>(null)
  const captionRef = useRef<HTMLSpanElement>(null)
  const barsRef = useRef<HTMLDivElement>(null)
  const setup = useCallback<MotionSetup<HTMLElement>>((context, section) => {
    const stage = stageRef.current
    const name = nameRef.current
    const caption = captionRef.current
    const bars = barsRef.current?.querySelectorAll('span')
    if (!stage || !name || !caption || !bars) return
    const scene = { progress: 0 }
    let activeChapter: (typeof chapters)[number] = chapters[0]

    const applyProgress = (progress: number) => {
      progressRef.current = progress
      const active = chapters.findLast((chapter) => progress >= chapter.start) ?? chapters[0]
      if (active !== activeChapter) {
        activeChapter = active
        name.textContent = active.title
        caption.textContent = active.copy
      }
      bars.forEach((bar, index) => {
        const start = chapters[index]?.start ?? 0
        const end = chapters[index + 1]?.start ?? 1
        bar.style.setProperty('--fill', String(clamp((progress - start) / (end - start))))
      })
    }

    const animation = gsap.to(scene, {
      progress: 1,
      ease: 'none',
      onUpdate: () => applyProgress(scene.progress),
      scrollTrigger: {
        trigger: section,
        start: () => 'top ' + getComputedStyle(stage).top,
        end: () => '+=' + Math.max(1, section.offsetHeight - stage.offsetHeight),
        scrub: 0.35,
        invalidateOnRefresh: true,
      },
    })

    context.add(() => () => {
      animation.kill()
      applyProgress(0)

      bars.forEach((bar) => bar.style.removeProperty('--fill'))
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
          <div className="caption">
            <span ref={nameRef}>{chapters[0].title}</span>
            <span ref={captionRef}>{chapters[0].copy}</span>
          </div>
          <div className="chapter-progress" ref={barsRef} aria-hidden="true">
            {chapters.map((chapter) => <span key={chapter.title} />)}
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
