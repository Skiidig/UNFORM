/**
 * Single source of truth for the user's motion preference.
 *
 * One MediaQueryList is created lazily on first use, and one change listener is
 * attached only while at least one subscriber exists. Everything that needs the
 * preference reads it from here, so the scroll runtime and section animation
 * lifecycle cannot disagree.
 *
 * No browser API is touched at module import time.
 */

export type MotionPreference = 'full' | 'reduced'

export const MOTION_PREFERENCE_QUERY = '(prefers-reduced-motion: reduce)'

type PreferenceListener = () => void

const listeners = new Set<PreferenceListener>()

let mediaQueryList: MediaQueryList | null = null

function getMediaQueryList(): MediaQueryList | null {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return null
  }

  if (!mediaQueryList) {
    mediaQueryList = window.matchMedia(MOTION_PREFERENCE_QUERY)
  }

  return mediaQueryList
}

function handleMediaQueryChange(): void {
  for (const listener of listeners) {
    listener()
  }
}

/** Current preference. Safe to call without subscribing. */
export function getMotionPreference(): MotionPreference {
  return getMediaQueryList()?.matches ? 'reduced' : 'full'
}

/** Server snapshot. Prerendering has no access to the media query. */
export function getServerMotionPreference(): MotionPreference {
  return 'full'
}

/**
 * Subscribes to preference changes. The media query listener is attached on the
 * first subscriber and removed with the last one. Returns a symmetric
 * unsubscribe function.
 */
export function subscribeMotionPreference(
  listener: PreferenceListener,
): () => void {
  const query = getMediaQueryList()

  if (!query) {
    return () => {}
  }

  if (listeners.size === 0) {
    query.addEventListener('change', handleMediaQueryChange)
  }

  listeners.add(listener)

  let subscribed = true

  return () => {
    if (!subscribed) {
      return
    }

    subscribed = false
    listeners.delete(listener)

    if (listeners.size === 0) {
      query.removeEventListener('change', handleMediaQueryChange)
    }
  }
}
