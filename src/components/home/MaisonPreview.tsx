import { chapters } from '../../data/chapters'
import { useLocale } from '../../i18n/LocaleContext'
import { ArrowIcon } from '../Icons'
import { Link } from '../Link'
import { Reveal } from '../Reveal'
import { SectionLabel } from '../SectionLabel'

/** Concise invitation to the Maison page; it introduces the story without telling it. */
export function MaisonPreview() {
  const { t, l } = useLocale()
  const lead = chapters[2]
  const detail = chapters[1]
  return (
    <section className="mpreview" aria-labelledby="mpreview-title">
      <div className="container mpreview-grid">
        <div className="mpreview-copy">
          <Reveal>
            <SectionLabel inverse>
              {t.maisonPreview.label}
            </SectionLabel>
          </Reveal>
          <Reveal as="h2" id="mpreview-title" className="mpreview-title" delay={80}>
            {t.maisonPreview.titleA}
            <br />
            <span>{t.maisonPreview.titleB}</span>
          </Reveal>
          <Reveal as="p" className="mpreview-text" delay={150}>
            {t.maisonPreview.text}
          </Reveal>
          <Reveal delay={220} className="mpreview-actions">
            <Link to={{ page: 'maison' }} className="btn btn-ivory">
              <span>{t.maisonPreview.cta}</span>
              <ArrowIcon />
            </Link>
            <span className="mpreview-meta">
              <i aria-hidden="true" /> {t.maisonPreview.chapters}
            </span>
          </Reveal>
        </div>

        <div className="mpreview-visual" aria-hidden="true">
          <Reveal className="mpreview-img is-lead">
            <img src={lead.image} alt={l(lead.imageAlt)} loading="lazy" />
          </Reveal>
          <Reveal className="mpreview-img is-detail" delay={180}>
            <img src={detail.image} alt={l(detail.imageAlt)} loading="lazy" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
