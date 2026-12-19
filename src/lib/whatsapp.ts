import { contact } from '../data/site'
import type { Fragrance, Locale } from '../types'

export function inquiryMessage(locale: Locale, fragrance?: Fragrance): string {
  if (!fragrance) {
    return locale === 'ar'
      ? 'مرحبًا IZZURE، أودّ التعرّف على عطوركم.'
      : 'Hello IZZURE, I would like to learn more about your fragrances.'
  }
  const name = fragrance.name[locale]
  const volume = fragrance.volume ? ` (${fragrance.volume[locale]})` : ''
  return locale === 'ar'
    ? `مرحبًا IZZURE، أودّ طلب عطر «${name}»${volume}.`
    : `Hello IZZURE, I would like to order «${name}»${volume}.`
}

export function whatsappUrl(message: string): string | null {
  if (!contact.whatsapp) return null
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`
}
