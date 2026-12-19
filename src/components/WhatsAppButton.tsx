import { useApp } from './AppContext'
import { WhatsAppIcon } from './Icons'
import type { Fragrance } from '../types'

type Variant = 'primary' | 'ivory' | 'quiet' | 'link'

/** Every WhatsApp action routes through the inquiry sheet so the message can be reviewed. */
export function WhatsAppButton({
  fragrance,
  label,
  variant = 'primary',
  size,
  className = '',
  tabIndex,
  onBeforeOpen,
}: {
  fragrance?: Fragrance
  label: string
  variant?: Variant
  size?: 'lg'
  className?: string
  tabIndex?: number
  onBeforeOpen?: () => void
}) {
  const { openInquiry } = useApp()
  const cls = variant === 'link' ? 'text-link' : `btn btn-${variant} ${size === 'lg' ? 'btn-lg' : ''}`
  return (
    <button
      type="button"
      className={`${cls} ${className}`}
      tabIndex={tabIndex}
      onClick={() => {
        onBeforeOpen?.()
        openInquiry(fragrance)
      }}
    >
      <WhatsAppIcon />
      <span>{label}</span>
    </button>
  )
}
