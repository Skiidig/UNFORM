/**
 * Harness-only simulation of the prefers-reduced-motion media feature.
 *
 * The available browser tooling cannot emulate media features, so the reduced
 * motion query is intercepted before the shared preference store initializes.
 * Every other media query delegates to the real implementation. This file is
 * never imported by production code.
 */

import { MOTION_PREFERENCE_QUERY } from '../../src/motion/motionPreferences'

type ChangeCallback = (event: MediaQueryListEvent) => void

let installed = false
let simulatedReduced = false
let originalMatchMedia: typeof window.matchMedia | null = null
let fakeMediaQueryList: MediaQueryList | null = null
const changeListeners = new Set<ChangeCallback>()

export function installPreferenceSimulation(initialReduced: boolean): void {
  if (installed) {
    setSimulatedReduced(initialReduced)
    return
  }

  originalMatchMedia = window.matchMedia.bind(window)
  const realMatchMedia = originalMatchMedia
  simulatedReduced = initialReduced

  const target = {
    matches: initialReduced,
    media: MOTION_PREFERENCE_QUERY,
    onchange: null,
    addEventListener(type: string, callback: ChangeCallback) {
      if (type === 'change') {
        changeListeners.add(callback)
      }
    },
    removeEventListener(type: string, callback: ChangeCallback) {
      if (type === 'change') {
        changeListeners.delete(callback)
      }
    },
    addListener(callback: ChangeCallback) {
      changeListeners.add(callback)
    },
    removeListener(callback: ChangeCallback) {
      changeListeners.delete(callback)
    },
    dispatchEvent() {
      return false
    },
  }

  fakeMediaQueryList = target as unknown as MediaQueryList

  window.matchMedia = (query: string) => {
    if (query === MOTION_PREFERENCE_QUERY) {
      return fakeMediaQueryList ?? (target as unknown as MediaQueryList)
    }

    return realMatchMedia(query)
  }

  installed = true
}

export function setSimulatedReduced(reduced: boolean): void {
  if (!fakeMediaQueryList) {
    return
  }

  simulatedReduced = reduced
  const target = fakeMediaQueryList as unknown as { matches: boolean }

  if (target.matches === reduced) {
    return
  }

  target.matches = reduced

  for (const listener of Array.from(changeListeners)) {
    listener({
      matches: reduced,
      media: MOTION_PREFERENCE_QUERY,
    } as MediaQueryListEvent)
  }
}

export function getSimulatedReduced(): boolean {
  return simulatedReduced
}

export function getActualBrowserReduced(): boolean {
  const query = (originalMatchMedia ?? window.matchMedia.bind(window))(
    MOTION_PREFERENCE_QUERY,
  )
  return query.matches
}

export function getSimulatedListenerCount(): number {
  return changeListeners.size
}
