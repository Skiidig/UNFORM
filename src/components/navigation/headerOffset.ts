/*
 * Measured sticky-header height — UNF-007B.
 *
 * The header height is content-driven at every breakpoint, so the fixed
 * reference baseline (--nav-height: 58px) can disagree with the rendered bar,
 * especially once the mobile control appears or the wordmark font settles.
 *
 * SiteHeader owns one ResizeObserver for its own element. It writes the measured
 * height to this store and to --header-offset on the document element, and both
 * the anchor resolver and `scroll-padding-top` read that one number.
 *
 * --nav-height is deliberately untouched: the approved hero and closing
 * compositions are measured against the 58px baseline and must not move when
 * the real bar differs by a pixel.
 */

const HEADER_OFFSET_VAR = '--header-offset'

let measuredHeight = 0

/** Last measured header height in CSS pixels; 0 until the header mounts. */
export function getHeaderHeight(): number {
  return measuredHeight
}

export function setHeaderHeight(height: number): void {
  const next = Math.max(0, Math.round(height))

  if (next === measuredHeight) {
    return
  }

  measuredHeight = next
  document.documentElement.style.setProperty(HEADER_OFFSET_VAR, `${next}px`)
}

/**
 * Drops the measurement and the override so the token fallback applies again.
 * Called when the header unmounts, including the StrictMode test unmount.
 */
export function resetHeaderHeight(): void {
  measuredHeight = 0
  document.documentElement.style.removeProperty(HEADER_OFFSET_VAR)
}
