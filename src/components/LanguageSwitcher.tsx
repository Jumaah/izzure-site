import { useLocale } from '../i18n/LocaleContext'
import { navigateTo } from '../lib/router'
import type { Locale } from '../types'

const options: { locale: Locale; label: string; full: string }[] = [
  { locale: 'ar', label: 'AR', full: 'العربية' },
  { locale: 'en', label: 'EN', full: 'English' },
]

/** Switches language and direction while staying on the current page. */
export function LanguageSwitcher({ className = '', tabIndex }: { className?: string; tabIndex?: number }) {
  const { locale, switchHref, t } = useLocale()
  return (
    <nav className={`lang-switch ${className}`} aria-label={t.nav.language}>
      {options.map((o, i) => {
        const active = o.locale === locale
        return (
          <span key={o.locale} className="lang-item">
            {i > 0 && <span className="lang-sep" aria-hidden="true" />}
            <a
              href={switchHref(o.locale)}
              hrefLang={o.locale}
              lang={o.locale}
              aria-current={active ? 'true' : undefined}
              aria-label={o.full}
              className={`lang-option ${active ? 'is-active' : ''}`}
              tabIndex={tabIndex}
              onClick={(e) => {
                e.preventDefault()
                if (!active) navigateTo(switchHref(o.locale))
              }}
            >
              {o.label}
            </a>
          </span>
        )
      })}
    </nav>
  )
}
