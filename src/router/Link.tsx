import type { AnchorHTMLAttributes, MouseEvent } from 'react'
import { isPlainLeftClick, navigate } from './navigate'

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'download'> & {
  readonly href: string
  /** Kept only so a download link is never intercepted as a route change. */
  readonly download?: string | boolean
}

/**
 * Same-origin anchor with native-History navigation.
 *
 * It renders a real `href`, so middle-click, modifier-click, "open in new tab",
 * and discovery by crawlers keep working. Only an unmodified left click on a
 * same-origin URL is intercepted. A click that another handler already handled
 * is left alone.
 */
export function Link({ href, onClick, target, download, ...rest }: LinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)

    if (event.defaultPrevented) {
      return
    }

    if (target && target !== '_self') {
      return
    }

    if (download !== undefined && download !== false) {
      return
    }

    if (!isPlainLeftClick(event.nativeEvent)) {
      return
    }

    const url = new URL(href, window.location.href)

    if (url.origin !== window.location.origin) {
      return
    }

    event.preventDefault()
    navigate(href)
  }

  return (
    <a
      href={href}
      onClick={handleClick}
      target={target}
      download={download === false ? undefined : download}
      {...rest}
    />
  )
}
