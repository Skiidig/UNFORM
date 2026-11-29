import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionHarness } from './MotionHarness'
import { installPreferenceSimulation } from './preferenceSimulation'
import './motion-harness.css'

const initialReduced =
  new URLSearchParams(window.location.search).get('reduced') === '1'

installPreferenceSimulation(initialReduced)

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Motion harness root element not found')
}

createRoot(rootElement).render(
  <StrictMode>
    <MotionHarness />
  </StrictMode>,
)
