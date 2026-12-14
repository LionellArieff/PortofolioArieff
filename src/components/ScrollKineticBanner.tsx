import { useEffect, useRef } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { getTranslations } from '../i18n/translations'

export default function ScrollKineticBanner() {
  const { lang } = useLanguage()
  const words = getTranslations(lang).kineticBanner

  const sectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let rafId: number | null = null

    const update = () => {
      rafId = null
      const el = sectionRef.current
      const track = trackRef.current
      if (!el || !track) return

      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 800
      const total = vh + rect.height
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / total))

      // Smoothly slide horizontally from +6% to -18% across viewport scroll
      const shiftPercent = 6 - progress * 24
      track.style.transform = `translate3d(${shiftPercent}%, 0, 0)`
    }

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [])

  const phrase = words.join('  •  ')

  return (
    <div
      ref={sectionRef}
      aria-hidden="true"
      className="relative py-10 sm:py-14 bg-[#0E0B09] border-t border-white/[0.06] overflow-hidden select-none"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#0E0B09] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#0E0B09] to-transparent z-10" />

      <div
        ref={trackRef}
        className="flex items-center gap-10 whitespace-nowrap will-change-transform transition-transform duration-75 ease-out"
      >
        <span className="font-display font-black uppercase tracking-tight leading-none text-[15vw] sm:text-[10.5vw] text-cream-50/[0.92]">
          {phrase}
        </span>
        <span className="font-display font-black uppercase tracking-tight leading-none text-[15vw] sm:text-[10.5vw] text-transparent [-webkit-text-stroke:1.5px_rgba(201,169,138,0.45)]">
          {phrase}
        </span>
      </div>
    </div>
  )
}
