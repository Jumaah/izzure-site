import { featuredFragrances } from '../../data/fragrances'
import { useLocale } from '../../i18n/LocaleContext'
import { FragranceCard } from '../FragranceCard'
import { ArrowIcon } from '../Icons'
import { Link } from '../Link'
import { Reveal } from '../Reveal'
import { SectionLabel } from '../SectionLabel'

/**
 * Homepage introduction to the collection: two selected fragrances beside
 * a short editorial intro. The full catalogue lives on the collection page.
 */
export function CollectionPreview() {
  const { t } = useLocale()
  return (
    <section className="preview" aria-labelledby="preview-title">
      <div className="container preview-grid">
        <div className="preview-intro">
          <Reveal>
            <SectionLabel>{t.preview.label}</SectionLabel>
          </Reveal>
          <Reveal as="h2" id="preview-title" className="h2" delay={80}>
            {t.preview.title}
          </Reveal>
          <Reveal as="p" className="preview-text" delay={140}>
            {t.preview.text}
          </Reveal>
        </div>

        <ul className="fgrid preview-pair" role="list">
          {featuredFragrances.map((f, i) => (
            <Reveal as="li" key={f.slug} className="fgrid-cell" delay={i * 110}>
              <FragranceCard fragrance={f} />
            </Reveal>
          ))}
        </ul>

        <Reveal className="preview-actions" delay={200}>
          <Link to={{ page: 'collection' }} className="btn btn-primary">
            <span>{t.preview.cta}</span>
            <ArrowIcon />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
