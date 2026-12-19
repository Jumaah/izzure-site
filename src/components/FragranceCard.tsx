import { useLocale } from '../i18n/LocaleContext'
import type { Fragrance } from '../types'
import { useApp } from './AppContext'
import { FragranceVisual } from './FragranceVisual'
import { ArrowIcon, PlusIcon } from './Icons'
import { Link } from './Link'

/** Collection card: image leads, a single sentence supports, quick view is secondary. */
export function FragranceCard({
  fragrance: f,
  className = '',
  quickView = false,
  dimmed = false,
  shared = true,
}: {
  fragrance: Fragrance
  className?: string
  quickView?: boolean
  dimmed?: boolean
  shared?: boolean
}) {
  const { t, l } = useLocale()
  const { openQuickView } = useApp()
  return (
    <article className={`card ${dimmed ? 'is-dimmed' : ''} ${className}`}>
      <div className="card-media">
        <Link to={{ page: 'fragrance', slug: f.slug }} tabIndex={-1} aria-hidden="true" className="card-media-link">
          <FragranceVisual fragrance={f} shared={shared} />
        </Link>
        <span className="card-character">{l(f.character)}</span>
        {quickView && (
          <button type="button" className="card-quick" onClick={() => openQuickView(f)}>
            <PlusIcon />
            <span>{t.collection.quickView}</span>
          </button>
        )}
      </div>
      <Link to={{ page: 'fragrance', slug: f.slug }} className="card-info">
        <span className="card-names">
          <span className="card-name">{l(f.name)}</span>
          <span className="card-latin latin" dir="ltr">
            {f.latin}
          </span>
        </span>
        <span className="card-line">{l(f.line)}</span>
        <span className="card-cta">
          {t.collection.discover} <ArrowIcon size={16} />
        </span>
      </Link>
    </article>
  )
}
