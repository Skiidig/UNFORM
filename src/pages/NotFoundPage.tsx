import { Link } from '../router/Link'
import './pages.css'

/**
 * `*` — not found, with return navigation.
 *
 * Reachable by any unknown path, including an unregistered `/work/:slug`, so a
 * stale link lands somewhere honest instead of an empty route. Both offered
 * destinations exist in this build.
 */
export function NotFoundPage() {
  return (
    <section className="not-found u-surface--blue" aria-labelledby="not-found-title">
      <p className="u-micro">ERR / 404</p>
      <h1 className="not-found__title" id="not-found-title">
        NOT
        <br />
        FOUND.
      </h1>
      <p className="not-found__copy">
        This address is not part of the index. The work, however, is still
        where you left it.
      </p>
      <div className="not-found__links">
        <Link className="not-found__link u-micro" href="/">
          ← BACK TO HOMEPAGE
        </Link>
        <Link className="not-found__link u-micro" href="/work">
          SELECTED WORK →
        </Link>
      </div>
    </section>
  )
}
