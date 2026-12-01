import { useCallback, useRef, type RefObject } from 'react'
import { gsap } from '../motion/gsap'
import { useMotionContext, type MotionSetup } from '../motion/useMotionContext'

const openMask = 'inset(-10% -3% -24% -3%)'

export function useEditorialMotion(mainRef: RefObject<HTMLElement | null>) {
  const openingStarted = useRef(false)
  const seen = useRef(new WeakSet<Element>())
  const setup = useCallback<MotionSetup<HTMLElement>>((_context, root) => {
    const hero = root.querySelector('.hero')
    const word = hero?.querySelector('.word')
    const canvas = hero?.querySelector('canvas')
    const heroBottom = hero?.querySelector('.hero-bottom')
    if (hero && word && canvas && !openingStarted.current && window.scrollY < hero.clientHeight * 0.25) {
      const entrance = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => { openingStarted.current = true },
      })
      entrance.fromTo(
        canvas,
        { opacity: 0 },
        { opacity: 1, duration: 1.4, ease: 'power2.out', clearProps: 'opacity' },
        0,
      )
      entrance.fromTo(
        word,
        { clipPath: 'inset(-10% -3% 100% -3%)', y: 12, opacity: 0.4, willChange: 'clip-path, transform, opacity' },
        { clipPath: openMask, y: 0, opacity: 1, duration: 1.25, clearProps: 'clipPath,opacity,transform,willChange' },
        0,
      )
      if (heroBottom) {
        entrance.fromTo(
          heroBottom,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.9, clearProps: 'opacity,transform' },
          0.18,
        )
      }
    }

    for (const owner of root.querySelectorAll<HTMLElement>('[data-reveal]')) {
      if (seen.current.has(owner)) continue
      const visualTargets = owner.querySelectorAll('[data-reveal-visual]')
      if (visualTargets.length === 0) continue

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: owner,
          start: 'top 94%',
          once: true,
          onEnter: () => { seen.current.add(owner) },
        },
      })
      if (owner.matches('.art-frame')) {
        const artCanvas = owner.querySelector('canvas')
        const label = owner.querySelector('.frame-label')
        if (artCanvas) {
          timeline.fromTo(
            artCanvas,
            { opacity: 0 },
            { opacity: 1, duration: 0.85, ease: 'power2.out', clearProps: 'opacity' },
            0,
          )
        }
        if (label) {
          timeline.fromTo(
            label,
            { opacity: 0, y: 8 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', clearProps: 'opacity,transform' },
            0.08,
          )
        }
      } else {
        timeline.fromTo(
          visualTargets,
          { clipPath: 'inset(-10% 100% -24% -3%)' },
          {
            clipPath: openMask,
            duration: 1.05,
            stagger: owner.matches('.statement') ? 0.08 : 0,
            ease: 'power3.out',
            onStart: () => { gsap.set(visualTargets, { willChange: 'clip-path' }) },
            clearProps: 'clipPath,willChange',
          },
        )
      }
      if (owner.matches('.statement')) {
        timeline.fromTo(owner, { '--line': 0 }, { '--line': 1, duration: 1.05, ease: 'power3.out' }, 0.2)
      }
      if (owner.closest('.epilogue')) {
        const backToTop = owner.closest('.epilogue')?.querySelector('.circle')
        if (backToTop) {
          timeline.fromTo(
            backToTop,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out', clearProps: 'opacity,transform' },
            0.16,
          )
        }
      }
    }
  }, [])
  useMotionContext(mainRef, setup)
}
