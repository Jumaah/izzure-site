import { useLocale } from '../i18n/LocaleContext'
import type { Chapter } from '../types'
import { Reveal } from './Reveal'

/** One chapter of the Maison story. All four stages share this composition. */
export function MaisonStage({ chapter: c, flipped }: { chapter: Chapter; flipped: boolean }) {
  const { l, locale } = useLocale()
  return (
    <article className={`stage container ${flipped ? 'is-flipped' : ''}`} aria-labelledby={`stage-${c.index}`}>
      <Reveal className="stage-media">
        <img
          src={c.image}
          alt={l(c.imageAlt)}
          loading="lazy"
          data-placeholder={c.imageIsPlaceholder ? 'Placeholder image' : undefined}
        />
      </Reveal>
      <div className="stage-copy">
        {locale === 'ar' && (
          <Reveal as="p" className="stage-kicker">
            <span className="latin" dir="ltr">
              {c.latin}
            </span>
          </Reveal>
        )}
        <Reveal as="h2" id={`stage-${c.index}`} className="h2" delay={100}>
          {l(c.title)}
        </Reveal>
        <Reveal as="p" className="stage-excerpt" delay={160}>
          {l(c.excerpt)}
        </Reveal>
        <Reveal as="p" className="stage-body" delay={220}>
          {l(c.body)}
        </Reveal>
      </div>
    </article>
  )
}
