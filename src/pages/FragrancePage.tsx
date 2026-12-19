import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useApp } from '../components/AppContext'
import { FragranceDetail } from '../components/FragranceDetail'
import { FragranceVisual } from '../components/FragranceVisual'
import { ArrowIcon, ShareIcon } from '../components/Icons'
import { Link } from '../components/Link'
import { Reveal } from '../components/Reveal'
import { SectionLabel } from '../components/SectionLabel'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { findFragrance, fragrances } from '../data/fragrances'
import { useLocale } from '../i18n/LocaleContext'
import type { Fragrance } from '../types'

export default function FragrancePage({ slug }: { slug: string }) {
  const fragrance = findFragrance(slug)
  if (!fragrance) return <NotFound />
  return <FragranceView f={fragrance} />
}

function NotFound() {
  const { t } = useLocale()
  return (
    <section className="container notfound">
      <h1 className="page-title">{t.fragrance.notFound}</h1>
      <Link to={{ page: 'collection' }} className="btn btn-primary">
        <span>{t.fragrance.backToCollection}</span>
        <ArrowIcon />
      </Link>
    </section>
  )
}

function FragranceView({ f }: { f: Fragrance }) {
  const { t, l } = useLocale()
  const { toast } = useApp()
  const i = fragrances.indexOf(f)
  const next = fragrances[(i + 1) % fragrances.length]
  const others = fragrances.filter((x) => x.slug !== f.slug)

  const mediaRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const [showBar, setShowBar] = useState(false)

  // Mobile action bar: visible once the image has scrolled away and the inline action is off screen.
  useEffect(() => {
    let mediaGone = false
    let ctaVisible = false
    const update = () => setShowBar(mediaGone && !ctaVisible)
    const mediaObserver = new IntersectionObserver(([e]) => {
      mediaGone = !e.isIntersecting && e.boundingClientRect.top < 0
      update()
    })
    const ctaObserver = new IntersectionObserver(([e]) => {
      ctaVisible = e.isIntersecting
      update()
    })
    if (mediaRef.current) mediaObserver.observe(mediaRef.current)
    const cta = ctaRef.current?.querySelector('.detail-cta')
    if (cta) ctaObserver.observe(cta)
    return () => {
      mediaObserver.disconnect()
      ctaObserver.disconnect()
    }
  }, [f.slug])

  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
        await navigator.share({ title: `${l(f.name)} — IZZURE`, text: l(f.line), url })
        return
      }
      await navigator.clipboard.writeText(url)
      toast(t.fragrance.copied)
    } catch {
      toast(t.fragrance.copyFailed)
    }
  }

  return (
    <>
      <article className="product" style={{ '--tone-deep': f.toneDeep } as CSSProperties}>
        <div className="product-grid">
          <div className="product-gallery" ref={mediaRef}>
            <div className="product-sticky">
              <FragranceVisual fragrance={f} shared eager className="product-main" />
              <p className="product-gallery-meta">
                <span className="latin" dir="ltr">
                  {f.latin}
                </span>
                <span className="rule" />
                <span className="latin" dir="ltr">
                  Eau de Parfum
                </span>
              </p>
            </div>
          </div>

          <div className="product-info load-in" ref={ctaRef}>
            <nav className="crumbs" aria-label={t.fragrance.breadcrumb}>
              <Link to={{ page: 'collection' }}>{t.fragrance.breadcrumb}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{l(f.name)}</span>
            </nav>
            <FragranceDetail
              fragrance={f}
              actions={
                <button type="button" className="btn btn-quiet" onClick={share}>
                  <ShareIcon />
                  <span>{t.fragrance.share}</span>
                </button>
              }
            />
          </div>
        </div>
      </article>

      <section className="mood" aria-hidden="true">
        <img src={f.mood} alt="" loading="lazy" data-placeholder="Mood image" />
        <div className="mood-veil" />
        <Reveal className="container mood-copy">
          <p className="mood-name">{l(f.name)}</p>
          <p className="mood-line">{l(f.line)}</p>
        </Reveal>
      </section>

      <section className="container next" aria-label={t.fragrance.next}>
        <Link to={{ page: 'fragrance', slug: next.slug }} className="next-link">
          <span className="next-label">{t.fragrance.next}</span>
          <span className="next-name">{l(next.name)}</span>
          <span className="next-arrow">
            <ArrowIcon size={28} />
          </span>
        </Link>
      </section>

      <section className="container others" aria-labelledby="others-title">
        <div className="others-head">
          <SectionLabel>{t.fragrance.fromHouse}</SectionLabel>
          <h2 id="others-title" className="h3">
            {t.fragrance.others}
          </h2>
        </div>
        <div className="others-list">
          {others.map((o, k) => (
            <Reveal key={o.slug} delay={k * 90}>
              <Link to={{ page: 'fragrance', slug: o.slug }} className="other">
                <FragranceVisual fragrance={o} shared />
                <span className="other-row">
                  <span className="other-name">{l(o.name)}</span>
                  <span className="other-latin latin" dir="ltr">
                    {o.latin}
                  </span>
                </span>
                <span className="other-line">{l(o.line)}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <div className={`action-bar ${showBar ? 'is-on' : ''}`} aria-hidden={!showBar} inert={!showBar}>
        <div className="action-bar-name">
          <span>{l(f.name)}</span>
          <small>{l(f.character)}</small>
        </div>
        <WhatsAppButton fragrance={f} label={t.fragrance.orderShort} />
      </div>
    </>
  )
}
