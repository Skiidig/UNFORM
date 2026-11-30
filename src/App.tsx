import './App.css'
import { useRef } from 'react'
import { Hero } from './components/hero/Hero'
import { InMotion } from './components/in-motion/InMotion'
import { KineticMarquee } from './components/marquee/KineticMarquee'
import { StudioManifesto } from './components/manifesto/StudioManifesto'
import { SiteHeader } from './components/navigation/SiteHeader'
import { useScrollRuntime } from './motion/useScrollRuntime'

/*
 * Application shell — UNF-005A, homepage composition from UNF-006A.
 *
 * One page, one main landmark. The shell owns the skip link, the navigation
 * shell, and the single Lenis runtime. Sections own their layout and choreography.
 *
 * Section order is the approved homepage sequence: hero, kinetic marquee,
 * studio manifesto, IN MOTION. Selected Work, capabilities, and the closing
 * contact section are UNF-007 and must not appear until they are implemented,
 * so nothing here links to a destination that does not exist.
 */
function App() {
  const headerRef = useRef<HTMLElement | null>(null)
  useScrollRuntime()

  return (
    <div className="u-page">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <SiteHeader ref={headerRef} />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <KineticMarquee headerRef={headerRef} />
        <StudioManifesto />
        <InMotion headerRef={headerRef} />
      </main>
    </div>
  )
}

export default App
