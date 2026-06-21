import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Adds the "in" class to .reveal elements as they scroll into view.
// Re-runs on every route change so freshly-mounted pages animate too.
export default function useReveal() {
  const loc = useLocation()
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in)')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('in') }),
      { threshold: 0.12 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [loc.pathname])
}
