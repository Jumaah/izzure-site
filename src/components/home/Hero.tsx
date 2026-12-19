import { heroVisual } from '../../data/site'
import { useLocale } from '../../i18n/LocaleContext'
import { Emblem } from '../Brand'
import { ArrowIcon } from '../Icons'
import { Link } from '../Link'

/**
 * Integrated editorial hero. The collection image has a transparent
 * background and sits directly on the page surface; a fine gold halo,
 * a soft mist glow and a horizon hairline anchor it without a frame.
 * Replace `heroVisual.src` in data/site.ts with the final photograph.
 */
export function Hero() {
  const { t, l } = useLocale()
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-title">
          <p className="hero-eyebrow load-in" style={{ animationDelay: '120ms' }}>
            <Emblem size={40} />
            <span>{t.hero.eyebrow}</span>
          </p>
          <h1 id="hero-title" className="display load-in" style={{ animationDelay: '220ms' }}>
            <span className="display-line">{t.hero.titleA}</span>
            <span className="display-line">
              <em className="display-accent">{t.hero.titleAccent}</em> {t.hero.titleB}
            </span>
          </h1>
        </div>

        <figure className="hero-visual" data-placeholder="Hero · transparent collection image">
          <span className="hero-glow" aria-hidden="true" />
          <svg className="hero-halo" viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="49.5" pathLength="1" />
          </svg>
          <img src={heroVisual.src} alt={l(heroVisual.alt)} className="hero-img" fetchPriority="high" decoding="async" />
        </figure>

        <div className="hero-body load-in" style={{ animationDelay: '380ms' }}>
          <p className="hero-lede">{t.hero.lede}</p>
          <div className="hero-actions">
            <Link to={{ page: 'collection' }} className="btn btn-primary">
              <span>{t.hero.cta}</span>
              <ArrowIcon />
            </Link>
            <Link to={{ page: 'maison' }} className="text-link">
              {t.hero.secondary}
            </Link>
          </div>
        </div>
      </div>

      <div className="container hero-foot" aria-hidden="true">
        <span className="hero-scroll">
          <i />
        </span>
        <span className="latin" dir="ltr">
          Felt in presence — Crafted in silence
        </span>
      </div>
    </section>
  )
}
