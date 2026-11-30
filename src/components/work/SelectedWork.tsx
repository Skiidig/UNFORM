import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react'
import { PROJECTS, projectLabel } from '../../content/projects'
import { gsap } from '../../motion/gsap'
import { revealOnEntry } from '../../motion/revealOnEntry'
import { useMotionContext, type MotionSetup } from '../../motion/useMotionContext'
import { useMotionPreference } from '../../motion/useMotionPreference'
import { Link } from '../../router/Link'
import { ProjectArtwork } from './ProjectArtwork'
import './selected-work.css'

/*
 * Selected Work — UNF-007A.
 *
 * The approved R2 composition: an editorial head, a horizontal snap track of
 * three 75%-wide covers, a live 001/003 index, and previous/next controls.
 *
 * Production behaviour:
 *
 *   - Each card is one route link to `/work/:slug`. The reference opened a
 *     dialog here; routes replace that, per docs/ARCHITECTURE.md §6.
 *   - The track scrolls natively. Scroll-snap does the alignment, so touch,
 *     trackpad and scrollbar all behave without custom dragging or scroll
 *     hijacking. Lenis must not swallow horizontal gestures over the track, so
 *     the track opts out of horizontal smoothing only; vertical wheel still
 *     scrolls the page.
 *   - The active index follows the card nearest the track's leading edge, so
 *     the visible index always describes what is actually in view.
 *   - Arrow, Home and End keys work while the track itself is focused. The
 *     controls are real buttons; the cards are real links, so the whole section
 *     is reachable and operable without a pointer.
 *   - Below 560px the track becomes a vertical list with every row visible and
 *     the controls removed (CSS container query). No horizontal scrolling is
 *     required to reach any project.
 *
 * There is no autonomous motion, no autoplay, and no state that survives a
 * route change: the active index is local to this component.
 */

const pad = (value: number): string => String(value).padStart(2, '0')

const setupGallery: MotionSetup<HTMLElement> = (_context, root) => {
  const cover = root.querySelector<HTMLElement>('.project__cover')
  if (!cover) return

  revealOnEntry(root, cover, (timeline) => {
    gsap.set(cover, { clipPath: 'polygon(0 0, 100% 0, 100% 16%, 0 42%)' })
    timeline.to(cover, {
      clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 126%)',
      duration: 1.12,
      ease: 'sine.inOut',
      clearProps: 'clipPath',
    })
  })
}

