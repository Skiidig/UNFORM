import './App.css'
import { useRef } from 'react'
import { SiteHeader } from './components/navigation/SiteHeader'
import { getProject } from './content/projects'
import { useScrollRuntime } from './motion/useScrollRuntime'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProjectPage } from './pages/ProjectPage'
import { WorkIndexPage } from './pages/WorkIndexPage'
import { useRoute } from './router/useRoute'
import { useRouteTransition } from './router/useRouteTransition'

/*
 * Application shell — UNF-005A, routed by UNF-007A.
 *
 * The shell owns the skip link, the navigation shell, the single Lenis runtime,
 * the route outlet, and the polite live region. Each route owns its own sections,
 * layout and choreography; nothing route-specific lives here beyond the switch.
 *
 * Route order and destinations follow docs/ARCHITECTURE.md §6:
 *
 *   `/`            homepage: hero, marquee, manifesto, IN MOTION, Selected Work
 *   `/work`        Selected Work index
 *   `/work/:slug`  project detail page
 *   anything else  not found, with return navigation
 *
 * Route-scoped cleanup is structural, not manual: leaving a route unmounts its
 * sections, and each section's own motion context reverts its timelines,
 * ScrollTriggers, listeners and inline styles. `useRouteTransition` then applies
 * this entry's scroll offset, moves focus into the new page, refreshes
 * ScrollTrigger against the new height, and announces the title.
 */
function App() {
  const headerRef = useRef<HTMLElement | null>(null)
  const mainRef = useRef<HTMLElement | null>(null)
  const liveRef = useRef<HTMLParagraphElement | null>(null)
  const route = useRoute()

  useRouteTransition(route, mainRef, liveRef)

  useScrollRuntime()

  const workCurrent =
    route.kind === 'work' ? 'page' : route.kind === 'project' ? 'true' : undefined

  return (
    <div className="u-page">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <SiteHeader ref={headerRef} workCurrent={workCurrent} />

      <main id="main-content" ref={mainRef} tabIndex={-1}>
        <p className="u-sr-only" aria-live="polite" ref={liveRef} />

        {route.kind === 'home' ? <HomePage headerRef={headerRef} /> : null}

        {route.kind === 'work' ? <WorkIndexPage /> : null}

        {route.kind === 'project' ? (
          <ProjectPage project={getProject(route.slug)} />
        ) : null}

        {route.kind === 'not-found' ? <NotFoundPage /> : null}
      </main>
    </div>
  )
}

export default App
