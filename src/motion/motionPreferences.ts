/** The system preference always takes priority over the optional site setting. */
export type MotionPreference = 'full' | 'reduced'

export const MOTION_PREFERENCE_QUERY = '(prefers-reduced-motion: reduce)'
const storageKey = 'unform.motion-paused'
const listeners = new Set<() => void>()
let mediaQuery: MediaQueryList | undefined

function readSiteSetting(): boolean {
  try {
    return typeof window !== 'undefined' && window.localStorage.getItem(storageKey) === 'true'
  } catch {
    return false
  }
}

let sitePaused = readSiteSetting()

function notify(): void {
  for (const listener of listeners) listener()
}

function getMediaQuery(): MediaQueryList | undefined {
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    mediaQuery ??= window.matchMedia(MOTION_PREFERENCE_QUERY)
  }
  return mediaQuery
}

export function isSystemMotionReduced(): boolean {
  return getMediaQuery()?.matches ?? false
}

export function isSiteMotionPaused(): boolean {
  return sitePaused
}

export function setSiteMotionPaused(value: boolean): void {
  if (sitePaused === value) return

  sitePaused = value
  try {
    window.localStorage.setItem(storageKey, String(value))
  } catch {
    // The in-memory setting still applies when storage is unavailable.
  }
  notify()
}

export function getMotionPreference(): MotionPreference {
  return isSystemMotionReduced() || sitePaused ? 'reduced' : 'full'
}

export function getServerMotionPreference(): MotionPreference {
  return 'full'
}

export function subscribeMotionPreference(listener: () => void): () => void {
  const query = getMediaQuery()
  if (listeners.size === 0) query?.addEventListener('change', notify)
  listeners.add(listener)

  return () => {
    listeners.delete(listener)
    if (listeners.size === 0) query?.removeEventListener('change', notify)
  }
}