export function SelectedWork({
  headingLevel = 'h2',
}: {
  /** `h2` on the homepage, `h1` when this section is the `/work` page. */
  readonly headingLevel?: 'h1' | 'h2'
}) {
  const Heading = headingLevel
  /** Card titles nest under the section heading (h3) or the page heading (h2). */
  const CardTitle = headingLevel === 'h1' ? 'h2' : 'h3'
  const rootRef = useRef<HTMLElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)
  const cardRefs = useRef<Array<HTMLElement | null>>([])
  const trackId = useId()
  const motionPreference = useMotionPreference()
  const [activeIndex, setActiveIndex] = useState(0)
  useMotionContext(rootRef, setupGallery, { enabled: headingLevel === 'h2' })

  const total = PROJECTS.length

  const updateActive = useCallback(() => {
    const track = trackRef.current

    if (!track) {
      return
    }

    const trackLeft = track.getBoundingClientRect().left
    let nearest = 0
    let nearestDistance = Number.POSITIVE_INFINITY

    cardRefs.current.forEach((card, index) => {
      if (!card) {
        return
      }

      const distance = Math.abs(card.getBoundingClientRect().left - trackLeft)

      if (distance < nearestDistance) {
        nearestDistance = distance
        nearest = index
      }
    })

    setActiveIndex(nearest)
  }, [])

  useEffect(() => {
    const track = trackRef.current

    if (!track) {
      return
    }

    let frame = 0

    const schedule = () => {
      if (frame !== 0) {
        return
      }

      frame = requestAnimationFrame(() => {
        frame = 0
        updateActive()
      })
    }

    track.addEventListener('scroll', schedule, { passive: true })

    const observer = new ResizeObserver(schedule)
    observer.observe(track)

    schedule()

    return () => {
      track.removeEventListener('scroll', schedule)
      observer.disconnect()

      if (frame !== 0) {
        cancelAnimationFrame(frame)
      }
    }
  }, [updateActive])

  const goToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current
      const clamped = Math.min(total - 1, Math.max(0, index))
      const card = cardRefs.current[clamped]

      if (!track || !card) {
        setActiveIndex(clamped)
        return
      }

      /*
       * The last card aligns to the end of the snapport (CSS), so the final
       * control step lands on the track's real maximum offset and the reference
       * end state is preserved. Clamping here keeps the computed target inside
       * the scrollable range for every card.
       */
      const max = track.scrollWidth - track.clientWidth
      const left = Math.min(
        max,
        Math.max(
          0,
          card.getBoundingClientRect().left -
            track.getBoundingClientRect().left +
            track.scrollLeft,
        ),
      )

      track.scrollTo({
        left,
        behavior: motionPreference === 'reduced' ? 'auto' : 'smooth',
      })
      setActiveIndex(clamped)
    },
    [motionPreference, total],
  )

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== trackRef.current) {
      return
    }

    switch (event.key) {
      case 'ArrowRight':
        event.preventDefault()
        goToIndex(activeIndex + 1)
        break
      case 'ArrowLeft':
        event.preventDefault()
        goToIndex(activeIndex - 1)
        break
      case 'Home':
        event.preventDefault()
        goToIndex(0)
        break
      case 'End':
        event.preventDefault()
        goToIndex(total - 1)
        break
      default:
        break
    }
  }

  return (
    <section className="work" id="work" aria-labelledby="work-title" ref={rootRef}>
      <div className="u-sectiontop">
        <span className="u-micro">03 / THE INDEX</span>
        <span className="u-micro">SELF-INITIATED CONCEPTS</span>
      </div>

      <div className="work__head">
        <Heading className="work__title" id="work-title" data-route-entrance={headingLevel === 'h1' ? '' : undefined}>
          SELECTED
          <br />
          WORK.
        </Heading>
        <div className="work__intro">
          <p>
            Three self-initiated studies in form, signal and transformation. No
            clients, no briefs, no borrowed outcomes.
          </p>
          <span className="u-micro">CONCEPT WORKS / 001 — 003</span>
        </div>
      </div>

      <div className="work__gallery">
        <div
          className="work__track"
          id={trackId}
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Selected work. Use the arrow keys to move between projects."
          data-lenis-prevent-horizontal
          onKeyDown={handleKeyDown}
        >
          {PROJECTS.map((project, index) => (
            <article
              className="project"
              key={project.slug}
              data-active={index === activeIndex}
              ref={(element) => {
                cardRefs.current[index] = element
              }}
            >
              {/*
                * The whole card is one route link. The anchor itself is an
                * empty overlay so the cover artwork and its visible lettering
                * stay outside the control: WCAG 2.5.3 asks a control's
                * accessible name to contain the text visible inside it, and
                * naming the decorative cover copy makes the link unreadable.
                * The overlay keeps the full card clickable and focusable; the
                * name stays short and includes the project title. Card
                * interaction styles key off `:has(.project__link…)` in CSS.
                */}
              <div className="project__cover">
                <div className="project__art">
                  <ProjectArtwork slug={project.slug} />
                </div>
                <span className="project__index u-micro" aria-hidden="true">
                  {project.index}
                </span>
              </div>
              <div className="project__row">
                <div>
                  <CardTitle className="project__title">{project.title}</CardTitle>
                  <span className="project__meta u-micro">
                    {project.discipline} / {project.index}
                  </span>
                </div>
                <span className="project__open" aria-hidden="true">
                  <svg viewBox="0 0 24 24" focusable="false">
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </span>
              </div>
              <Link
                className="project__link"
                href={`/work/${project.slug}`}
                aria-label={`View ${projectLabel(project)} project details`}
              />
            </article>
          ))}
        </div>

        <div className="work__controls">
          <p className="work__status u-micro" aria-live="polite">
            <span className="u-sr-only">Project </span>
            {pad(activeIndex + 1)} / {pad(total)}
            <span className="u-sr-only"> in view</span>
          </p>
          <div className="work__arrows">
            <button
              className="work__arrow"
              type="button"
              aria-label="Previous project"
              aria-controls={trackId}
              disabled={activeIndex === 0}
              onClick={() => goToIndex(activeIndex - 1)}
            >
              <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
                <path d="M15 5 8 12l7 7" />
              </svg>
            </button>
            <button
              className="work__arrow"
              type="button"
              aria-label="Next project"
              aria-controls={trackId}
              disabled={activeIndex === total - 1}
              onClick={() => goToIndex(activeIndex + 1)}
            >
              <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
