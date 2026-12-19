import type { ReactNode } from 'react'
import { useLocale } from '../i18n/LocaleContext'
import type { Fragrance } from '../types'
import { WhatsAppButton } from './WhatsAppButton'

/**
 * The fragrance information panel. Shared by the full fragrance page and the
 * quick view so both always present identical, consistent content.
 */
export function FragranceDetail({
  fragrance: f,
  titleId,
  as: Heading = 'h1',
  actions,
  compact = false,
}: {
  fragrance: Fragrance
  titleId?: string
  as?: 'h1' | 'h2'
  /** Extra actions rendered beside the WhatsApp button. */
  actions?: ReactNode
  compact?: boolean
}) {
  const { t, l, locale } = useLocale()
  const notesPending = f.notes.every((n) => !n.value)
  const pendingLabel = locale === 'ar' ? 'بانتظار الاعتماد' : 'Awaiting approval'

  return (
    <div className={`detail ${compact ? 'is-compact' : ''}`}>
      <header className="detail-head">
        <p className="detail-latin latin" data-placeholder={f.latinIsPlaceholder ? pendingLabel : undefined}>
          <span dir="ltr">{f.latin}</span> <span className="detail-edp">· {t.fragrance.edp}</span>
        </p>
        <Heading id={titleId} className="detail-name">
          {l(f.name)}
        </Heading>
        <p className="detail-line">{l(f.line)}</p>
      </header>

      {f.description ? (
        <p className="detail-desc">{l(f.description)}</p>
      ) : (
        <p className="detail-desc is-pending" data-placeholder={pendingLabel}>
          {t.fragrance.pendingDesc}
        </p>
      )}

      <section className="notes" aria-label={t.fragrance.structure}>
        <p className="mini-title">{t.fragrance.structure}</p>
        <ol data-placeholder={notesPending ? pendingLabel : undefined}>
          {f.notes.map((n) => (
            <li key={n.label.en} className={n.value ? '' : 'is-pending'}>
              <span className="note-label">{l(n.label)}</span>
              <span className="note-value">{n.value ? l(n.value) : t.fragrance.pendingNote}</span>
            </li>
          ))}
        </ol>
      </section>

      <dl className="attrs">
        <div>
          <dt>{t.fragrance.character}</dt>
          <dd>{l(f.character)}</dd>
        </div>
        <div>
          <dt>{t.fragrance.moment}</dt>
          <dd>{l(f.moment)}</dd>
        </div>
        {f.volume && (
          <div>
            <dt>{t.fragrance.volume}</dt>
            <dd>{l(f.volume)}</dd>
          </div>
        )}
      </dl>

      <div className="detail-cta">
        <WhatsAppButton fragrance={f} label={t.fragrance.order(l(f.name))} size="lg" />
        {actions}
      </div>
      <p className="detail-cta-note">{t.fragrance.note}</p>
    </div>
  )
}
