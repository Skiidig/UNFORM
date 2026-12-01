import { useLayoutEffect, useRef, type RefObject } from 'react'
import { gsap } from '../motion/gsap'
import { useMotionPreference } from '../motion/useMotionPreference'
import { artwork, clamp, type Surface } from './artwork'

// Cap per-canvas backing buffer at ~2.8 MP so ultrawide/4K displays keep
// razor-sharp ~1.0-1.5x density without saturating Skia Graphite fragment fill.
const MAX_CANVAS_PIXELS = 2_800_000

type ArtworkState = Surface & {
  kind: string
  draw: (typeof artwork)[string]
  canvas: HTMLCanvasElement
  ratioX: number
  ratioY: number
  targetX: number
  targetY: number
  midX: number
  midY: number
  rectLeft: number
  rectTop: number
  rectWidth: number
  rectHeight: number
  rectDirty: boolean
  visible: boolean
  visibleArea: number
  intersectionRatio: number
  pendingSeconds: number
  renderedOnce: boolean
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
    let lastNow = performance.now()
    let frameIndex = 0

    function render(state: ArtworkState) {
      const { context, canvas } = state
      if (!state.width || !state.height) return
      context.setTransform(1, 0, 0, 1, 0, 0)
      context.clearRect(0, 0, canvas.width, canvas.height)
      context.setTransform(state.ratioX, 0, 0, state.ratioY, 0, 0)
      const progress = moving ? stageProgress.current : 0
      state.draw?.(state, state.time, progress)
      state.renderedOnce = true
    }

    function advanceState(state: ArtworkState, seconds: number) {
      const leadDamp = 1 - Math.exp(-seconds * 10)
      const followDamp = 1 - Math.exp(-seconds * 4.2)
      state.time += seconds * 0.88
      state.midX += (state.targetX - state.midX) * leadDamp
      state.midY += (state.targetY - state.midY) * leadDamp
      state.x += (state.midX - state.x) * followDamp
      state.y += (state.midY - state.y) * followDamp
    }

    function selectPrimary(): ArtworkState | null {
      let primary: ArtworkState | null = null
      let bestArea = -1
      for (const state of visible) {
        if (state.kind === 'stage') return state
        if (state.visibleArea > bestArea) {
          bestArea = state.visibleArea
          primary = state
        }
      }
      return primary
    }

    function tick() {
      const now = performance.now()
      const seconds = Math.min(Math.max(0, (now - lastNow) / 1000), 0.05)
      lastNow = now
      frameIndex++

      const primary = selectPrimary()
      for (const state of visible) {
        state.pendingSeconds += seconds
        const isSecondary = state !== primary && state.intersectionRatio < 0.45
        if (isSecondary && (frameIndex & 1) === 1 && state.renderedOnce) {
          continue
        }
        const dt = state.pendingSeconds
        state.pendingSeconds = 0
        advanceState(state, dt)
        render(state)
      }
    }

    function syncTicker() {
      const active = moving && !document.hidden && visible.size > 0
      if (active === ticking) return
      ticking = active
      if (ticking) {
        lastNow = performance.now()
        gsap.ticker.add(tick)
      } else {
        gsap.ticker.remove(tick)
      }
    }

    function resize(state: ArtworkState, width: number, height: number) {
      if (width === 0 || height === 0) return
      state.width = width
      state.height = height
      state.rectDirty = true
      const dpr = Math.min(window.devicePixelRatio || 1, 1.6)
      const area = width * height
      const maxRatio = area > 0 ? Math.sqrt(MAX_CANVAS_PIXELS / area) : dpr
      const ratio = Math.max(0.75, Math.min(dpr, maxRatio))
      const pixelWidth = Math.max(1, Math.round(width * ratio))
      const pixelHeight = Math.max(1, Math.round(height * ratio))
      if (state.canvas.width !== pixelWidth) state.canvas.width = pixelWidth
      if (state.canvas.height !== pixelHeight) state.canvas.height = pixelHeight
      state.ratioX = pixelWidth / width
      state.ratioY = pixelHeight / height
      state.ratio = (state.ratioX + state.ratioY) * 0.5
      if ((state.visible || !state.renderedOnce) && !document.hidden) render(state)
    }

    const markRectsDirty = () => {
      for (const state of states.values()) state.rectDirty = true
    }
    window.addEventListener('scroll', markRectsDirty, { passive: true, signal: events.signal })
    window.addEventListener('resize', markRectsDirty, { passive: true, signal: events.signal })

    const sizes = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const state = states.get(entry.target)
        if (state) resize(state, entry.contentRect.width, entry.contentRect.height)
      }
    })

    const headerHeight = document.getElementById('site-header')?.offsetHeight ?? 58
    const intersection = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const state = states.get(entry.target)
        if (!state) continue
        const rect = entry.intersectionRect
        const area = rect.width * rect.height
        const meaningful = entry.isIntersecting && (rect.height >= 24 || entry.intersectionRatio >= 0.03)
        state.visible = meaningful
        state.visibleArea = meaningful ? area : 0
        state.intersectionRatio = entry.intersectionRatio
        if (meaningful) {
          state.pendingSeconds = 0
          visible.add(state)
          if (!document.hidden) render(state)
        } else {
          visible.delete(state)
          state.pendingSeconds = 0
          state.targetX = 0
          state.targetY = 0
          if (entry.isIntersecting && !state.renderedOnce && !document.hidden) {
            render(state)
          }
        }
      }
      syncTicker()
    }, {
      rootMargin: `-${headerHeight}px 0px 0px 0px`,
      threshold: [0, 0.03, 0.15, 0.35, 0.6],
    })

    for (const canvas of root.querySelectorAll<HTMLCanvasElement>('canvas[data-art]')) {
      const kind = canvas.dataset.art ?? ''
      const draw = artwork[kind]
      const context = canvas.getContext('2d')
      if (!draw || !context) continue
      const saved = frames.get(canvas) ?? { time: 0, x: 0, y: 0 }
      const state: ArtworkState = {
        kind, context, draw, canvas,
        width: 0, height: 0, ratio: 1, ratioX: 1, ratioY: 1,
        targetX: 0, targetY: 0,
        midX: saved.x, midY: saved.y,
        rectLeft: 0, rectTop: 0, rectWidth: 0, rectHeight: 0, rectDirty: true,
        visible: false, visibleArea: 0, intersectionRatio: 0,
        pendingSeconds: 0, renderedOnce: false,
        ...saved,
      }
      states.set(canvas, state)
      sizes.observe(canvas)
      intersection.observe(canvas)

      if (moving && kind !== 'interlude') {
        const target = canvas.parentElement
        const refreshRect = () => {
          const rect = canvas.getBoundingClientRect()
          state.rectLeft = rect.left
          state.rectTop = rect.top
          state.rectWidth = rect.width
          state.rectHeight = rect.height
          state.rectDirty = false
        }
        target?.addEventListener('pointerenter', (event) => {
          if (event.pointerType === 'touch') return
          refreshRect()
        }, { passive: true, signal: events.signal })
        target?.addEventListener('pointermove', (event) => {
          if (event.pointerType === 'touch') return
          if (state.rectDirty) refreshRect()
          if (state.rectWidth === 0 || state.rectHeight === 0) return
          state.targetX = clamp((event.clientX - state.rectLeft) / state.rectWidth) - 0.5
          state.targetY = clamp((event.clientY - state.rectTop) / state.rectHeight) - 0.5
        }, { passive: true, signal: events.signal })
        target?.addEventListener('pointerleave', () => {
          state.targetX = 0
          state.targetY = 0
        }, { signal: events.signal })
      }
    }

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        lastNow = performance.now()
        for (const state of visible) state.pendingSeconds = 0
        if (!moving) {
          for (const state of visible) render(state)
        }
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
