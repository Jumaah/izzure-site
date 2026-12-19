import { useEffect, useRef, type CSSProperties } from 'react'
import { contact } from '../data/site'
import { fragrances } from '../data/fragrances'
import { useLocale } from '../i18n/LocaleContext'
import { useEscape, useLockScroll } from '../lib/hooks'
import { scrollToContact } from '../lib/scroll'
import type { Route } from '../types'
import { Wordmark } from './Brand'
import { CloseIcon } from './Icons'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Link } from './Link'
import { WhatsAppButton } from './WhatsAppButton'

export function MobileMenu({ open, route, onClose }: { open: boolean; route: Route; onClose: () => void }) {
  const { t, l } = useLocale()
  const closeRef = useRef<HTMLButtonElement>(null)
  useLockScroll(open)
  useEscape(open, onClose)
  useEffect(() => {
    if (open) closeRef.current?.focus()
  }, [open])
  const tab = open ? 0 : -1
  const stagger = (i: number): CSSProperties => ({ transitionDelay: open ? `${120 + i * 55}ms` : '0ms' })

  return (
    <div
      id="mobile-menu"
      className={`mobile-menu ${open ? 'is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.menu}
      aria-hidden={!open}
      inert={!open}
    >
      <div className="mm-top">
        <Link to={{ page: 'home' }} onNavigate={onClose} aria-label={t.nav.homeLabel} tabIndex={tab}>
          <Wordmark height={16} />
        </Link>
        <button ref={closeRef} type="button" className="mm-close" onClick={onClose} tabIndex={tab}>
          <span>{t.nav.close}</span>
          <CloseIcon size={18} />
        </button>
      </div>

      <div className="mm-body">
        <nav aria-label={t.nav.primary}>
          <ul className="mm-primary">
            <li style={stagger(0)}>
              <Link
                to={{ page: 'collection' }}
                onNavigate={onClose}
                tabIndex={tab}
                className={`mm-link ${route.page === 'collection' ? 'is-active' : ''}`}
              >
                {t.nav.collection}
              </Link>
            </li>
          </ul>
          <ul className="mm-fragrances">
            {fragrances.map((f, i) => (
              <li key={f.slug} style={stagger(i + 1)}>
                <Link to={{ page: 'fragrance', slug: f.slug }} onNavigate={onClose} className="mm-fragrance" tabIndex={tab}>
                  <span className="mm-thumb" style={{ '--tone': f.tone } as CSSProperties}>
                    <img src={f.image} alt="" loading="lazy" />
                  </span>
                  <span className="mm-name">{l(f.name)}</span>
                  <span className="mm-latin latin">{f.latin}</span>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mm-primary">
            <li style={stagger(6)}>
              <Link
                to={{ page: 'maison' }}
                onNavigate={onClose}
                tabIndex={tab}
                className={`mm-link ${route.page === 'maison' ? 'is-active' : ''}`}
              >
                {t.nav.maison}
              </Link>
            </li>
            <li style={stagger(7)}>
              <button
                type="button"
                className="mm-link"
                tabIndex={tab}
                onClick={() => {
                  onClose()
                  setTimeout(scrollToContact, 350)
                }}
              >
                {t.nav.contact}
              </button>
            </li>
          </ul>
        </nav>
      </div>

      <div className="mm-foot" style={stagger(8)}>
        <WhatsAppButton label={t.footer.whatsapp} className="btn-block" tabIndex={tab} onBeforeOpen={onClose} />
        <div className="mm-meta">
          <LanguageSwitcher tabIndex={tab} />
          <a href={`mailto:${contact.email}`} dir="ltr" tabIndex={tab}>
            {contact.email}
          </a>
        </div>
      </div>
    </div>
  )
}
