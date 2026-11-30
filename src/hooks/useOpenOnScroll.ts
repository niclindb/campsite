import { useEffect, useRef } from 'react'

// The page's one scroll moment: when the element first scrolls into view,
// it opens out from a narrower frame to its full width.
// Only elements still below the screen at load get the effect, so nothing
// visible ever jumps, and with reduced motion or no JS it simply shows.
export function useOpenOnScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight) return
    el.classList.add('open-pre')
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        el.classList.add('open-in')
        io.disconnect()
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return ref
}
