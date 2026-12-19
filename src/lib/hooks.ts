import { useEffect, useRef, useState } from 'react'

export function useScrolled(threshold = 24): boolean {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])
  return scrolled
}

/**
 * Header visibility for "hide on scroll down, reveal on scroll up".
 * Direction only flips after a small accumulated distance, so trackpad
 * jitter and momentum tails never make the bar flicker.
 */
export function useHeaderScroll({
  scrolledAt = 40,
  hideAfter = 160,
  tolerance = 10,
  paused = false,
}: { scrolledAt?: number; hideAfter?: number; tolerance?: number; paused?: boolean } = {}) {
  const [state, setState] = useState({ scrolled: false, hidden: false })
  const pausedRef = useRef(paused)
  pausedRef.current = paused

  useEffect(() => {
    let lastY = window.scrollY
    let travel = 0
    let frame = 0

    const update = () => {
      frame = 0
      const y = Math.max(0, window.scrollY)
      const delta = y - lastY
      lastY = y
      // Reset the accumulator whenever the direction changes.
      travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta

      setState((prev) => {
        const scrolled = y > scrolledAt
        let hidden = prev.hidden
        if (pausedRef.current || y <= hideAfter) hidden = false
        else if (travel > tolerance) hidden = true
        else if (travel < -tolerance) hidden = false
        return prev.scrolled === scrolled && prev.hidden === hidden ? prev : { scrolled, hidden }
      })
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [scrolledAt, hideAfter, tolerance])

  // Revealing immediately when paused (menu open, focus inside the header).
  return paused ? { ...state, hidden: false } : state
}

export function useLockScroll(locked: boolean): void {
  useEffect(() => {
    if (!locked) return
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = previous
    }
  }, [locked])
}

export function useEscape(active: boolean, onEscape: () => void): void {
  const handler = useRef(onEscape)
  handler.current = onEscape
  useEffect(() => {
    if (!active) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') handler.current()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])
}

/** Returns true once the element has entered the viewport. */
export function useInView<T extends Element>(options: IntersectionObserverInit = {}) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08, ...options },
    )
    observer.observe(el)
    return () => observer.disconnect()
    // Options are static per element.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return { ref, inView }
}
