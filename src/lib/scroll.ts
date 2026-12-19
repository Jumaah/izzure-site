/** Smoothly scroll to the footer contact block present on every page. */
export function scrollToContact(): void {
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
