import { useLayoutEffect, type RefObject } from 'react'
import { gsap } from './gsap'
import { useMotionPreference } from './useMotionPreference'

/**
 * Receives the context that owns everything the setup creates, plus the
 * component root element. Pass a stable function (for example a `useCallback`
 * whose dependencies are the values that require a rebuild).
 */
export type MotionSetup<T extends HTMLElement> = (
  context: gsap.Context,
  root: T,
) => void

export type MotionContextOptions = {
  /**
   * Additional component-level switch for decorative animation. Defaults to
   * true; the shared motion preference still applies on top of it. Keep the
   * resolved composition as the CSS default so a disabled context leaves fully
   * visible content.
   */
  readonly enabled?: boolean
}

/**
 * Creates one GSAP context scoped to `rootRef.current` and reverts it when the
 * component unmounts, when `setup` changes identity, or when the motion
 * preference changes.
 *
 * Decorative animation runs only under full motion. With
 * `prefers-reduced-motion: reduce` the setup is not called at all, so no
 * timeline, ScrollTrigger, pin, or inline transform is created. The static DOM
 * and CSS remain the visible state.
 *
 * Selector strings inside `setup` resolve against the root element, so `.item`
 * inside this component cannot match another component's `.item`. Create
 * timelines, tweens, ScrollTriggers, and SplitText instances synchronously
 * inside `setup` so the context owns them.
 *
 * `setup` identity is the dependency: wrap it in `useCallback` with the values
 * that must rebuild the animations. If `setup` throws, everything it created
 * before the throw is reverted, the static state is restored, and the error is
 * reported. Other contexts and the scroll runtime are untouched.
 *
 * Animations created asynchronously after `setup` returns are not owned by this
 * context. Create them inside a `context.add()` callback, or track and revert
 * them explicitly in the component.
 */
export function useMotionContext<T extends HTMLElement>(
  rootRef: RefObject<T | null>,
  setup: MotionSetup<T>,
  options: MotionContextOptions = {},
): void {
  const preference = useMotionPreference()
  const enabled = options.enabled ?? true
  const active = enabled && preference === 'full'

  useLayoutEffect(() => {
    if (!active) {
      return
    }

    const root = rootRef.current

    if (!root) {
      return
    }

    let failed = false
    let failure: unknown

    const context = gsap.context((self) => {
      try {
        setup(self, root)
      } catch (error) {
        failed = true
        failure = error
      }
    }, root)

    if (failed) {
      context.revert()
      console.error(
        '[motion] Scoped animation setup failed. Static state restored.',
        failure,
      )
      return
    }

    return () => {
      context.revert()
    }
  }, [active, rootRef, setup])
}
