import { getProject, isProjectSlug, type ProjectSlug } from '../content/projects'

/*
 * Route table — UNF-007A.
 *
 * docs/ARCHITECTURE.md §6 is the authority: production uses the native History
 * API with no routing dependency, and project details are dedicated pages.
 * The approved V4.1-R2 prototype opened details in a dialog; that is the visual
 * and content reference only, not the navigation model.
 *
 * | Path          | Screen                                      |
 * | ------------- | ------------------------------------------- |
 * | `/`           | Homepage                                    |
 * | `/work`       | Selected work index                         |
 * | `/work/:slug` | Project detail (registered slugs only)      |
 * | `*`           | Not found, with return navigation           |
 */

export type Route =
  | { readonly kind: 'home' }
  | { readonly kind: 'work' }
  | { readonly kind: 'project'; readonly slug: ProjectSlug }
  | { readonly kind: 'not-found' }

const HOME_TITLE = 'UNFORM — Form is temporary.'

function pathSegments(pathname: string): readonly string[] | null {
  const raw = pathname.split('/').filter((segment) => segment.length > 0)

  try {
    return raw.map((segment) => decodeURIComponent(segment))
  } catch {
    // A malformed percent-escape is not a route; treat it as a miss.
    return null
  }
}

/**
 * Pure path matcher. Trailing slashes are ignored, an unknown `/work/:slug`
 * falls through to not-found, and anything else outside the table is a miss.
 */
export function matchRoute(pathname: string): Route {
  const segments = pathSegments(pathname)

  if (!segments) {
    return { kind: 'not-found' }
  }

  if (segments.length === 0) {
    return { kind: 'home' }
  }

  if (segments[0] === 'work') {
    const slug = segments[1]

    if (segments.length === 1) {
      return { kind: 'work' }
    }

    if (segments.length === 2 && slug !== undefined && isProjectSlug(slug)) {
      return { kind: 'project', slug }
    }
  }

  return { kind: 'not-found' }
}

/** Stable identity for a route, used to scope effects and announcements. */
export function routeKey(route: Route): string {
  return route.kind === 'project' ? `project:${route.slug}` : route.kind
}

export function routeTitle(route: Route): string {
  switch (route.kind) {
    case 'home':
      return HOME_TITLE
    case 'work':
      return 'Selected Work — UNFORM'
    case 'project':
      return `${getProject(route.slug).title} — UNFORM`
    default:
      return 'Page not found — UNFORM'
  }
}

/**
 * Route-level meta description. Each one is factual: the studio is fictional,
 * every project is self-initiated, and no commercial claim is made.
 */
export function routeDescription(route: Route): string {
  switch (route.kind) {
    case 'home':
      return 'UNFORM is a fictional independent digital and creative studio: kinetic brutalism, Swiss editorial and digital avant-garde. Form is temporary.'
    case 'work':
      return 'Selected work from UNFORM: three self-initiated concept studies in form, signal and transformation.'
    case 'project': {
      const project = getProject(route.slug)
      return `${project.title} — ${project.discipline}. A self-initiated concept study by UNFORM.`
    }
    default:
      return 'This address is not part of the UNFORM index.'
  }
}

export function projectPath(slug: ProjectSlug): string {
  return `/work/${slug}`
}
