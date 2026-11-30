import type { Ref } from 'react'
import './site-header.css'

/*
 * Production navigation shell — UNF-005A.
 *
 * This is the approved V1.1+ header composition only: solid Royal Blue, the
 * wordmark, the three section labels, and the Nitro Orange LET'S TALK action.
 * It is not functional navigation yet. UNF-007 owns real destinations, route
 * links, and the full mobile menu, so every pending destination is rendered as
 * an inert placeholder rather than a dead link or a fake control:
 *
 *   - Pending items are anchors without an href. That is the HTML placeholder
 *     link: no link role, no tab stop, no broken URL, and no route that does
 *     not exist.
 *   - aria-disabled documents the state in the accessibility tree.
 *   - They keep the approved visual treatment at rest, because the header
 *     composition is the approved design, and they expose no hover or pointer
 *     affordance that would promise an interaction.
 *
 * The wordmark is the one real link in the shell: it points at the actual root
 * document, which is this page.
 */

const PENDING_SECTIONS = ['WORK', 'STUDIO', 'IN MOTION'] as const

export function SiteHeader({ ref }: { readonly ref: Ref<HTMLElement> }) {
  return (
    <header className="site-header u-surface--blue" ref={ref}>
      <a className="site-header__logo u-wordmark u-wordmark--logo" href="/">
        UNFORM<span className="u-wordmark__accent">.</span>
      </a>

      <nav className="site-header__nav" aria-label="Primary">
        <ul className="site-header__links">
          {PENDING_SECTIONS.map((label) => (
            <li className="site-header__item site-header__item--pending" key={label}>
              <a className="site-header__link u-micro" aria-disabled="true">
                {label}
              </a>
            </li>
          ))}
          <li className="site-header__item">
            <a
              className="site-header__contact u-btn u-btn--accent"
              aria-disabled="true"
            >
              LET'S TALK ↗
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
