import { useEffect } from 'react'

/**
 * Observe tous les éléments .reveal dans le DOM
 * et ajoute la classe .in quand ils entrent dans le viewport.
 * À appeler dans chaque section.
 */
export function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )

    const elements = document.querySelectorAll('.reveal:not(.in)')
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  })
}
