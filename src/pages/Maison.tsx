import { Emblem } from '../components/Brand'
import { ArrowIcon } from '../components/Icons'
import { Link } from '../components/Link'
import { MaisonStage } from '../components/MaisonStage'
import { chapters, maisonHeroImage } from '../data/chapters'
import { useLocale } from '../i18n/LocaleContext'

export default function Maison() {
  const { t, l } = useLocale()
  return (
    <>
      {/* Preserved hero: dark, cinematic, restrained gold. */}
      <section className="maison-hero" aria-labelledby="maison-title">
        <div className="container maison-hero-inner">
          <div className="maison-hero-copy">
            <Emblem size={84} className="load-in maison-emblem" />
            <p className="eyebrow eyebrow-inverse load-in" style={{ animationDelay: '120ms' }}>
              {t.maison.label}
            </p>
            <h1 id="maison-title" className="maison-title load-in" style={{ animationDelay: '200ms' }}>
              {t.maison.titleA}
              <br />
              <span>{t.maison.titleB}</span>
            </h1>
            <p className="maison-latin latin load-in" dir="ltr" style={{ animationDelay: '300ms' }}>
              Felt in presence. Crafted in silence.
            </p>
          </div>
          <figure className="maison-hero-figure load-in" style={{ animationDelay: '260ms' }}>
            <img src={maisonHeroImage} alt={l(chapters[0].imageAlt)} />
            <figcaption className="latin" dir="ltr">
              IZZURE — Maison de Parfum
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="stages" aria-label={t.maison.label}>
        <span className="stages-thread" aria-hidden="true" />
        {chapters.map((c, i) => (
          <MaisonStage key={c.index} chapter={c} flipped={i % 2 === 1} />
        ))}
      </section>

      <section className="container stages-close">
        <p className="stages-close-title">{t.maison.closingTitle}</p>
        <Link to={{ page: 'collection' }} className="btn btn-primary">
          <span>{t.maison.closingCta}</span>
          <ArrowIcon />
        </Link>
      </section>
    </>
  )
}
