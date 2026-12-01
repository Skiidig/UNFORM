import type { ComponentPropsWithoutRef } from 'react'
import { scrollToTarget } from '../motion/scrollToTarget'

type SectionLinkProps = ComponentPropsWithoutRef<'a'> & {
  href: `#${string}`
  onNavigate?: (() => void) | undefined
}

export function SectionLink({ href, onNavigate, children, ...props }: SectionLinkProps) {
  return (
    <a
      {...props}
      href={href}
      onClick={(event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
        const target = document.getElementById(href.slice(1))
        if (!target) return

        event.preventDefault()
        onNavigate?.()
        if (window.location.hash !== href) window.history.pushState(null, '', href)
        target.focus({ preventScroll: true })
        const offset = document.getElementById('site-header')?.offsetHeight ?? 0
        scrollToTarget(target, { offset })
      }}
    >
      {children}
    </a>
  )
}

export function Brand({ onNavigate }: { onNavigate?: (() => void) | undefined }) {
  return (
    <SectionLink className="brand" href="#opening" onNavigate={onNavigate}>
      UNFORM<span aria-hidden="true">.</span>
    </SectionLink>
  )
}
