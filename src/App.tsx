import { useLayoutEffect, useRef } from 'react'
import { ScrollTrigger } from './motion/gsap'
import { useMotionPreference } from './motion/useMotionPreference'
import { useScrollRuntime } from './motion/useScrollRuntime'
import { Header } from './signal-form/Header'
import { InMotion } from './signal-form/InMotion'
import { Marquee } from './signal-form/Marquee'
import { Epilogue, Experiments, Interlude, Manifesto, Opening } from './signal-form/Sections'
import { useArtwork } from './signal-form/useArtwork'
import { useEditorialMotion } from './signal-form/useEditorialMotion'
import './signal-form/foundation.css'
import './signal-form/sections.css'
import './signal-form/navigation.css'

export default function App() {
  const mainRef = useRef<HTMLElement>(null)
  const stageProgress = useRef(0)
  const preference = useMotionPreference()
  useScrollRuntime()
  useArtwork(mainRef, stageProgress)
  useEditorialMotion(mainRef)

  useLayoutEffect(() => {
    const frame = requestAnimationFrame(() => {
      const initialTarget = document.getElementById(window.location.hash.slice(1))
      initialTarget?.scrollIntoView({ behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  useLayoutEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(frame)
  }, [preference])

  return (
    <div className="signal-site" data-motion={preference}>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1}>
        <Opening />
        <Marquee />
        <Manifesto />
        <InMotion progressRef={stageProgress} />
        <Experiments />
        <Interlude />
        <Epilogue />
      </main>
    </div>
  )
}
