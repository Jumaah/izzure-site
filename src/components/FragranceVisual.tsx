import type { CSSProperties } from 'react'
import { useLocale } from '../i18n/LocaleContext'
import type { Fragrance } from '../types'

interface FragranceVisualProps {
  fragrance: Fragrance
  /** Give the image a view-transition name (one instance per page). */
  shared?: boolean
  eager?: boolean
  className?: string
  style?: CSSProperties
}

/** Product photo multiplied onto the fragrance's tone, so every image shares one surface. */
export function FragranceVisual({ fragrance, shared = false, eager = false, className = '', style }: FragranceVisualProps) {
  const { l, locale } = useLocale()
  return (
    <div
      className={`fv ${className}`}
      style={
        {
          '--tone': fragrance.tone,
          ...(shared ? { viewTransitionName: `fv-${fragrance.slug}` } : {}),
          ...style,
        } as CSSProperties
      }
      data-placeholder={
        fragrance.imageIsPlaceholder ? (locale === 'ar' ? 'صورة مؤقتة' : 'Placeholder image') : undefined
      }
    >
      <img
        src={fragrance.image}
        alt={locale === 'ar' ? `عطر ${l(fragrance.name)} من IZZURE` : `${l(fragrance.name)} by IZZURE`}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </div>
  )
}
