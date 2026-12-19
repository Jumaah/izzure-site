import { useEffect, useRef, useState } from 'react'
import { fragrances } from '../data/fragrances'
import { useLocale } from '../i18n/LocaleContext'
import { useEscape, useLockScroll } from '../lib/hooks'
import { inquiryMessage, whatsappUrl } from '../lib/whatsapp'
import type { Fragrance } from '../types'
import { CloseIcon, WhatsAppIcon } from './Icons'

/** Reviewable, prefilled WhatsApp message; the only path to WhatsApp on the site. */
export function InquirySheet({
  open,
  fragrance,
  onClose,
}: {
  open: boolean
  fragrance?: Fragrance
  onClose: () => void
}) {
  const { t, l, locale } = useLocale()
  const [selected, setSelected] = useState<Fragrance | undefined>(fragrance)
  const [message, setMessage] = useState('')
  const panelRef = useRef<HTMLDivElement>(null)
  useLockScroll(open)
  useEscape(open, onClose)

  useEffect(() => {
    if (!open) return
    setSelected(fragrance)
    setMessage(inquiryMessage(locale, fragrance))
    requestAnimationFrame(() => panelRef.current?.focus())
  }, [open, fragrance, locale])

  const pick = (f?: Fragrance) => {
    setSelected(f)
    setMessage(inquiryMessage(locale, f))
  }
  const url = whatsappUrl(message)

  return (
    <div className={`sheet-root ${open ? 'is-open' : ''}`} aria-hidden={!open} inert={!open}>
      <div className="sheet-scrim" onClick={onClose} />
      <div ref={panelRef} className="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title" tabIndex={-1}>
        <div className="sheet-grip" aria-hidden="true" />
        <div className="sheet-head">
          <div>
            <p className="eyebrow">{t.inquiry.eyebrow}</p>
            <h2 id="sheet-title" className="sheet-title">
              {selected ? t.inquiry.titleFor(l(selected.name)) : t.inquiry.titleGeneral}
            </h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label={t.inquiry.close}>
            <CloseIcon />
          </button>
        </div>

        <div className="sheet-picker" role="radiogroup" aria-label={t.inquiry.pick}>
          {[undefined, ...fragrances].map((f) => {
            const on = selected?.slug === f?.slug
            return (
              <button
                key={f?.slug ?? 'general'}
                type="button"
                role="radio"
                aria-checked={on}
                className={`pick ${on ? 'is-on' : ''}`}
                onClick={() => pick(f)}
              >
                {f ? l(f.name) : t.inquiry.general}
              </button>
            )
          })}
        </div>

        <label className="sheet-label" htmlFor="sheet-msg">
          {t.inquiry.messageLabel}
        </label>
        <textarea
          id="sheet-msg"
          className="bubble"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
          dir="auto"
        />

        {url ? (
          <a className="btn btn-primary btn-block" href={url} target="_blank" rel="noreferrer" onClick={() => setTimeout(onClose, 300)}>
            <WhatsAppIcon />
            <span>{t.inquiry.continue}</span>
          </a>
        ) : (
          <p className="sheet-unavailable">{t.inquiry.unavailable}</p>
        )}
        <p className="sheet-note">{t.inquiry.note}</p>
      </div>
    </div>
  )
}
