import { useCallback, useLayoutEffect, useRef, type RefObject } from 'react'
import { gsap, ScrollTrigger } from '../../motion/gsap'
import { getMotionPreference } from '../../motion/motionPreferences'
import { useMotionContext, type MotionSetup } from '../../motion/useMotionContext'
import { useMotionPreference } from '../../motion/useMotionPreference'
import { ART_WIDTH, buildGeoStates, clamp, impulse, smoothstep } from './motionGeometry'

export const MOTION_CHAPTERS = [
  {
    kind: 'blue',
    start: 0,
    pose: 0,
    meta: 'CHAPTER 01 / FORM',
    label: 'CHAPTER 01 / FORM — NOTHING STANDS STILL',
    title: 'NOTHING STANDS STILL',
    body: 'Ordered geometry establishes a rhythm. The frame holds, for now.',
    announcement: 'Chapter one of three. Nothing Stands Still. Form.',
  },
  {
    kind: 'orange',
    start: 0.34,
    pose: 0.61,
    meta: 'CHAPTER 02 / SHIFT',
    label: 'CHAPTER 02 / SHIFT — BREAK THE FRAME',
    title: 'BREAK THE FRAME',
    body: 'The system fractures, changes proportion and refuses the grid.',
    announcement: 'Chapter two of three. Break the Frame. Shift.',
  },
  {
    kind: 'white',
    start: 0.7,
    pose: 1,
    meta: 'CHAPTER 03 / UNFORM',
    label: 'CHAPTER 03 / UNFORM — BEYOND FORM',
    title: 'BEYOND FORM',
    body: 'The fragments rebuild as a new modular structure, ready for the work.',
    announcement: 'Chapter three of three. Beyond Form. Unform.',
  },
] as const

type ChapterIndex = 0 | 1 | 2

function chapterAt(progress: number): ChapterIndex {
  return progress < MOTION_CHAPTERS[1].start ? 0 : progress < MOTION_CHAPTERS[2].start ? 1 : 2
}

function drawFrames(frames: NodeListOf<SVGRectElement>, states: readonly string[]) {
  states.forEach((transform, index) => frames[index]?.setAttribute('transform', transform))
}

function viewBox(height: number): string {
  return `0 0 ${ART_WIDTH} ${height}`
}

function renderTypography(stage: HTMLElement, progress: number, width: number) {
  const room = clamp((width - 330) / 1100, 0.06, 1.2)
  const split = impulse(0.19, 0.345, 0.53, progress)
  const recoil = 0.55 * impulse(0.34, 0.465, 0.60, progress)
  const burst = impulse(0.425, 0.59, 0.76, progress)
  const register = impulse(0.60, 0.77, 0.96, progress)
  const release = smoothstep(0.88, 1, progress)
  const styles = {
    '--in-x': `${((76 * split - 70 * burst + 24 * register) * room).toFixed(2)}px`,
    '--in-y': `${(-48 * split + 19 * recoil - 56 * burst - 12 * register - 18 * release).toFixed(2)}px`,
    '--in-r': `${((-6 * split + 3 * recoil - 5 * burst) * (0.55 + room * 0.45)).toFixed(2)}deg`,
    '--in-s': (1 + 0.045 * split - 0.12 * recoil + 0.14 * burst).toFixed(3),
    '--mo-x': `${((-96 * split - 28 * recoil + 140 * burst - 42 * register) * room).toFixed(2)}px`,
    '--mo-y': `${((18 + 31 * room) * split - 20 * recoil + (38 + 34 * room) * burst + 13 * register - 12 * release).toFixed(2)}px`,
    '--mo-r': `${((6 * split - 2 * recoil - 6 * burst) * (0.52 + room * 0.48)).toFixed(2)}deg`,
    '--mo-s': (1 - 0.15 * recoil + 0.115 * burst * room).toFixed(3),
    '--wipe-orange': `${(-30 + 152 * smoothstep(0.25, 0.46, progress)).toFixed(2)}%`,
    '--wipe-white': `${(130 - 152 * smoothstep(0.59, 0.795, progress)).toFixed(2)}%`,
  }

  Object.entries(styles).forEach(([name, value]) => stage.style.setProperty(name, value))
}

// Map each chapter to the scrollable part of the static reading layout. The
// final chapter can be shorter than the viewport, so use the true page end
// and place chapter boundaries where the next chapter has become visible.
function staticScrollStops(chapters: NodeListOf<HTMLElement>, headerHeight: number) {
  const scroll = window.scrollY
  const viewport = document.documentElement.clientHeight
  const start = scroll + chapters.item(0).getBoundingClientRect().top - headerHeight
  const end = Math.max(start, scroll + chapters.item(2).getBoundingClientRect().bottom - viewport)
  const span = end - start
  const lead = Math.max(0, (viewport - headerHeight) * 0.35)
  const second = clamp(
    scroll + chapters.item(1).getBoundingClientRect().top - headerHeight - lead,
    start + span * 0.1,
    start + span * 0.7,
  )
  const third = clamp(
    scroll + chapters.item(2).getBoundingClientRect().top - headerHeight - lead,
    second + span * 0.1,
    end - span * 0.1,
  )
  return [start, second, third, end] as const
}

