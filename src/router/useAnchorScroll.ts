import { useLayoutEffect } from 'react'
import { getHeaderHeight } from '../components/navigation/headerOffset'
import { getMotionPreference } from '../motion/motionPreferences'
import { getScrollRuntime } from '../motion/scrollRuntime'
import {
  consumeAnchorRequest,
  getAnchorRequest,
  subscribeAnchor,
  type AnchorRequest,
} from './anchor'

/*
 * Homepage side of the cross-route anchor hand-off — UNF-007B.
 *
 * Owned by the homepage because only the homepage has these sections. A request
 * is resolved once, and only after both conditions the layout depends on are
 * true: the webfonts have settled (they change section heights) and the scroll
 * runtime has finished a ScrollTrigger refresh (the sections' scroll ranges
 * change the document height). `runtime.settle()` gives exactly that ordering.
 *
 * Cancellation is double-guarded. `requestAnchor`/`clearAnchorRequest` notify
 * subscribers, and this hook drops the running job before starting another, so
 * a superseded request never scrolls. Every callback additionally checks that
 * its own job is still the current one, because a queued `settle` callback
 * cannot be withdrawn from the runtime once scheduled.
 *
 * Back and Forward clear the request in the router before this hook sees
 * anything, so restoration of a saved offset is never overridden by a stale
 * hash. The hook also refuses a request queued for a different path, which is
 * how `/work#something` cannot scroll the homepage.
 */
export function useAnchorScroll(): void {
  useLayoutEffect(() => {
    let job: object | null = null

    const applyAnchor = (hash: string): void => {
      const target = document.getElementById(hash)

      if (!target) {
        return
      }

      const top = Math.max(
        0,
        window.scrollY + target.getBoundingClientRect().top - getHeaderHeight(),
      )
      const reduced = getMotionPreference() === 'reduced'
      const runtime = getScrollRuntime()

      if (runtime) {
        runtime.scrollTo(top, reduced ? { immediate: true } : undefined)
      } else {
        window.scrollTo({ top, left: 0, behavior: reduced ? 'auto' : 'smooth' })
      }

      /*
       * The reference moves focus to the section heading so the destination is
       * announced and the next Tab continues from there. preventScroll keeps
       * the focus call from competing with the scroll above.
       */
      const heading = target.querySelector<HTMLElement>('h1, h2')

      if (heading) {
        if (!heading.hasAttribute('tabindex')) {
          heading.setAttribute('tabindex', '-1')
        }

        heading.focus({ preventScroll: true })
      }
    }

    const start = (): void => {
      job = null

      const request: AnchorRequest | null = getAnchorRequest()

      if (!request || request.path !== window.location.pathname) {
        return
      }

      const current = {}
      job = current
      const isCurrent = (): boolean => job === current

      const run = (): void => {
        if (!isCurrent()) {
          return
        }

        const apply = (): void => {
          if (!isCurrent()) {
            return
          }

          applyAnchor(request.hash)
          consumeAnchorRequest(request.id)
          job = null
        }

        const runtime = getScrollRuntime()

        if (runtime) {
          runtime.settle(apply)
        } else {
          apply()
        }
      }

      if (document.fonts) {
        document.fonts.ready.then(run, run)
      } else {
        run()
      }
    }

    const unsubscribe = subscribeAnchor(start)
    start()

    return () => {
      unsubscribe()
      job = null
    }
  }, [])
}
