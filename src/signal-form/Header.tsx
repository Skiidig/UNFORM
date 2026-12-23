import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger } from '../motion/gsap'
import { getMotionPreference } from '../motion/motionPreferences'
import { MotionSetting } from './MotionSetting'
import { Brand, SectionLink } from './SectionLink'

const destinations = [
  { href: '#opening', label: 'Index' },
  { href: '#experiments', label: 'Experiments' },
  { href: '#about', label: 'About' },
] as const

type Destination = typeof destinations[number]['href']

function NavigationLinks({ active, onNavigate }: { active: Destination; onNavigate?: () => void }) {
  return destinations.map(({ href, label }) => (
    <SectionLink
      key={href}
      href={href}
      aria-current={active === href ? 'location' : undefined}
      onNavigate={onNavigate}
    >
      {label}
    </SectionLink>
  ))
}

export function Header() {
  const headerRef = useRef<HTMLElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const transition = useRef<ReturnType<typeof gsap.to> | null>(null)
  const [active, setActive] = useState<Destination>('#opening')
  const [expanded, setExpanded] = useState(false)

  useLayoutEffect(() => {
    const header = headerRef.current
    const progress = progressRef.current
    if (!header || !progress) return
    const sections = destinations.map(({ href }) => document.getElementById(href.slice(1)))
    let thresholds: number[] = []
    let headerHeight = header.offsetHeight
    let lastProgress = -1
    let current: Destination = '#opening'

    const update = (trigger: ScrollTrigger) => {
      const nextProgress = trigger.progress
      const atEdge = (nextProgress === 0 || nextProgress === 1) && nextProgress !== lastProgress
      if (atEdge || Math.abs(nextProgress - lastProgress) > 0.0005) {
        lastProgress = nextProgress
        progress.style.transform = `scaleX(${nextProgress})`
      }
      const y = window.scrollY + headerHeight + 2
      const destination = destinations.findLast((_, index) => y >= (thresholds[index] ?? Infinity))
      const next = destination?.href ?? '#opening'
      if (next !== current) {
        current = next
        setActive(next)
      }
    }

    const context = gsap.context(() => {
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onRefresh: (trigger) => {
          headerHeight = header.offsetHeight
          thresholds = sections.map((section) => section ? section.getBoundingClientRect().top + window.scrollY : Infinity)
          update(trigger)
        },
        onUpdate: update,
      })
    }, header)
    return () => context.revert()
  }, [])

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    const header = headerRef.current
    const desktop = window.matchMedia('(min-width: 701px)')
    const dismissOnDesktop = () => {
      if (!desktop.matches || !dialog?.open) return
      transition.current?.kill()
      const panel = dialog.querySelector('.menu-links')
      if (panel) gsap.set(panel, { clearProps: 'opacity,transform,clipPath' })
      dialog.close()
      header?.querySelector<HTMLElement>('.desktop-nav a[aria-current="location"]')?.focus({ preventScroll: true })
    }
    desktop.addEventListener('change', dismissOnDesktop)
    return () => {
      desktop.removeEventListener('change', dismissOnDesktop)
      transition.current?.kill()
      const panel = dialog?.querySelector('.menu-links')
      if (panel) gsap.set(panel, { clearProps: 'opacity,transform,clipPath' })
      dialog?.close()
    }
  }, [])

  function showMenu() {
    const dialog = dialogRef.current
    if (!dialog || dialog.open) return
    const panel = dialog.querySelector('.menu-links')
    dialog.showModal()
    setExpanded(true)
    closeButton.current?.focus()
    if (panel && getMotionPreference() === 'full') {
      transition.current = gsap.fromTo(panel,
        { opacity: 0, y: 18, clipPath: 'inset(0 0 100% 0)' },
        { opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)', duration: 0.58, ease: 'power3.out', clearProps: 'opacity,transform,clipPath' },
      )
    }
  }

  function dismissMenu(animate: boolean) {
    const dialog = dialogRef.current
    if (!dialog?.open) return
    transition.current?.kill()
    const panel = dialog.querySelector('.menu-links')
    function finish() {
      if (panel) gsap.set(panel, { clearProps: 'opacity,transform,clipPath' })
      dialog?.close()
      if (animate) menuButton.current?.focus({ preventScroll: true })
    }
    if (animate && panel && getMotionPreference() === 'full') {
      transition.current = gsap.to(panel, {
        opacity: 0, y: -12, clipPath: 'inset(0 0 100% 0)',
        duration: 0.24, ease: 'power2.inOut', onComplete: finish,
      })
    } else {
      finish()
    }
  }

  return (
    <header id="site-header" className="nav" ref={headerRef}>
      <div className="nav-inner">
        <Brand />
        <nav className="desktop-nav meta" aria-label="Main navigation">
          <NavigationLinks active={active} />
        </nav>
        <button
          ref={menuButton}
          type="button"
          className="menu-button meta"
          aria-haspopup="dialog"
          aria-expanded={expanded}
          aria-controls="mobile-menu"
          onClick={showMenu}
        >
          Menu <span aria-hidden="true">+</span>
        </button>
      </div>
      <div ref={progressRef} className="reading-progress" aria-hidden="true" />
      <dialog
        id="mobile-menu"
        className="menu-overlay"
        aria-label="Navigation menu"
        ref={dialogRef}
        data-lenis-prevent
        onCancel={(event) => {
          event.preventDefault()
          dismissMenu(true)
        }}
        onKeyDown={(event) => {
          if (event.key !== 'Tab') return
          const tabbable = event.currentTarget.querySelectorAll<HTMLElement>('a[href], button:not(:disabled)')
          const first = tabbable[0]
          const last = tabbable[tabbable.length - 1]
          if (!first || !last) return
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault()
            last.focus()
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault()
            first.focus()
          }
        }}
        onClose={() => setExpanded(false)}
      >
        <div className="menu-top">
          <Brand onNavigate={() => dismissMenu(false)} />
          <button ref={closeButton} type="button" className="menu-button meta" onClick={() => dismissMenu(true)}>
            Close <span aria-hidden="true">−</span>
          </button>
        </div>
        <nav className="menu-links" aria-label="Main navigation">
          <NavigationLinks active={active} onNavigate={() => dismissMenu(false)} />
        </nav>
        <div className="menu-footer"><MotionSetting /></div>
      </dialog>
    </header>
  )
}