function staticProgress(chapters: NodeListOf<HTMLElement>, headerHeight: number): number | null {
  const position = window.scrollY
  const stops = staticScrollStops(chapters, headerHeight)
  if (position < stops[0] - 1 || position > stops[3] + 1) return null

  const index: ChapterIndex = position < stops[1] ? 0 : position < stops[2] ? 1 : 2
  const segmentEnd = stops[index + 1] ?? stops[3]
  const ratio = clamp((position - stops[index]) / Math.max(1, segmentEnd - stops[index]), 0, 1)
  const start = MOTION_CHAPTERS[index].start
  const end = MOTION_CHAPTERS[index + 1]?.start ?? 1
  return start + (end - start) * ratio
}

export function useInMotionChoreography(
  rootRef: RefObject<HTMLElement | null>,
  headerRef: RefObject<HTMLElement | null>,
) {
  const preference = useMotionPreference()
  const returningFromStatic = useRef(false)
  const staticAnchor = useRef<{ position: number; progress: number } | null>(null)

  // The actual sticky offset is local to this section, leaving the hero's sizing token intact.
  useLayoutEffect(() => {
    const root = rootRef.current
    const header = headerRef.current
    if (!root || !header) return

    const staticArt = Array.from(root.querySelectorAll<SVGSVGElement>('.motion__static-art svg'))
    const measure = () => {
      root.style.setProperty('--motion-header-height', `${header.getBoundingClientRect().height}px`)
      MOTION_CHAPTERS.forEach(({ pose }, index) => {
        const art = staticArt[index]
        if (!art) return

        const { width, height } = art.getBoundingClientRect()
        if (width <= 0 || height <= 0) return

        const artHeight = ART_WIDTH * height / width
        art.setAttribute('viewBox', viewBox(artHeight))
        drawFrames(art.querySelectorAll('.motion__geo'), buildGeoStates(pose, artHeight))
      })
    }

    measure()
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure)
      return () => window.removeEventListener('resize', measure)
    }

    const observer = new ResizeObserver(measure)
    observer.observe(header)
    staticArt.forEach((art) => observer.observe(art))
    return () => observer.disconnect()
  }, [headerRef, rootRef])

  useLayoutEffect(() => {
    if (preference === 'reduced') returningFromStatic.current = true
  }, [preference])

  const setup = useCallback<MotionSetup<HTMLElement>>((context, root) => {
    const header = headerRef.current
    const scroller = root.querySelector<HTMLElement>('.motion__scroller')
    const stage = root.querySelector<HTMLElement>('.motion__stage')
    const sticky = root.querySelector<HTMLElement>('.motion__sticky')
    const announcer = root.querySelector<HTMLElement>('.motion__announcer')
    const chapters = root.querySelectorAll<HTMLElement>('.motion__static-chapter')
    if (!header || !scroller || !stage || !sticky || !announcer || chapters.length !== 3) return

    const layers = Array.from(stage.querySelectorAll('svg'), (svg) => ({
      svg,
      frames: svg.querySelectorAll<SVGRectElement>('.motion__geo'),
      pointer: svg.querySelector('.motion__pointer'),
    }))
    const travel = () => scroller.getBoundingClientRect().height - sticky.getBoundingClientRect().height
    const originalScroll = window.scrollY
    const previousAnchor = returningFromStatic.current
    const saved = staticAnchor.current
    // The marquee can reflow above this section during a media change. Reuse
    // the exact kinetic progress if the reader stayed at the mapped position.
    const previousProgress = previousAnchor
      ? saved && Math.abs(originalScroll - saved.position) <= 1
        ? saved.progress
        : staticProgress(chapters, header.getBoundingClientRect().height)
      : null
    let stageWidth = 0
    let stageHeight = 0
    let stageLeft = 0
    let stickyTop = 0
    let artHeight = 0
    let renderedProgress = -1
    let currentChapter = 0
    let observer: ResizeObserver | undefined
    const listeners = new AbortController()

    context.add(() => () => {
      const headerHeight = header.getBoundingClientRect().height
      const rootTop = root.getBoundingClientRect().top
      const preserveChapter = getMotionPreference() === 'reduced' && root.isConnected &&
        rootTop <= headerHeight + 1 && rootTop + scroller.offsetHeight > headerHeight
      const progress = Math.max(0, renderedProgress)

      observer?.disconnect()
      listeners.abort()
      delete root.dataset.kinetic
      delete root.dataset.surface
      root.style.removeProperty('--p')
      stage.removeAttribute('style')
      announcer.textContent = ''
      for (const { pointer } of layers) pointer?.removeAttribute('transform')

      if (preserveChapter) {
        const stops = staticScrollStops(chapters, headerHeight)
        const index = chapterAt(progress)
        const start = MOTION_CHAPTERS[index].start
        const end = MOTION_CHAPTERS[index + 1]?.start ?? 1
        const ratio = (progress - start) / (end - start)
        const segmentEnd = stops[index + 1] ?? stops[3]
        const top = stops[index] + (segmentEnd - stops[index]) * ratio
        window.scrollTo({ top, behavior: 'instant' })
        staticAnchor.current = { position: window.scrollY, progress }
      }
    })

    root.style.setProperty('--motion-header-height', `${header.getBoundingClientRect().height}px`)
    root.dataset.kinetic = 'true'

    const render = ({ progress }: ScrollTrigger) => {
      if (progress === renderedProgress || !stageWidth || !artHeight) return

      renderedProgress = progress
      const states = buildGeoStates(progress, artHeight)
      for (const { frames } of layers) drawFrames(frames, states)
      renderTypography(stage, progress, stageWidth)
      root.style.setProperty('--p', progress.toFixed(4))
      const chapter = chapterAt(progress)
      const { kind: surface } = MOTION_CHAPTERS[chapter]
      if (root.dataset.surface !== surface) root.dataset.surface = surface
      drawPointer()

      if (chapter !== currentChapter) {
        currentChapter = chapter
        announcer.textContent = MOTION_CHAPTERS[chapter].announcement
      }
    }

    const measure = () => {
      const size = stage.getBoundingClientRect()
      stageWidth = size.width
      stageHeight = size.height
      stageLeft = size.left
      stickyTop = header.getBoundingClientRect().height
      artHeight = stageWidth > 0 ? ART_WIDTH * stageHeight / stageWidth : 0
      for (const { svg } of layers) svg.setAttribute('viewBox', viewBox(artHeight))
      renderedProgress = -1
    }

    const hover = window.matchMedia('(hover: hover) and (pointer: fine)')
    const pointer = { x: 0, y: 0 }
    let lastPointerTransform = ''
    const drawPointer = () => {
      const tension = impulse(0, 0.24, 0.78, renderedProgress)
      const x = (pointer.x * 30 * tension).toFixed(2)
      const y = (pointer.y * 21 * tension).toFixed(2)
      const transform = `translate(${x} ${y})`
      if (transform !== lastPointerTransform) {
        for (const layer of layers) layer.pointer?.setAttribute('transform', transform)
        lastPointerTransform = transform
      }
    }
    const pointerOptions = { duration: 1.02, ease: 'sine.out', onUpdate: drawPointer }
    const pointerX = gsap.quickTo(pointer, 'x', pointerOptions)
    const pointerY = gsap.quickTo(pointer, 'y', pointerOptions)
    const resetPointer = () => {
      pointerX(0)
      pointerY(0)
    }

    measure()
    const trigger = ScrollTrigger.create({
      trigger: scroller,
      start: () => `top ${header.getBoundingClientRect().height}px`,
      end: () => `+=${travel()}`,
      onUpdate: render,
      onRefresh: (self) => {
        measure()
        render(self)
      },
      onLeave: resetPointer,
      onLeaveBack: resetPointer,
    })

    const options = { signal: listeners.signal }
    stage.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse' || !hover.matches || !trigger.isActive ||
        renderedProgress > 0.78 || !stageWidth || !stageHeight) return

      pointerX(clamp((event.clientX - stageLeft) / stageWidth * 2 - 1, -1, 1))
      pointerY(clamp((event.clientY - stickyTop) / stageHeight * 2 - 1, -1, 1))
    }, options)
    stage.addEventListener('pointerleave', resetPointer, options)
    stage.addEventListener('pointercancel', resetPointer, options)
    hover.addEventListener('change', resetPointer, options)
    window.addEventListener('blur', resetPointer, options)

    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => trigger.refresh())
      observer.observe(sticky)
    }

    if (previousAnchor) {
      const top = previousProgress === null
        ? originalScroll
        : trigger.start + (trigger.end - trigger.start) * previousProgress
      window.scrollTo({ top, behavior: 'instant' })
    }
    returningFromStatic.current = false
    staticAnchor.current = null
    trigger.update()
    render(trigger)
  }, [headerRef])

  useMotionContext(rootRef, setup)
}
