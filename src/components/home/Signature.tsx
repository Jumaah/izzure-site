import { signature } from '../../data/site'
import { useLocale } from '../../i18n/LocaleContext'
import { Wordmark } from '../Brand'
import { Reveal } from '../Reveal'

/** A quiet brand interlude that carries the dark Maison moment into the footer. */
export function Signature() {
  const { locale } = useLocale()
  const other = locale === 'ar' ? 'en' : 'ar'
  return (
    <section className="signature" aria-label="IZZURE">
      <span className="signature-haze" aria-hidden="true" />
      <div className="container signature-inner">
        <span className="signature-thread" aria-hidden="true" />
        <Reveal className="signature-mark">
          <Wordmark inverse height={22} />
        </Reveal>
        <Reveal as="p" className="signature-line" delay={120}>
          {signature[locale]}
        </Reveal>
        <Reveal
          as="p"
          className={`signature-echo ${other === 'en' ? 'latin' : ''}`}
          delay={220}
          lang={other}
          dir={other === 'ar' ? 'rtl' : 'ltr'}
        >
          {signature[other]}
        </Reveal>
      </div>
    </section>
  )
}
