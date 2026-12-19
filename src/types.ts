/* Shared domain types for the IZZURE site. */

export type Locale = 'ar' | 'en'
export type Direction = 'rtl' | 'ltr'

/** A string authored in both site languages. */
export type Localized<T = string> = Record<Locale, T>

export type MomentKey = 'all' | 'day' | 'summer' | 'evening' | 'winter'

export interface FragranceNote {
  label: Localized
  /** `null` means the note has not been supplied yet. */
  value: Localized | null
}

export interface Fragrance {
  slug: string
  index: string
  name: Localized
  /** Latin rendering shown as an editorial accent. */
  latin: string
  latinIsPlaceholder: boolean
  line: Localized
  description: Localized | null
  notes: FragranceNote[]
  character: Localized
  moment: Localized
  momentKey: Exclude<MomentKey, 'all'>
  volume: Localized | null
  /** Background tone the product photo is multiplied onto. */
  tone: string
  /** Darker accent derived from the fragrance mood. */
  toneDeep: string
  image: string
  imageIsPlaceholder: boolean
  /** Atmospheric image for the mood band. */
  mood: string
}

export interface Chapter {
  index: string
  title: Localized
  latin: string
  image: string
  imageAlt: Localized
  imageIsPlaceholder: boolean
  excerpt: Localized
  body: Localized
}

export type Page = 'home' | 'collection' | 'maison'

export type Route =
  | { page: Page; locale: Locale }
  | { page: 'fragrance'; slug: string; locale: Locale }

/** Route without locale; the active locale is applied when linking. */
export type RouteTarget = { page: Page } | { page: 'fragrance'; slug: string }
