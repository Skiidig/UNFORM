import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { SpecimenEmbed } from './SpecimenEmbed'
import { TypographySpecimen } from './TypographySpecimen'
import {
  DISPLAY_CANDIDATES,
  REFERENCE_DISPLAY,
  SUPPORTING_STACKS,
  type DisplayCandidate,
  type SupportingKey,
} from './specimenData'
import type { Calibration } from './measure'
import './fonts.css'
import './typography-specimen.css'

/*
 * Development-only entry point for the UNF-004A typography specimen.
 * Mirrors the isolation pattern of dev/motion/main.tsx: it is never imported
 * from src/, never part of the production build, and never routed.
 */

const search = new URLSearchParams(window.location.search)
const embed = search.get('embed')

function readNumber(name: string, fallback: number): number {
  const raw = Number.parseFloat(search.get(name) ?? '')
  return Number.isFinite(raw) ? raw : fallback
}

const display: DisplayCandidate | undefined =
  DISPLAY_CANDIDATES.find((candidate) => candidate.key === search.get('display')) ??
  DISPLAY_CANDIDATES.find((candidate) => candidate.key === 'reference')

if (!display) {
  throw new Error('Typography specimen: no display candidate could be resolved')
}

const supporting: SupportingKey =
  SUPPORTING_STACKS.find((stack) => stack.key === search.get('support'))?.key ?? 'reference'

const calibration: Calibration = {
  scale: readNumber('scale', 1),
  trackingEm: readNumber('tracking', REFERENCE_DISPLAY.trackingEm),
  lineHeight: readNumber('lh', REFERENCE_DISPLAY.lineHeight),
}

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Typography specimen root element #root was not found')
}

const isEmbed = embed === 'wordmark' || embed === 'hero'

createRoot(rootElement).render(
  <StrictMode>
    {isEmbed ? (
      <SpecimenEmbed kind={embed} display={display} calibration={calibration} supporting={supporting} />
    ) : (
      <TypographySpecimen />
    )}
  </StrictMode>,
)
