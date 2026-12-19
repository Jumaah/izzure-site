import { useState } from 'react'
import { useLocale } from '../i18n/LocaleContext'
import { useHeaderScroll } from '../lib/hooks'
import { scrollToContact } from '../lib/scroll'
import type { Route } from '../types'
import { Wordmark } from './Brand'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Link } from './Link'
import { MobileMenu } from './MobileMenu'

export function Header({ route }: { route: Route }) {
  const { t } = useLocale()
  const [menuOpen, setMenuOpen] = useState(false)
  const [focusWithin, setFocusWithin] = useState(false)
  const { scrolled, hidden } = useHeaderScroll({ paused: menuOpen || focusWithin })
  // The Maison page opens on a dark hero; the header reads inverse there until scrolled.
  const inverse = route.page === 'maison' && !scrolled && !menuOpen
  const isCollection = route.page === 'collection' || route.page === 'fragrance'

  return (
    <>
      <header
        className={`site-header ${scrolled ? 'is-scrolled' : ''} ${hidden ? 'is-hidden' : ''} ${inverse ? 'is-inverse' : ''}`}
        onFocus={() => setFocusWithin(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocusWithin(false)
        }}
      >
        <div className="header-inner">
          <Link to={{ page: 'home' }} className="header-logo" aria-label={t.nav.homeLabel}>
            <Wordmark inverse={inverse} height={17} />
          </Link>

          <nav className="header-nav" aria-label={t.nav.primary}>
            <Link
              to={{ page: 'collection' }}
              className={`nav-link ${isCollection ? 'is-active' : ''}`}
              aria-current={route.page === 'collection' ? 'page' : undefined}
            >
              {t.nav.collection}
            </Link>
            <Link
              to={{ page: 'maison' }}
              className={`nav-link ${route.page === 'maison' ? 'is-active' : ''}`}
              aria-current={route.page === 'maison' ? 'page' : undefined}
            >
              {t.nav.maison}
            </Link>
            <button type="button" className="nav-link" onClick={scrollToContact}>
              {t.nav.contact}
            </button>
          </nav>

          <div className="header-end">
            <LanguageSwitcher />
            <button
              type="button"
              className="header-menu-btn"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <span>{t.nav.menu}</span>
              <span className="menu-lines" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} route={route} onClose={() => setMenuOpen(false)} />
    </>
  )
}
