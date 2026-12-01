import { useLayoutEffect, useRef, type RefObject } from 'react'
import { gsap } from '../motion/gsap'
import { useMotionPreference } from '../motion/useMotionPreference'
import { artwork, clamp, type Surface } from './artwork'

type ArtworkState = Surface & {
  draw: (typeof artwork)[string]
  canvas: HTMLCanvasElement
  ratioX: number
  ratioY: number
  targetX: number
  targetY: number
  visible: boolean
  time: number
}

export function useArtwork(rootRef: RefObject<HTMLElement | null>, stageProgress: RefObject<number>) {
  const lastFrames = useRef(new WeakMap<HTMLCanvasElement, Pick<ArtworkState, 'time' | 'x' | 'y'>>())
  const moving = useMotionPreference() === 'full'

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const states = new Map<Element, ArtworkState>()
    const frames = lastFrames.current
    const visible = new Set<ArtworkState>()
    const events = new AbortController()
    let ticking = false

    function render(state: ArtworkState) {
      const { context, canvas } = state
      if (!state.width || !state.height) return
      context.setTransform(1, 0, 0, 1, 0, 0)
      context.clearRect(0, 0, canvas.width, canvas.height)
      context.setTransform(state.ratioX, 0, 0, state.ratioY, 0, 0)
      const progress = moving ? stageProgress.current : 0
      state.draw?.(state, state.time, progress)
    }

    function tick(_time: number, deltaMs: number) {
      const seconds = Math.min(deltaMs / 1000, 0.05)
      const damping = 1 - Math.exp(-seconds * 2.6)
      for (const state of visible) {
        state.time += seconds * 0.88
        state.x += (state.targetX - state.x) * damping
        state.y += (state.targetY - state.y) * damping
        render(state)
      }
    }

    function syncTicker() {
      const active = moving && !document.hidden && visible.size > 0
      if (active === ticking) return
      ticking = active
      if (ticking) gsap.ticker.add(tick)
      else gsap.ticker.remove(tick)
    }

    function resize(state: ArtworkState, width: number, height: number) {
      if (width === 0 || height === 0) return
      state.width = width
      state.height = height
      const ratio = Math.min(window.devicePixelRatio || 1, 1.6)
      const pixelWidth = Math.max(1, Math.round(width * ratio))
      const pixelHeight = Math.max(1, Math.round(height * ratio))
      if (state.canvas.width !== pixelWidth) state.canvas.width = pixelWidth
      if (state.canvas.height !== pixelHeight) state.canvas.height = pixelHeight
      state.ratioX = pixelWidth / width
      state.ratioY = pixelHeight / height
      if (state.visible && !document.hidden) render(state)
    }

    const sizes = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const state = states.get(entry.target)
        if (state) resize(state, entry.contentRect.width, entry.contentRect.height)
      }
    })
    const intersection = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const state = states.get(entry.target)
        if (!state) continue
        state.visible = entry.isIntersecting
        if (state.visible) {
          visible.add(state)
          if (!document.hidden) render(state)
        } else {
          visible.delete(state)
        }
      }
      syncTicker()
    })

    for (const canvas of root.querySelectorAll<HTMLCanvasElement>('canvas[data-art]')) {
      const draw = artwork[canvas.dataset.art ?? '']
      const context = canvas.getContext('2d')
      if (!draw || !context) continue
      const state: ArtworkState = {
        context, draw, canvas,
        width: 0, height: 0, ratioX: 1, ratioY: 1,
        targetX: 0, targetY: 0, visible: false,
        ...(frames.get(canvas) ?? { time: 0, x: 0, y: 0 }),
      }
      states.set(canvas, state)
      sizes.observe(canvas)
      intersection.observe(canvas)

      if (moving && canvas.dataset.art !== 'interlude') {
        const target = canvas.parentElement
        target?.addEventListener('pointermove', (event) => {
          if (event.pointerType === 'touch') return
          const rect = canvas.getBoundingClientRect()
          if (rect.width === 0 || rect.height === 0) return
          state.targetX = clamp((event.clientX - rect.left) / rect.width) - 0.5
          state.targetY = clamp((event.clientY - rect.top) / rect.height) - 0.5
        }, { passive: true, signal: events.signal })
        target?.addEventListener('pointerleave', () => {
          state.targetX = 0
          state.targetY = 0
        }, { signal: events.signal })
      }
    }

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !moving) {
        for (const state of visible) render(state)
      }
      syncTicker()
    }, { signal: events.signal })

    return () => {
      for (const [canvas, { time, x, y }] of states) {
        if (canvas instanceof HTMLCanvasElement) frames.set(canvas, { time, x, y })
      }
      sizes.disconnect()
      intersection.disconnect()
      events.abort()
      gsap.ticker.remove(tick)
    }
  }, [moving, rootRef, stageProgress])
}
