import type { ScrollToOptions } from 'lenis'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap'

/**
 * Minimal application-level scrolling API. Sections receive this surface, not
 * the Lenis instance, so they cannot create competing instances or rewire the
 * scroll clock.
 */
export type ScrollRuntime = {
  readonly scrollTo: (
    target: number | string | HTMLElement,
    options?: ScrollToOptions,
  ) => void
  readonly refresh: () => void
}

type ActiveRuntime = {
  readonly api: ScrollRuntime
  readonly dispose: () => void
}

/**
 * GSAP 3.15.1 defaults, verified in gsap-core.js: `_lagThreshold = 500`,
 * `_adjustedLag = 33`. Passing `0` disables lag smoothing by converting the
 * threshold to Infinity.
 */
const GSAP_LAG_SMOOTHING_DEFAULT_THRESHOLD = 500
const GSAP_LAG_SMOOTHING_DEFAULT_ADJUSTED_LAG = 33

let activeRuntime: ActiveRuntime | null = null

/** Returns the shell-owned runtime, or null when it is absent or disposed. */
export function getScrollRuntime(): ScrollRuntime | null {
  return activeRuntime?.api ?? null
}

/**
 * Starts the single application scroll runtime and returns its teardown.
 *
 * The caller owns the lifetime: invoke this from one application-level effect
 * and call the returned function on cleanup. Every resource created here is
 * tracked locally, so cleanup is safe after a partial initialization failure
 * and never touches section contexts or their ScrollTriggers.
 */
export function startScrollRuntime(): () => void {
  if (activeRuntime) {
    console.error(
      '[motion] Scroll runtime is already active. The duplicate start request was ignored.',
    )
    return () => {}
  }

  let lenis: Lenis | null = null
  let tickerCallback: ((time: number) => void) | null = null
  let refreshFrame = 0
  let disposed = false

  const onLenisScroll = () => {
    ScrollTrigger.update()
  }

  const dispose = () => {
    if (disposed) {
      return
    }

    disposed = true

    if (refreshFrame !== 0) {
      cancelAnimationFrame(refreshFrame)
      refreshFrame = 0
    }

    if (tickerCallback) {
      gsap.ticker.remove(tickerCallback)
      tickerCallback = null
    }

    if (lenis) {
      lenis.off('scroll', onLenisScroll)
      lenis.destroy()
      lenis = null
    }

    // GSAP exposes no getter for the previous policy. Restore its documented
    // defaults rather than pretending an arbitrary prior value is recoverable.
    gsap.ticker.lagSmoothing(
      GSAP_LAG_SMOOTHING_DEFAULT_THRESHOLD,
      GSAP_LAG_SMOOTHING_DEFAULT_ADJUSTED_LAG,
    )

    if (activeRuntime?.dispose === dispose) {
      activeRuntime = null
    }
  }

  const scheduleRefresh = () => {
    if (disposed || refreshFrame !== 0) {
      return
    }

    refreshFrame = requestAnimationFrame(() => {
      refreshFrame = 0

      if (!disposed) {
        ScrollTrigger.refresh()
      }
    })
  }

  try {
    const instance = new Lenis({ autoRaf: false })
    lenis = instance

    instance.on('scroll', onLenisScroll)

    tickerCallback = (time: number) => {
      instance.raf(time * 1000)
    }
    gsap.ticker.add(tickerCallback)
    gsap.ticker.lagSmoothing(0)

    scheduleRefresh()

    if (document.fonts) {
      void document.fonts.ready
        .then(() => {
          scheduleRefresh()
        })
        .catch((error: unknown) => {
          console.error('[motion] Font readiness check failed.', error)
        })
    }

    activeRuntime = {
      api: {
        scrollTo: (target, options) => {
          if (disposed) {
            return
          }

          instance.scrollTo(target, options)
        },
        refresh: scheduleRefresh,
      },
      dispose,
    }

    return dispose
  } catch (error) {
    dispose()
    console.error(
      '[motion] Scroll runtime failed to initialize. Native scrolling remains available.',
      error,
    )
    return () => {}
  }
}
