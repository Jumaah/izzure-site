import { contact } from '../data/site'
import { useLocale } from '../i18n/LocaleContext'
import { useApp } from './AppContext'
import { Emblem, Wordmark } from './Brand'
import { InstagramIcon, WhatsAppIcon } from './Icons'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Link } from './Link'

/** Minimal dark footer: brand, the three structural destinations, and essential contact. */
export function Footer() {
  const { t, l } = useLocale()
  const { openInquiry } = useApp()
  return (
    <footer className="footer" id="contact">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Emblem size={52} />
          <Wordmark inverse height={16} />
          <p className="footer-motto latin" dir="ltr">
            {t.footer.motto}
          </p>
        </div>

        <nav className="footer-col footer-nav" aria-label={t.footer.explore}>
          <h2 className="footer-title">{t.footer.explore}</h2>
          <ul>
            <li>
              <Link to={{ page: 'collection' }}>{t.nav.collection}</Link>
            </li>
            <li>
              <Link to={{ page: 'maison' }}>{t.nav.maison}</Link>
            </li>
            <li>
              <button type="button" onClick={() => openInquiry()}>
                {t.nav.contact}
              </button>
            </li>
          </ul>
        </nav>

        <div className="footer-col footer-contact">
          <h2 className="footer-title">{t.footer.contact}</h2>
          <dl className="footer-details">
            <div>
              <dt>{t.footer.whatsappLabel}</dt>
              <dd>
                <button type="button" className="footer-wa-link" onClick={() => openInquiry()}>
                  <WhatsAppIcon />
                  <span dir="ltr">{contact.phoneDisplay}</span>
                </button>
              </dd>
            </div>
            <div>
              <dt>{t.footer.email}</dt>
              <dd>
                <a href={`mailto:${contact.email}`} dir="ltr">
                  {contact.email}
                </a>
              </dd>
            </div>
            <div>
              <dt>{t.footer.location}</dt>
              <dd>{l(contact.location)}</dd>
            </div>
          </dl>
          <p className="footer-response">{t.footer.response}</p>
        </div>
      </div>

      <div className="container footer-base">
        <p>
          © {new Date().getFullYear()} IZZURE. {t.footer.rights}
        </p>
        <div className="footer-base-end">
          <LanguageSwitcher />
          {contact.instagram ? (
            <a href={contact.instagram} target="_blank" rel="noreferrer" aria-label={t.footer.instagram} className="footer-social">
              <InstagramIcon />
            </a>
          ) : (
            <span className="footer-social is-pending" aria-hidden="true" data-placeholder="Instagram URL">
              <InstagramIcon />
            </span>
          )}
        </div>
      </div>
    </footer>
  )
}
