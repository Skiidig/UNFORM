import { gsap, ScrollTrigger } from './gsap'
import { getPendingRouteTransition } from '../router/navigate'

/** Call inside the section's motion context. Sections already in view stay readable. */
export function revealOnEntry(
  root: HTMLElement,
  target: HTMLElement,
  build: (timeline: gsap.core.Timeline) => void,
): void {
  if (root.dataset.revealed || getPendingRouteTransition()?.restoring ||
    target.getBoundingClientRect().top < window.innerHeight) return

  const timeline = gsap.timeline({ paused: true })
  build(timeline)
  ScrollTrigger.create({
    trigger: target,
    start: 'top 92%',
    once: true,
    onEnter: () => {
      root.dataset.revealed = 'true'
      timeline.play()
    },
  })
}
