import { useEffect } from 'react'

// Scroll-reveal that is robust to dynamically added content (search results,
// "load more", filter tabs, route changes).
//
// Progressive enhancement: the hide state is only applied once JS adds the
// `reveal-on` class to <html>, so if anything goes wrong content stays visible
// rather than blank. An IntersectionObserver fades elements in as they enter
// the viewport, and a MutationObserver picks up any newly-added `.reveal`
// nodes so they get observed too.
export default function useReveal() {
  useEffect(() => {
    const root = document.documentElement
    root.classList.add('reveal-on')

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.06, rootMargin: '0px 0px 12% 0px' }
    )

    const observe = (node) => {
      if (node.nodeType !== 1) return
      if (node.classList && node.classList.contains('reveal') && !node.classList.contains('in')) io.observe(node)
      if (node.querySelectorAll) node.querySelectorAll('.reveal:not(.in)').forEach((el) => io.observe(el))
    }

    observe(document.body)

    const mo = new MutationObserver((muts) => {
      muts.forEach((m) => m.addedNodes.forEach(observe))
    })
    mo.observe(document.body, { childList: true, subtree: true })

    // Safety net: never leave anything hidden for long.
    const fallback = setTimeout(() => {
      document.querySelectorAll('.reveal:not(.in)').forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.top < window.innerHeight) el.classList.add('in')
      })
    }, 1600)

    return () => {
      io.disconnect()
      mo.disconnect()
      clearTimeout(fallback)
    }
  }, [])
}
