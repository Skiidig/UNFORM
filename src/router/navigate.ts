/**
 * Native-History navigation — UNF-007A.
 *
 * There is no router dependency. This module owns the only three things a
 * production route needs beyond rendering:
 *
 *   1. `navigate()` pushes (or replaces) a history entry and notifies the route
 *      store in the same tick, so React renders exactly one new route.
 *   2. Each entry records the scroll offset the reader left. Going back
 *      restores that offset; a fresh navigation starts at the top. Entries the
 *      app did not create simply start at the top.
 *   3. A navigation is described once as a `RouteTransition`. Consumers apply it
 *      idempotently, which keeps StrictMode's double effect invocation honest.
 *
 * Nothing here scrolls on its own: the route transition hook applies scrolling
 * after the new route has committed, so the document has its final height.
 * Section anchors are the one exception, and they are not scrolled from here
 * either: this module only queues the request (UNF-007B) and the homepage
 * resolves it once its layout has settled.
 */

import { getScrollRuntime } from '../motion/scrollRuntime'
import { clearAnchorRequest, requestAnchor } from './anchor'

export const ROUTE_EVENT = 'unform:route'

export type RouteTransition = {
  readonly id: number
  readonly scroll: number
  readonly focus: boolean
  readonly restoring: boolean
}

type ScrollState = { readonly unfScrollY?: unknown }

const listeners = new Set<() => void>()

let listening = false
let transitionId = 0
let latestTransition: RouteTransition | null = null
let appliedTransitionId = 0
/**
 * Pathname of the entry the app last handled. A popstate that keeps the same
 * pathname does not re-render a route, so `useRouteTransition` never runs for
 * it; that case is restored here instead. Section anchors (`/#studio`) are
 * same-path entries, and without this a Back would leave the reader at the
 * section they just left.
 */
let lastPathname = typeof window === 'undefined' ? '' : window.location.pathname

function notify(): void {
  for (const listener of listeners) {
    listener()
  }
}

function readScroll(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? Math.max(0, value) : null
}

function currentUrl(): string {
  return `${window.location.pathname}${window.location.search}${window.location.hash}`
}

/** Store the offset the reader is leaving this history entry at. */
function rememberOffset(): void {
  const state = window.history.state as Record<string, unknown> | null
  const next: Record<string, unknown> = { ...(state ?? {}), unfScrollY: Math.round(window.scrollY) }

  window.history.replaceState(next, '', currentUrl())
}

function handlePopState(event: PopStateEvent): void {
  const scroll = readScroll((event.state as ScrollState | null)?.unfScrollY) ?? 0

  /*
   * Back and Forward restore the offset the reader left. A hash in the entry's
   * URL must not steal that restoration, so any queued anchor is cancelled
   * first — including one that is mid-flight on the page being left.
   */
  clearAnchorRequest()

  const pathname = window.location.pathname
  const samePath = pathname === lastPathname
  lastPathname = pathname

  latestTransition = { id: ++transitionId, scroll, focus: true, restoring: true }
  notify()

  /*
   * A same-path traversal (a homepage section entry) does not change the
   * rendered route, so the transition hook has nothing to apply. Restore the
   * offset here, and adopt it in the runtime so the next gesture starts from
   * the restored position rather than a stale one.
   */
  if (samePath) {
    const runtime = getScrollRuntime()
    // Kill any in-flight anchor smoothing first; otherwise it would keep
    // travelling past the restored offset after this handler returns.
    runtime?.scrollTo(0, { immediate: true, force: true })
    window.scrollTo({ top: scroll, left: 0, behavior: 'instant' })
    runtime?.syncOffset()
  }
}

/**
 * Route store subscription. One pair of window listeners exists for the whole
 * app and is removed when the last subscriber leaves.
 */
export function subscribeRoute(listener: () => void): () => void {
  if (!listening) {
    window.addEventListener('popstate', handlePopState)
    window.addEventListener(ROUTE_EVENT, notify)
    listening = true

    /*
     * A cold load of `/#studio` has no transition to apply, so queue its
     * section once. This runs only for the first subscription of a page load;
     * Back and Forward never reach it, so restoration stays in charge there.
     */
    requestAnchor(window.location.hash, window.location.pathname)

    /*
     * Route scrolling is owned here, not by the browser. The app records and
     * restores offsets per history entry, so the browser's own restoration
     * would only fight it (and can fire after our restore).
     */
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }

  listeners.add(listener)

  return () => {
    listeners.delete(listener)

    if (listeners.size === 0 && listening) {
      window.removeEventListener('popstate', handlePopState)
      window.removeEventListener(ROUTE_EVENT, notify)
      listening = false
    }
  }
}

export function getLocationPath(): string {
  return window.location.pathname
}

export function getServerPath(): string {
  return '/'
}

/**
 * Client-side navigation. Same-origin paths only; anything else is left to the
 * browser so external links behave normally.
 */
export function navigate(href: string, options: { readonly replace?: boolean } = {}): void {
  const url = new URL(href, window.location.href)

  if (url.origin !== window.location.origin) {
    return
  }

  const next = `${url.pathname}${url.search}${url.hash}`

  if (next === currentUrl()) {
    /*
     * Same entry, same anchor: the reader asked for a section they are already
     * on. Queue it again so the homepage re-scrolls there; a new request also
     * supersedes whatever was queued before it.
     */
    requestAnchor(url.hash, url.pathname)

    return
  }

  requestAnchor(url.hash, url.pathname)

  if (options.replace) {
    window.history.replaceState({ unfScrollY: 0 }, '', next)
  } else {
    rememberOffset()
    window.history.pushState({ unfScrollY: 0 }, '', next)
  }

  lastPathname = url.pathname
  latestTransition = { id: ++transitionId, scroll: 0, focus: true, restoring: false }
  notify()
}

/** The offset recorded for the current history entry, if the app recorded one. */
export function getEntryScroll(): number | null {
  const state = window.history.state as ScrollState | null
  return readScroll(state?.unfScrollY)
}

/** The transition that has not been applied to the DOM yet, if any. */
export function getPendingRouteTransition(): RouteTransition | null {
  if (!latestTransition || latestTransition.id === appliedTransitionId) {
    return null
  }

  return latestTransition
}

export function markRouteTransitionApplied(id: number): void {
  appliedTransitionId = id
}

/** True for an unmodified primary-button click, the case a page may intercept. */
export function isPlainLeftClick(event: MouseEvent): boolean {
  return (
    !event.defaultPrevented &&
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  )
}
