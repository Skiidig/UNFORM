/**
 * Harness-only instrumentation around the installed libraries.
 *
 * It observes Lenis instances, scroll subscriptions, GSAP ticker callbacks, and
 * lag-smoothing calls. Production modules expose no test counters, so these are
 * measured by delegating wrappers installed before the harness renders. This
 * file is never imported by production code.
 */

import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '../../src/motion/gsap'

export type LagCall = [number | boolean, number | undefined]

export type InstrumentationSnapshot = {
  readonly lenisLive: number
  readonly lenisDestroyed: number
  readonly scrollSubscriptionsAdded: number
  readonly scrollSubscriptionsRemoved: number
  readonly tickerAdds: number
  readonly tickerRemoves: number
  readonly tickerOwnedActive: number
  readonly tickerTotalListeners: number
  readonly lagCalls: LagCall[]
  readonly refreshEvents: number
  readonly lenisScroll: number | null
  readonly lenisLimit: number | null
  readonly lenisReducedMotion: boolean | null
}

export type Instrumentation = {
  readonly snapshot: () => InstrumentationSnapshot
  readonly failNextRuntimeInit: (count?: number) => void
}

type InstrumentedWindow = Window & {
  __unfMotionInstrumentation?: Instrumentation
}

type LenisPrototype = {
  on: (
    event: 'scroll' | 'virtual-scroll',
    callback: (instance: Lenis) => void,
  ) => () => void
  off: (
    event: 'scroll' | 'virtual-scroll',
    callback: (instance: Lenis) => void,
  ) => void
  destroy: () => void
}

function createInstrumentation(): Instrumentation {
  const liveInstances = new Set<Lenis>()
  const ownedTickerCallbacks = new Set<unknown>()
  const lagCalls: LagCall[] = []

  const counters = {
    lenisDestroyed: 0,
    scrollAdded: 0,
    scrollRemoved: 0,
    tickerAdds: 0,
    tickerRemoves: 0,
    refreshEvents: 0,
  }

  let addingTickerCallback = false
  let failTickerAdds = 0

  const tickerAddOriginal = gsap.ticker.add.bind(gsap.ticker)
  const tickerRemoveOriginal = gsap.ticker.remove.bind(gsap.ticker)
  const lagSmoothingOriginal = gsap.ticker.lagSmoothing.bind(gsap.ticker)

  gsap.ticker.add = ((
    callback: Parameters<typeof tickerAddOriginal>[0],
    once?: boolean,
    prioritize?: boolean,
  ) => {
    if (failTickerAdds > 0) {
      failTickerAdds -= 1
      throw new Error('Injected scroll runtime failure from the motion harness')
    }

    counters.tickerAdds += 1
    addingTickerCallback = true

    let result: ReturnType<typeof tickerAddOriginal>

    try {
      result = tickerAddOriginal(callback, once, prioritize)
    } finally {
      addingTickerCallback = false
    }

    ownedTickerCallbacks.add(callback)
    return result
  }) as typeof tickerAddOriginal

  gsap.ticker.remove = ((
    callback: Parameters<typeof tickerRemoveOriginal>[0],
  ) => {
    if (!addingTickerCallback) {
      counters.tickerRemoves += 1
      ownedTickerCallbacks.delete(callback)
    }

    tickerRemoveOriginal(callback)
  }) as typeof tickerRemoveOriginal

  gsap.ticker.lagSmoothing = (
    threshold: number | boolean,
    adjustedLag?: number,
  ) => {
    lagCalls.push([threshold, adjustedLag])
    lagSmoothingOriginal(threshold, adjustedLag)
  }

  const lenisProto = Lenis.prototype as unknown as LenisPrototype
  const lenisOnOriginal = lenisProto.on
  const lenisOffOriginal = lenisProto.off
  const lenisDestroyOriginal = lenisProto.destroy

  lenisProto.on = function (
    this: Lenis,
    event: 'scroll' | 'virtual-scroll',
    callback: (instance: Lenis) => void,
  ) {
    if (event === 'scroll') {
      counters.scrollAdded += 1
      liveInstances.add(this)
    }

    return lenisOnOriginal.call(this, event, callback)
  }

  lenisProto.off = function (
    this: Lenis,
    event: 'scroll' | 'virtual-scroll',
    callback: (instance: Lenis) => void,
  ) {
    if (event === 'scroll') {
      counters.scrollRemoved += 1
    }

    lenisOffOriginal.call(this, event, callback)
  }

  lenisProto.destroy = function (this: Lenis) {
    counters.lenisDestroyed += 1
    liveInstances.delete(this)
    lenisDestroyOriginal.call(this)
  }

  ScrollTrigger.addEventListener('refresh', () => {
    counters.refreshEvents += 1
  })

  return {
    snapshot: () => {
      const instance = Array.from(liveInstances)[0]
      const ticker = gsap.ticker as unknown as { _listeners?: unknown[] }

      return {
        lenisLive: liveInstances.size,
        lenisDestroyed: counters.lenisDestroyed,
        scrollSubscriptionsAdded: counters.scrollAdded,
        scrollSubscriptionsRemoved: counters.scrollRemoved,
        tickerAdds: counters.tickerAdds,
        tickerRemoves: counters.tickerRemoves,
        tickerOwnedActive: ownedTickerCallbacks.size,
        tickerTotalListeners: ticker._listeners?.length ?? -1,
        lagCalls: lagCalls.map(([threshold, adjustedLag]) => [
          threshold,
          adjustedLag,
        ]),
        refreshEvents: counters.refreshEvents,
        lenisScroll: instance?.scroll ?? null,
        lenisLimit: instance?.limit ?? null,
        lenisReducedMotion: instance?.prefersReducedMotion ?? null,
      }
    },
    failNextRuntimeInit: (count = 2) => {
      failTickerAdds = count
    },
  }
}

const instrumentedWindow = window as InstrumentedWindow

export const instrumentation =
  instrumentedWindow.__unfMotionInstrumentation ?? createInstrumentation()

if (!instrumentedWindow.__unfMotionInstrumentation) {
  instrumentedWindow.__unfMotionInstrumentation = instrumentation
}
