'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

// Blocs de l'accueil qui entrent un par un, chacun à sa manière (voir .cascade dans refonte.css).
const CASCADE = '.cascade :is(.h-head, .h-news-lead, .h-news-item, .h-press, .h-team, .h-table tbody tr, .h-comp-link, .h-tv-screen, .h-tv-list > *, .h-foot > a, .h-fan, .h-fan-grid > a, .h-services > a, .h-programs > a, .h-partners)'

/** Apparition douce des sections marquées `.reveal` au défilement. Désactivée
 *  si l'utilisateur préfère réduire les animations ; sans JavaScript, tout
 *  reste visible. Une section déjà dépassée (saut d'ancre, défilement rapide)
 *  est affichée immédiatement. */
export function RevealObserver() {
  const pathname = usePathname()
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    document.documentElement.classList.add('js-reveal')
    let frame = 0
    const check = () => {
      frame = 0
      const limit = window.innerHeight * 0.92
      document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
        if (el.getBoundingClientRect().top < limit) el.classList.add('is-visible')
      })
      // Seul un bloc encore sous l'écran est masqué : ce qui est déjà visible ne clignote jamais.
      const waiting: Element[] = []
      const entering: HTMLElement[] = []
      document.querySelectorAll<HTMLElement>(CASCADE).forEach((el) => {
        const { top } = el.getBoundingClientRect()
        if (el.classList.contains('is-waiting')) { if (top < limit) entering.push(el) }
        else if (!el.classList.contains('is-in') && top > window.innerHeight) waiting.push(el)
      })
      waiting.forEach((el) => el.classList.add('is-waiting'))
      entering.forEach((el, i) => {
        el.style.setProperty('--wait', `${Math.min(i, 10) * 70}ms`)
        el.classList.replace('is-waiting', 'is-in')
      })
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(check) }
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [pathname])
  return null
}
