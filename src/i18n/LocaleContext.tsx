import { createContext, useContext, useEffect, useMemo, type ReactNode } from 'react'
import { findFragrance } from '../data/fragrances'
import { navigateTo, toHash } from '../lib/router'
import type { Direction, Locale, Localized, Route, RouteTarget } from '../types'
import { dictionaries, type Dictionary } from './strings'

interface LocaleValue {
  locale: Locale
  dir: Direction
  t: Dictionary
  /** Pick the active-language value from a localized field. */
  l: <T>(value: Localized<T>) => T
  /** Hash for a target in the active locale. */
  href: (target: RouteTarget) => string
  /** Same page, other language. */
  switchHref: (locale: Locale) => string
  go: (target: RouteTarget) => void
}

const LocaleContext = createContext<LocaleValue | null>(null)

function targetOf(route: Route): RouteTarget {
  return route.page === 'fragrance' ? { page: 'fragrance', slug: route.slug } : { page: route.page }
}

export function LocaleProvider({ route, children }: { route: Route; children: ReactNode }) {
  const { locale } = route
  const value = useMemo<LocaleValue>(() => {
    const target = targetOf(route)
    return {
      locale,
      dir: locale === 'ar' ? 'rtl' : 'ltr',
      t: dictionaries[locale],
      l: (v) => v[locale],
      href: (t) => toHash(t, locale),
      switchHref: (next) => toHash(target, next),
      go: (t) => navigateTo(toHash(t, locale)),
    }
  }, [route, locale])

  useEffect(() => {
    const root = document.documentElement
    root.lang = locale
    root.dir = value.dir
    const site = locale === 'ar' ? 'IZZURE — دار عطور' : 'IZZURE — Maison de Parfum'
    const nav = dictionaries[locale].nav
    const page =
      route.page === 'fragrance'
        ? findFragrance(route.slug)?.name[locale]
        : route.page === 'collection'
          ? nav.collection
          : route.page === 'maison'
            ? nav.maison
            : undefined
    document.title = page ? `${page} · ${site}` : site
  }, [route, locale, value.dir])

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale(): LocaleValue {
  const ctx = useContext(LocaleContext)
  if (!ctx) throw new Error('useLocale must be used within LocaleProvider')
  return ctx
}
