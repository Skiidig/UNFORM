import { useCallback, useLayoutEffect, useRef, type RefObject } from 'react'
import { gsap } from '../motion/gsap'
import { getScrollRuntime } from '../motion/scrollRuntime'
import { useMotionContext } from '../motion/useMotionContext'
import {
  getEntryScroll,
  getPendingRouteTransition,
  markRouteTransitionApplied,
} from './navigate'
import { routeDescription, routeKey, routeTitle, type Route } from './routes'

type MetaAttribute = 'name' | 'property'

/** Creates or updates one head meta tag. Head writes stay outside React state. */
function setMeta(attribute: MetaAttribute, key: string, content: string): void {
  let meta = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  )

  if (!meta) {
    meta = document.createElement('meta')
    meta.setAttribute(attribute, key)
    document.head.append(meta)
  }

  meta.content = content
}

/**
 * Route-scoped transitions — UNF-007A.
 *
 * Runs once the incoming route has committed, which is the only point where the
 * document has its final height. Four things happen here and nowhere else, and
 * every one of them writes to an external system rather than to React state:
 *
 *   - The scroll offset for this history entry is applied instantly. A fresh
 *     navigation lands at the top; Back and Forward restore the offset the
 *     reader left. `behavior: 'instant'` is deliberate: route changes must not
 *     animate a long scroll, and Lenis picks the native offset up through its
 *     own scroll listener instead of being handed a stale scroll limit.
 *   - Focus moves to the main landmark so keyboard and screen-reader users
 *     continue from the new page instead of a stale tab position. Focus is
 *     prevented from scrolling, so it cannot fight the offset above.
 *   - The new page title is written to the polite live region, so an in-page
 *     navigation is announced. The region is a bare node owned by the shell;
 *     writing text into it is a DOM update, not a render. The document title,
 *     meta description, and text social metadata are updated in the same pass
 *     so a shared link and a browser tab describe the route that is showing.
 *     There is no canonical URL or preview image until the host and final
 *     artwork exist.
 *   - ScrollTrigger is refreshed for the new document height. Section contexts
 *     are already torn down by their own unmount cleanup; this only re-measures.
 *
 * The applying effect is idempotent through the transition id, so StrictMode's
 * double invocation cannot scroll twice or steal focus a second time.
 */
export function useRouteTransition(
  route: Route,
  mainRef: RefObject<HTMLElement | null>,
  liveRef: RefObject<HTMLElement | null>,
): void {
  const title = routeTitle(route)
  const description = routeDescription(route)
  const key = routeKey(route)
  const initial = useRef(true)

  const setupEntrance = useCallback((_context: gsap.Context, main: HTMLElement) => {
    const entrance = main.querySelector<HTMLElement>('[data-route-entrance]')
    const pending = getPendingRouteTransition()
    if (!entrance || entrance.dataset.entered || pending?.restoring ||
      (!pending && (window.scrollY > 1 || (getEntryScroll() ?? 0) > 1))) return

    const artwork = route.kind === 'project' ? entrance.querySelector('svg') : null
    const target = artwork ?? entrance
    gsap.fromTo(target, {
      clipPath: artwork
        ? 'polygon(0 0, 40% 0, 18% 100%, 0 100%)'
        : 'polygon(-5% -20%, 70% -20%, 65% 120%, -5% 120%)',
      x: artwork ? -18 : -10,
    }, {
      clipPath: artwork
        ? 'polygon(0 0, 128% 0, 102% 100%, 0 100%)'
        : 'polygon(-5% -20%, 120% -20%, 115% 120%, -5% 120%)',
      x: 0,
      duration: artwork ? 1.18 : 0.58,
      ease: artwork ? 'sine.inOut' : 'sine.out',
      clearProps: 'clipPath,transform',
      onComplete: () => { entrance.dataset.entered = 'true' },
    })
  }, [route])
  useMotionContext(mainRef, setupEntrance, {
    enabled: route.kind === 'work' || route.kind === 'project',
  })

  useLayoutEffect(() => {
    document.title = title
    setMeta('name', 'description', description)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', description)
  }, [description, title])

  useLayoutEffect(() => {
    const transition = getPendingRouteTransition()

    if (transition) {
      markRouteTransitionApplied(transition.id)

      /*
       * Park the runtime at the top first. This cancels any in-flight smoothing
       * so it cannot drag the new page back to the old offset. The landing
       * offset is then written natively, because only the browser knows the new
       * document's real scroll range, and the runtime is told to adopt it: the
       * park suppresses the resulting native scroll event, so without that sync
       * the next gesture would start from offset 0.
       */
      const runtime = getScrollRuntime()

      runtime?.scrollTo(0, { immediate: true, force: true })
      window.scrollTo({ top: transition.scroll, left: 0, behavior: 'instant' })
      runtime?.syncOffset()

      if (transition.focus) {
        mainRef.current?.focus({ preventScroll: true })
      }

      if (liveRef.current) {
        liveRef.current.textContent = title
      }
    } else if (initial.current) {
      // A reload keeps the history entry, so honour any offset it recorded.
      const saved = getEntryScroll()

      if (saved !== null && saved > 0) {
        window.scrollTo({ top: saved, left: 0, behavior: 'instant' })
        getScrollRuntime()?.syncOffset()
      }
    }

    initial.current = false

    const frame = requestAnimationFrame(() => {
      getScrollRuntime()?.refresh()
    })

    return () => {
      cancelAnimationFrame(frame)
    }
  }, [key, title, mainRef, liveRef])
}
