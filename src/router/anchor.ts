/**
 * Section anchor requests — UNF-007B.
 *
 * A cross-route anchor (`/#studio` from a project page) cannot be resolved when
 * the link is clicked: the homepage does not exist yet, so there is no target
 * to measure. This module is the hand-off between the router and the homepage.
 *
 * Lifecycle:
 *
 *   - `requestAnchor()` stores at most one request. A newer navigation replaces
 *     it, so "superseded requests are cancelled" is structural: there is only
 *     ever one, and it carries a monotonically increasing id.
 *   - `clearAnchorRequest()` drops it and notifies subscribers, so an in-flight
 *     resolver stops. Back and Forward call it: those entries restore their
 *     recorded offsets, and a hash in their URL must not hijack that.
 *   - `consumeAnchorRequest()` retires an id after it has scrolled. Consuming by
 *     id means a late resolver cannot retire a newer request.
 *   - Subscribers are notified on every change, which lets the homepage cancel
 *     a pending job before starting the replacement.
 *
 * Requests carry the path they belong to, so a request made for `/work#x`
 * cannot be resolved against the homepage, and a request survives the gap
 * between the push and the homepage's first layout effect.
 */

export const ANCHOR_EVENT = 'unform:anchor'

export type AnchorRequest = {
  readonly id: number
  readonly hash: string
  readonly path: string
}

let sequence = 0
let pending: AnchorRequest | null = null

function notify(): void {
  window.dispatchEvent(new Event(ANCHOR_EVENT))
}

function cleanHash(hash: string): string {
  return hash.replace(/^#/, '')
}

/** Queue one anchor for the given path. An empty hash clears instead. */
export function requestAnchor(hash: string, path: string): void {
  const clean = cleanHash(hash)

  if (!clean) {
    clearAnchorRequest()

    return
  }

  pending = { id: ++sequence, hash: clean, path }
  notify()
}

export function getAnchorRequest(): AnchorRequest | null {
  return pending
}

/** Drop the pending request, if any, and tell subscribers to stand down. */
export function clearAnchorRequest(): void {
  if (!pending) {
    return
  }

  pending = null
  notify()
}

/** Retire exactly this request; a newer one is left untouched. */
export function consumeAnchorRequest(id: number): void {
  if (pending?.id === id) {
    pending = null
  }
}

export function subscribeAnchor(listener: () => void): () => void {
  window.addEventListener(ANCHOR_EVENT, listener)

  return () => window.removeEventListener(ANCHOR_EVENT, listener)
}
