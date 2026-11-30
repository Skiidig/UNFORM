import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type Ref,
} from 'react'
import { Link } from '../../router/Link'
import { resetHeaderHeight, setHeaderHeight } from './headerOffset'
import './site-header.css'

/*
 * Production navigation shell — UNF-005A, extended by UNF-007A and UNF-007B.
 *
 * This is the approved V1.1+ header composition: solid Royal Blue, the
 * wordmark, the three section labels, and the Nitro Orange LET'S TALK action.
 *
 * UNF-007A connected WORK to `/work` and made the wordmark a route link.
 * UNF-007B makes every remaining destination live, using the R2 section
 * anchors (`#studio`, `#in-motion`, `#contact`). From any route the links are
 * ordinary `/#section` links: the router queues the anchor, the homepage
 * resolves it once its layout and ScrollTriggers have settled.
 *
 * Below 700px the approved R2 disclosure menu replaces the section labels. It
 * is a real toggle: `aria-expanded` and `aria-controls` describe the panel,
 * Escape closes it and returns focus to the toggle, activating a destination
 * closes it, and crossing back above 700px closes it so no stale open panel
 * survives a resize.
 *
 * The header also owns the one measurement of its own height. A ResizeObserver
 * writes it to --header-offset, which drives anchor offsets and
 * `scroll-padding-top`. The observer only writes on a changed, rounded height,
 * and the header does not consume --header-offset, so the measurement cannot
 * feed back into itself.
 */

type MenuItem = {
  readonly label: string
  readonly href: string
  readonly work?: boolean
}

const MENU_ITEMS: readonly MenuItem[] = [
  { label: 'WORK', href: '/work', work: true },
  { label: 'STUDIO', href: '/#studio' },
  { label: 'IN MOTION', href: '/#in-motion' },
  { label: "LET'S TALK", href: '/#contact' },
]

const pad = (value: number): string => String(value).padStart(2, '0')

export function SiteHeader({
  ref,
  workCurrent,
}: {
  readonly ref: Ref<HTMLElement>
  /** `page` on the index, `true` on a project detail, unset elsewhere. */
  readonly workCurrent?: 'page' | 'true' | undefined
}) {
  const headerRef = useRef<HTMLElement | null>(null)
  const toggleRef = useRef<HTMLButtonElement | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuId = useId()

  const assignRef = (node: HTMLElement | null): void => {
    headerRef.current = node

    if (typeof ref === 'function') {
      ref(node)
    } else if (ref) {
      ;(ref as { current: HTMLElement | null }).current = node
    }
  }

  useLayoutEffect(() => {
    const header = headerRef.current

    if (!header) {
      return
    }

    const measure = (): void => {
      setHeaderHeight(header.getBoundingClientRect().height)
    }

    measure()

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure)

      return () => {
        window.removeEventListener('resize', measure)
        resetHeaderHeight()
      }
    }

    const observer = new ResizeObserver(measure)
    observer.observe(header)

    return () => {
      observer.disconnect()
      resetHeaderHeight()
    }
  }, [ref])

  useEffect(() => {
    if (!menuOpen) {
      return
    }

    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== 'Escape') {
        return
      }

      setMenuOpen(false)
      toggleRef.current?.focus()
    }

    document.addEventListener('keydown', onKeyDown)

    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  useEffect(() => {
    const query = window.matchMedia('(min-width: 701px)')
    const closeOnWide = (): void => {
      if (query.matches) {
        setMenuOpen(false)
      }
    }

    closeOnWide()
    query.addEventListener('change', closeOnWide)

    return () => query.removeEventListener('change', closeOnWide)
  }, [])

  return (
    <header className="site-header u-surface--blue" ref={assignRef}>
      <Link className="site-header__logo u-wordmark u-wordmark--logo" href="/">
        UNFORM<span className="u-wordmark__accent">.</span>
      </Link>

      <nav className="site-header__nav" aria-label="Primary">
        <ul className="site-header__links">
          <li className="site-header__item">
            <Link
              className="site-header__link u-micro"
              href="/work"
              aria-current={workCurrent}
            >
              WORK
            </Link>
          </li>
          <li className="site-header__item">
            <Link className="site-header__link u-micro" href="/#studio">
              STUDIO
            </Link>
          </li>
          <li className="site-header__item">
            <Link className="site-header__link u-micro" href="/#in-motion">
              IN MOTION
            </Link>
          </li>
          <li className="site-header__item">
            <Link className="site-header__contact u-btn u-btn--accent" href="/#contact">
              LET'S TALK
              <svg viewBox="0 0 16 16" focusable="false" aria-hidden="true">
                <path d="M3 13 13 3M5 3h8v8" />
              </svg>
            </Link>
          </li>
        </ul>
      </nav>

      <button
        className="site-header__menu-toggle u-micro"
        type="button"
        aria-expanded={menuOpen}
        aria-controls={menuId}
        onClick={() => setMenuOpen((open) => !open)}
        ref={toggleRef}
      >
        {menuOpen ? 'CLOSE' : 'MENU'}
      </button>

      <div
        className="site-header__menu"
        id={menuId}
        hidden={!menuOpen}
        onClick={() => setMenuOpen(false)}
      >
        <nav aria-label="Mobile">
          <ul>
            {MENU_ITEMS.map((item, index) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  aria-current={item.work ? workCurrent : undefined}
                >
                  <span className="site-header__menu-index" aria-hidden="true">{pad(index + 1)}</span>
                  <span className="site-header__menu-label">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
