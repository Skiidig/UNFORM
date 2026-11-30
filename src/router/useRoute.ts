import { useMemo, useSyncExternalStore } from 'react'
import { getLocationPath, getServerPath, subscribeRoute } from './navigate'
import { matchRoute, type Route } from './routes'

/**
 * The current route, derived from `window.location.pathname` through the
 * native-History store. `useSyncExternalStore` guarantees the pathname read in
 * render matches the entry that is already committed, so a route change can
 * never render two different branches in one commit.
 */
export function useRoute(): Route {
  const pathname = useSyncExternalStore(subscribeRoute, getLocationPath, getServerPath)

  return useMemo(() => matchRoute(pathname), [pathname])
}
