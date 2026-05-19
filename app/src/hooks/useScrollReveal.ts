import { useEffect } from 'react'

export function useScrollReveal(threshold = 0.06) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const children = entry.target.querySelectorAll('[data-reveal]')
            children.forEach((el, i) => {
              (el as HTMLElement).style.transitionDelay = `${i * 60}ms`
              el.classList.add('revealed')
            })
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    )

    const sections = document.querySelectorAll('[data-scroll-reveal]')
    sections.forEach((s) => observer.observe(s))

    return () => observer.disconnect()
  }, [])
}