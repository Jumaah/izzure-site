import { useEffect, useRef } from 'react'
import { useLocale } from '../i18n/LocaleContext'
import { useEscape, useLockScroll } from '../lib/hooks'
import type { Fragrance } from '../types'
import { FragranceDetail } from './FragranceDetail'
import { FragranceVisual } from './FragranceVisual'
import { ArrowIcon, CloseIcon } from './Icons'
import { Link } from './Link'

/** Secondary quick view on the collection page; content comes from FragranceDetail. */
export function QuickView({ fragrance, onClose }: { fragrance: Fragrance | null; onClose: () => void }) {
  const { t } = useLocale()
  const open = fragrance !== null
  const panelRef = useRef<HTMLDivElement>(null)
  useLockScroll(open)
  useEscape(open, onClose)
  useEffect(() => {
    if (open) requestAnimationFrame(() => panelRef.current?.focus())
  }, [open])

  return (
    <div className={`qv-root ${open ? 'is-open' : ''}`} aria-hidden={!open} inert={!open}>
      <div className="qv-scrim" onClick={onClose} />
      {fragrance && (
        <div ref={panelRef} className="qv" role="dialog" aria-modal="true" aria-labelledby="qv-title" tabIndex={-1}>
          <button type="button" className="icon-btn qv-close" onClick={onClose} aria-label={t.nav.close}>
            <CloseIcon />
          </button>
          <div className="qv-media">
            <FragranceVisual fragrance={fragrance} eager />
          </div>
          <div className="qv-body">
            <FragranceDetail
              fragrance={fragrance}
              as="h2"
              titleId="qv-title"
              compact
              actions={
                <Link to={{ page: 'fragrance', slug: fragrance.slug }} onNavigate={onClose} className="text-link">
                  {t.fragrance.viewFull} <ArrowIcon size={16} />
                </Link>
              }
            />
          </div>
        </div>
      )}
    </div>
  )
}
