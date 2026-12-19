import wordmark from '../assets/wordmark.png'
import emblem from '../assets/emblem.png'

/* Existing IZZURE marks, used as supplied (not redrawn). */

export function Wordmark({ inverse = false, height = 18 }: { inverse?: boolean; height?: number }) {
  return (
    <img
      src={wordmark}
      alt="IZZURE"
      className={`wordmark ${inverse ? 'is-inverse' : ''}`}
      style={{ height }}
      width={Math.round(height * 6.28)}
      height={height}
    />
  )
}

export function Emblem({ size = 72, className = '' }: { size?: number; className?: string }) {
  return (
    <img
      src={emblem}
      alt=""
      aria-hidden="true"
      className={`emblem ${className}`}
      width={size}
      height={size}
      style={{ width: size, height: size }}
    />
  )
}
