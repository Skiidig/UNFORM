import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { FoundationBoard } from './FoundationBoard'
/*
 * The board renders the real production stylesheets, not copies of them.
 * Diagnostic-only styling lives in foundation.css and is never imported by
 * src/. This entry mirrors the isolation pattern of dev/motion and
 * dev/typography: never routed, never part of the production build.
 */
import '../../src/styles/tokens.css'
import '../../src/styles/fonts.css'
import '../../src/styles/global.css'
import '../../src/styles/layout.css'
import '../../src/styles/primitives.css'
import './foundation.css'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Visual foundation specimen root element #root was not found')
}

createRoot(rootElement).render(
  <StrictMode>
    <FoundationBoard />
  </StrictMode>,
)
