import heroCollection from '../assets/hero-collection.webp'
import type { Localized } from '../types'

/*
 * Site-level settings. Contact values come from the current IZZURE site
 * and must be confirmed before launch.
 */
export const contact = {
  /** International format without "+"; used for wa.me links. */
  whatsapp: '963937387728',
  phoneDisplay: '+963 937 387 728',
  email: 'hello@izzure.com',
  location: { ar: 'سوريا، حماة', en: 'Hama, Syria' } satisfies Localized,
  /** Not yet supplied. Leave empty to hide the link. */
  instagram: '',
}

/**
 * Hero visual slot. Replace `src` with the final transparent-background
 * collection photograph (PNG or WebP with alpha). The layout does not
 * depend on this image's colours.
 */
/** Brand signature shown before the homepage footer. Both languages always appear. */
export const signature = {
  ar: 'ليس عن الشدّة، بل عن المعنى.',
  en: 'Not volume, but meaning.',
}

export const heroVisual = {
  src: heroCollection,
  alt: {
    ar: 'عطر من IZZURE على حجر مع غصن مزهر',
    en: 'An IZZURE fragrance resting on stone beneath a flowering branch',
  } satisfies Localized,
  isPlaceholder: true,
}

const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

export { unsplash }
