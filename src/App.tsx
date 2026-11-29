import './App.css'
import { Hero } from './components/hero/Hero'
import { SiteHeader } from './components/navigation/SiteHeader'
import { useScrollRuntime } from './motion/useScrollRuntime'

/*
 * Application shell — UNF-005A.
 *
 * One page, one hero. The shell owns the skip link, the navigation shell, the
 * single Lenis runtime, and the page's single main landmark. No router exists
 * yet and no other homepage section is implemented; the strip below the hero is
 * a checkpoint marker, not a section.
 */
function App() {
  useScrollRuntime()

  return (
    <div className="u-page">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        <Hero />
      </main>

      <footer className="checkpoint">
        <p className="checkpoint__label u-micro">UNFORM / UNF-005B — HERO CHOREOGRAPHY</p>
        <p className="checkpoint__note u-body-copy">
          This build renders the hero, its 1.31-second opening, and the FORM / DEFORM / REFORM
          scroll transformation. Every other homepage section is not implemented, so the
          document is intentionally shorter than the transformation's full range until they ship.
        </p>
      </footer>
    </div>
  )
}

export default App
