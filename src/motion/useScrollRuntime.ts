import { useLayoutEffect } from 'react'
import { useMotionPreference } from './useMotionPreference'
import { startScrollRuntime } from './scrollRuntime'

/**
 * Owns the application-level Lenis instance for the lifetime of the component
 * that calls it. Call this once in the application shell.
 *
 * The runtime exists only under full motion. When the preference changes to
 * reduced motion, the effect cleanup disposes Lenis and its ticker callback,
 * leaving native document scrolling. Changing back starts exactly one new
 * runtime without moving the document.
 *
 * React StrictMode's setup-cleanup-setup cycle creates, destroys, and recreates
 * exactly one live instance. Do not call this from a section.
 */
export function useScrollRuntime(): void {
  const preference = useMotionPreference()

  useLayoutEffect(() => {
    if (preference === 'reduced') {
      return
    }

    return startScrollRuntime()
  }, [preference])
}
