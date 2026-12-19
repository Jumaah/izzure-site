import { useState } from 'react'
import { FragranceCard } from '../components/FragranceCard'
import { Reveal } from '../components/Reveal'
import { SectionLabel } from '../components/SectionLabel'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { fragrances, moments } from '../data/fragrances'
import { useLocale } from '../i18n/LocaleContext'
import type { Fragrance, MomentKey } from '../types'

export default function Collection() {
  const { t, l } = useLocale()
  const [moment, setMoment] = useState<MomentKey>('all')
  const matches = (f: Fragrance) => moment === 'all' || f.momentKey === moment
  const count = fragrances.filter(matches).length

  return (
    <>
      <section className="container collection-hero" aria-labelledby="collection-title">
        <div className="collection-hero-copy">
          <div className="load-in">
            <SectionLabel>{t.collection.label}</SectionLabel>
          </div>
          <h1 id="collection-title" className="page-title load-in" style={{ animationDelay: '80ms' }}>
            {t.collection.title}
          </h1>
          <p className="collection-intro load-in" style={{ animationDelay: '160ms' }}>
            {t.collection.intro}
          </p>
        </div>

        <div className="moments load-in" style={{ animationDelay: '240ms' }}>
          <p className="moments-label" id="moments-label">
            {t.collection.filterLabel}
          </p>
          <div className="moments-list" role="group" aria-labelledby="moments-label">
            {moments.map((m) => (
              <button
                key={m.key}
                type="button"
                aria-pressed={moment === m.key}
                className={`moment ${moment === m.key ? 'is-on' : ''}`}
                onClick={() => setMoment(m.key)}
              >
                {l(m.label)}
              </button>
            ))}
          </div>
          <p className="moments-count" aria-live="polite">
            {moment === 'all' ? t.collection.showingAll : t.collection.showing(count)}
          </p>
        </div>
      </section>

      <section className="container gallery" aria-label={t.collection.title}>
        <ul className="fgrid gallery-grid" role="list">
          {fragrances.map((f, i) => (
            <Reveal as="li" key={f.slug} className="fgrid-cell" delay={(i % 4) * 90}>
              <FragranceCard fragrance={f} quickView dimmed={!matches(f)} />
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="container consult" aria-labelledby="consult-title">
        <Reveal className="consult-inner">
          <div>
            <h2 id="consult-title" className="h3">
              {t.collection.help}
            </h2>
            <p>{t.collection.helpText}</p>
          </div>
          <WhatsAppButton label={t.collection.helpCta} variant="quiet" />
        </Reveal>
      </section>
    </>
  )
}
