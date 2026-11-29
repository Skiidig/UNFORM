import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
/*
 * Foundation stylesheets are imported before the application so that
 * component stylesheets (imported by App and its sections) always land after
 * tokens, reset, layout, and primitives in the bundle. Bundle order is import
 * order; the reverse order would let primitives override section rules at
 * equal specificity.
 */
import './styles/tokens.css'
import './styles/fonts.css'
import './styles/global.css'
import './styles/layout.css'
import './styles/primitives.css'
import 'lenis/dist/lenis.css'
import App from './App'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element #root was not found in index.html')
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
