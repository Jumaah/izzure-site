import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import type { Locale, Route, RouteTarget } from '../types'

/*
 * Hash routing keeps every page and fragrance shareable without server
 * configuration. Arabic is the default locale; English is prefixed `/en`.
 *   #/                      home (ar)
 *   #/en/collection         collection (en)
 *   #/fragrance/izhar       fragrance (ar)
 */

export function parseHash(hash: string): Route {
  const parts = hash.replace(/^#\/?/, '').split('?')[0].split('/').filter(Boolean)
  let locale: Locale = 'ar'
  if (parts[0] === 'en' || parts[0] === 'ar') locale = parts.shift() as Locale
  if (parts[0] === 'fragrance' && parts[1]) return { page: 'fragrance', slug: parts[1], locale }
  if (parts[0] === 'collection') return { page: 'collection', locale }
  if (parts[0] === 'maison') return { page: 'maison', locale }
  return { page: 'home', locale }
}

export function toHash(target: RouteTarget, locale: Locale): string {
  const prefix = locale === 'en' ? '/en' : ''
  switch (target.page) {
    case 'fragrance':
      return `#${prefix}/fragrance/${target.slug}`
    case 'collection':
      return `#${prefix}/collection`
    case 'maison':
      return `#${prefix}/maison`
    default:
      return `#${prefix}/`
  }
}

export function routeKey(route: Route): string {
  return route.page === 'fragrance' ? `fragrance:${route.slug}` : route.page
}

export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash))
  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

type DocumentWithTransitions = Document & {
  startViewTransition?: (update: () => void) => unknown
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Navigate to a hash, using the View Transitions API when available. */
export function navigateTo(hash: string): void {
  const apply = () =>
    flushSync(() => {
      if (window.location.hash === hash) window.dispatchEvent(new HashChangeEvent('hashchange'))
      else window.location.hash = hash
    })
  const doc = document as DocumentWithTransitions
  if (doc.startViewTransition && !prefersReducedMotion()) doc.startViewTransition(apply)
  else apply()
}
