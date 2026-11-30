import type { RefObject } from 'react'
import { useAnchorScroll } from '../router/useAnchorScroll'
import { Hero } from '../components/hero/Hero'
import { InMotion } from '../components/in-motion/InMotion'
import { KineticMarquee } from '../components/marquee/KineticMarquee'
import { StudioManifesto } from '../components/manifesto/StudioManifesto'
import { Capabilities } from '../components/capabilities/Capabilities'
import { Closing } from '../components/closing/Closing'
import { SelectedWork } from '../components/work/SelectedWork'

/**
 * Homepage composition — UNF-007B completes the approved R2 order: Selected
 * Work after IN MOTION, then the capabilities field and the closing contact.
 * Section ownership is unchanged: each section keeps its own layout and
 * choreography, and the header ref is passed to the sections that measure the
 * sticky navigation.
 *
 * `useAnchorScroll` resolves at most one queued section request (UNF-007B)
 * once this page's fonts and ScrollTrigger refresh have settled.
 */
export function HomePage({
  headerRef,
}: {
  readonly headerRef: RefObject<HTMLElement | null>
}) {
  useAnchorScroll()

  return (
    <>
      <Hero />
      <KineticMarquee headerRef={headerRef} />
      <StudioManifesto />
      <InMotion headerRef={headerRef} />
      <SelectedWork />
      <Capabilities />
      <Closing />
    </>
  )
}
