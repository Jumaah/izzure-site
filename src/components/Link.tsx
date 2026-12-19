import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { useLocale } from '../i18n/LocaleContext'
import { navigateTo } from '../lib/router'
import type { RouteTarget } from '../types'

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: RouteTarget
  children: ReactNode
  /** Called before navigation (e.g. to close a menu). */
  onNavigate?: () => void
}

/** In-app link that keeps the active language and uses view transitions. */
export function Link({ to, children, onNavigate, onClick, ...rest }: LinkProps) {
  const { href } = useLocale()
  const hash = href(to)
  return (
    <a
      href={hash}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey) return
        event.preventDefault()
        onNavigate?.()
        navigateTo(hash)
      }}
      {...rest}
    >
      {children}
    </a>
  )
}
