import { useCallback, useLayoutEffect, useRef, type RefObject } from 'react'
import { gsap, ScrollTrigger } from '../../motion/gsap'
import { useMotionContext } from '../../motion/useMotionContext'
import { useMotionPreference } from '../../motion/useMotionPreference'
import {
  STATIC_FIELD_TRANSFORM,
  frameOpeningState,
  scrollFieldTransform,
  scrollFrameTransform,
  scrollTitleOffset,
} from './heroMotion'

const FIELD_DURATION = 2.14
const FONT_WAIT_MS = 220
const REQUIRED_FACES = ['400 1em "Archivo Black"', '900 1em "Archivo"']
let entrancePlayedInDocument = false
let entranceOwner: symbol | undefined

export function useHeroMotion(rootRef: RefObject<HTMLElement | null>): void {
  const preference = useMotionPreference()
  const ownerRef = useRef(Symbol())

  const setup = useCallback((context: gsap.Context, root: HTMLElement) => {
    const field = root.querySelector<HTMLElement>('.hero__field')
    const fieldScroll = root.querySelector<SVGGElement>('.hero__field-scroll')
    const frameMotions = root.querySelectorAll<SVGGElement>('.hero__frame-motion')
    const frameOpens = root.querySelectorAll<SVGGElement>('.hero__frame-open')
    const glyphs = root.querySelectorAll<HTMLElement>('.hero__glyph')
    const copy = root.querySelector<HTMLElement>('.hero__copy-text')
    const title = root.querySelector<HTMLElement>('.hero__title')
    if (!field || !fieldScroll || !title || !copy || !frameOpens.length) return

    const listeners = new AbortController()
    let disposed = false
    let fontTimer = 0
    let openingFrame = 0
    const owner = ownerRef.current
    let opening = !entrancePlayedInDocument &&
      (entranceOwner === undefined || entranceOwner === owner) &&
      window.scrollY <= 1 && !window.location.hash
    let scrollProgress = 0

    const clearFrames = () => frameOpens.forEach((group) => {
      group.removeAttribute('transform')
      group.removeAttribute('opacity')
    })

    const resetField = () => {
      fieldScroll.setAttribute('transform', STATIC_FIELD_TRANSFORM)
      frameMotions.forEach((group) => group.removeAttribute('transform'))
      clearFrames()
      title.style.removeProperty('transform')
    }

    context.add(() => () => {
      disposed = true
      window.clearTimeout(fontTimer)
      window.cancelAnimationFrame(openingFrame)
      listeners.abort()
      resetField()
    })

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const pointerEase = { duration: 0.94, ease: 'sine.out' }
    const moveX = gsap.quickTo(field, 'x', pointerEase)
    const moveY = gsap.quickTo(field, 'y', pointerEase)
    const resetPointer = () => {
      moveX(0)
      moveY(0)
    }
    const { signal } = listeners
    root.addEventListener('pointermove', (event) => {
      if (opening || scrollProgress >= 0.85 || event.pointerType !== 'mouse' || !finePointer.matches) return
      const strength = 1 - scrollProgress
      moveX((event.clientX / window.innerWidth - 0.5) * 30 * strength)
      moveY((event.clientY / window.innerHeight - 0.5) * 21 * strength)
    }, { signal })
    root.addEventListener('pointerleave', resetPointer, { signal })
    root.addEventListener('pointercancel', resetPointer, { signal })
    window.addEventListener('blur', resetPointer, { signal })
    finePointer.addEventListener('change', resetPointer, { signal })

    // Separate layers own the scroll, assembly and pointer transforms.
    const applyScroll = ({ progress }: ScrollTrigger) => {
      scrollProgress = progress
      fieldScroll.setAttribute('transform', scrollFieldTransform(progress))
      frameMotions.forEach((group, index) => {
        group.setAttribute('transform', scrollFrameTransform(progress, index))
      })
      const offset = scrollTitleOffset(progress)
      title.style.transform = offset === 0 ? '' : 'translateY(' + offset + 'px)'
    }

    const scroll = ScrollTrigger.create({
      trigger: root,
      start: 0,
      end: () => Math.max(1, root.offsetHeight * 0.85),
      onUpdate: applyScroll,
      onRefresh: applyScroll,
      onLeave: resetPointer,
    })
    applyScroll(scroll)

    if (!opening) {
      entrancePlayedInDocument = true
      return
    }

    // The optical field starts on the first frame. Only the following type
    // sequence waits briefly for the local faces to avoid a fallback lockup.
    const fieldClock = { time: 0 }
    const drawOpening = () => frameOpens.forEach((group, index) => {
      const { transform, opacity } = frameOpeningState(fieldClock.time, index)
      group.setAttribute('transform', transform)
      group.setAttribute('opacity', String(opacity))
    })
    drawOpening()
    const assembly = gsap.to(fieldClock, {
      paused: true,
      time: FIELD_DURATION,
      duration: FIELD_DURATION,
      ease: 'none',
      onUpdate: drawOpening,
      onComplete: () => {
        entrancePlayedInDocument = true
        clearFrames()
        opening = false
      },
    })

    const letterStarts = [0.13, 0.205, 0.29, 0.385, 0.49, 0.605, 1.29]
    gsap.set(glyphs, {
      yPercent: (index: number) => index === 6 ? 132 : 120,
      skewY: (index: number) => index === 6 ? 0 : -4,
    })
    gsap.set(copy, { opacity: 0, y: 18 })

    const typeset = gsap.timeline({ paused: true })
    glyphs.forEach((glyph, index) => {
      const start = letterStarts[index] ?? 0
      const period = index === glyphs.length - 1
      typeset.to(glyph, {
        yPercent: 0,
        skewY: 0,
        duration: period ? 0.72 : 1,
        ease: period ? 'sine.inOut' : 'power2.inOut',
        clearProps: 'transform',
      }, start)
    })
    typeset.to(copy, {
      opacity: 1,
      y: 0,
      duration: 0.82,
      ease: 'sine.out',
      clearProps: 'transform,opacity',
    }, 1)

    const restoreOpening = (error: unknown) => {
      entrancePlayedInDocument = true
      assembly.kill()
      typeset.kill()
      opening = false
      resetField()
      for (const element of [...glyphs, copy]) {
        element.style.removeProperty('transform')
        element.style.removeProperty('opacity')
      }
      console.error('[motion] Hero entrance failed to start. Static composition restored.', error)
    }

    let started = false
    const startTypeset = () => {
      if (started || disposed) return
      started = true
      window.clearTimeout(fontTimer)

      try {
        typeset.play(0)
      } catch (error) {
        restoreOpening(error)
      }
    }

    // A StrictMode effect restart keeps the same owner. A later route mount
    // gets a new owner even if the first opening was interrupted.
    openingFrame = window.requestAnimationFrame(() => {
      entranceOwner = owner
      try {
        assembly.play(0)
      } catch (error) {
        restoreOpening(error)
        return
      }

      if (typeof document.fonts?.load === 'function') {
        fontTimer = window.setTimeout(startTypeset, FONT_WAIT_MS)
        Promise.all(REQUIRED_FACES.map((face) => document.fonts.load(face))).then(startTypeset, startTypeset)
      } else {
        startTypeset()
      }
    })
  }, [])

  useMotionContext(rootRef, setup)

  useLayoutEffect(() => {
    if (preference === 'reduced') entrancePlayedInDocument = true
  }, [preference])
}
