import { getMotionPreference } from './motionPreferences'
import { getScrollRuntime } from './scrollRuntime'

export type ScrollTarget = number | string | Element

export type ScrollToTargetOptions = {
  /**
   * Pixels subtracted from the resolved position. Future sticky navigation
   * passes its header height here. Keep the value in one place rather than
   * duplicating measurement logic in each caller.
   */
  readonly offset?: number
}

function resolveElement(target: string | Element): Element | null {
  if (typeof target !== 'string') {
    return target.isConnected ? target : null
  }

  const selector = target.trim()

  if (!selector) {
    return null
  }

  try {
    return document.querySelector(selector)
  } catch {
    return null
  }
}

/**
 * Scrolls to a number, CSS selector, or connected element.
 *
 * - Full motion with a live runtime: Lenis smooth scrolling.
 * - Reduced motion, missing runtime, or a Lenis failure: immediate native scroll.
 *
 * Returns false for invalid input or a target that cannot be resolved. A sticky
 * header offset is the caller's responsibility; pass its height through
 * `options.offset`.
 */
export function scrollToTarget(
  target: ScrollTarget,
  options: ScrollToTargetOptions = {},
): boolean {
  const requestedOffset = options.offset ?? 0
  const offset = Number.isFinite(requestedOffset) ? requestedOffset : 0

  let top: number

  if (typeof target === 'number') {
    if (!Number.isFinite(target)) {
      console.error('[motion] scrollToTarget received a non-finite number.', target)
      return false
    }

    top = target - offset
  } else {
    const element = resolveElement(target)

    if (!element) {
      console.error('[motion] scrollToTarget could not resolve the target.', target)
      return false
    }

    top = element.getBoundingClientRect().top + window.scrollY - offset
  }

  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight,
  )
  const destination = Math.min(Math.max(top, 0), maxScroll)
  const runtime = getScrollRuntime()

  if (getMotionPreference() === 'reduced' || !runtime) {
    window.scrollTo({ top: destination, behavior: 'instant' })
    return true
  }

  try {
    runtime.scrollTo(destination)
    return true
  } catch (error) {
    console.error(
      '[motion] Lenis scrollTo failed. Falling back to native scrolling.',
      error,
    )
    window.scrollTo({ top: destination, behavior: 'instant' })
    return true
  }
}
