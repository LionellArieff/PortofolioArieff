import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { getTranslations } from '../i18n/translations'

type IntroLoaderProps = {
  onRevealStart: () => void
  onComplete: () => void
}

export default function IntroLoader({ onRevealStart, onComplete }: IntroLoaderProps) {
  const { lang } = useLanguage()
  const t = getTranslations(lang).hero

  const [progress, setProgress] = useState(0)
  const [contentFading, setContentFading] = useState(false)
  const [lifting, setLifting] = useState(false)
  const [titleVisible, setTitleVisible] = useState(false)

  const revealedRef = useRef(false)
  const completedRef = useRef(false)
  const rafRef = useRef<number | null>(null)
  const timersRef = useRef<number[]>([])

  const onRevealStartRef = useRef(onRevealStart)
  const onCompleteRef = useRef(onComplete)
  onRevealStartRef.current = onRevealStart
  onCompleteRef.current = onComplete

  const clearAllTimers = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }

  const triggerReveal = () => {
    if (!revealedRef.current) {
      revealedRef.current = true
      document.body.style.overflow = ''
      onRevealStartRef.current()
    }
    setLifting(true)
  }

  const triggerComplete = () => {
    if (!completedRef.current) {
      completedRef.current = true
      document.body.style.overflow = ''
      onCompleteRef.current()
    }
  }

  const handleSkip = () => {
    clearAllTimers()
    setProgress(100)
    setContentFading(true)
    triggerReveal()
    const tEnd = window.setTimeout(triggerComplete, 750)
    timersRef.current.push(tEnd)
  }

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      triggerReveal()
      triggerComplete()
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const revealFrame = window.requestAnimationFrame(() => setTitleVisible(true))

    const duration = 1400
    const startTime = performance.now()

    const tick = (now: number) => {
      const elapsed = now - startTime
      const rawT = Math.min(elapsed / duration, 1)
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - rawT, 3)
      setProgress(Math.round(eased * 100))

      if (rawT < 1) {
        rafRef.current = window.requestAnimationFrame(tick)
      }
    }

    rafRef.current = window.requestAnimationFrame(tick)

    const tFade = window.setTimeout(() => {
      setContentFading(true)
    }, 1400)

    const tLift = window.setTimeout(() => {
      triggerReveal()
    }, 1700)

    const tDone = window.setTimeout(() => {
      triggerComplete()
    }, 2450)

    timersRef.current.push(tFade, tLift, tDone)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleSkip()
      }
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.cancelAnimationFrame(revealFrame)
      window.removeEventListener('keydown', onKeyDown)
      clearAllTimers()
      document.body.style.overflow = previousOverflow
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const paddedProgress = String(progress).padStart(3, '0')

  return (
    <div
      className={`fixed inset-0 z-[120] bg-[#16100C] text-cream-50 flex flex-col items-center justify-center px-6 select-none will-change-transform ${
        lifting ? '-translate-y-full' : 'translate-y-0'
      }`}
      style={{
        transition: 'transform 750ms cubic-bezier(0.76, 0, 0.24, 1)',
      }}
      role="status"
      aria-label="Loading portfolio"
    >
      {/* Centerpiece */}
      <div
        className={`flex flex-col items-center transition-all duration-300 ease-out ${
          contentFading ? 'opacity-0 -translate-y-2' : 'opacity-100 translate-y-0'
        }`}
      >
        <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.28em] text-brown-200/75 uppercase mb-3">
          &lt;/&gt; FULL STACK
        </span>

        {/* Masked upward title reveal */}
        <div className="overflow-hidden">
          <div
            className={`font-serif text-4xl sm:text-6xl md:text-7xl tracking-[0.28em] font-light text-cream-50 pl-[0.28em] transition-transform duration-700 ease-out ${
              titleVisible ? 'translate-y-0' : 'translate-y-full'
            }`}
          >
            ARIEFF
          </div>
        </div>

        {/* Thin horizontal progress rail */}
        <div className="w-[250px] sm:w-[340px] h-[1px] bg-cream-100/15 mt-7 overflow-hidden">
          <div
            className="h-full bg-cream-100/80 transition-[width] duration-75 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Sub-row: Name + 3-digit counter */}
        <div className="w-[250px] sm:w-[340px] flex items-center justify-between mt-3 font-mono text-[10px] sm:text-[11px] tracking-[0.22em] text-cream-200/65">
          <span>ARIEF DWI FIRMANSYAH</span>
          <span>{paddedProgress}</span>
        </div>
      </div>

      {/* Subtle Skip button */}
      <button
        type="button"
        onClick={handleSkip}
        className={`fixed bottom-6 right-6 px-3 py-1.5 rounded-full border border-cream-100/20 text-[11px] font-mono uppercase tracking-[0.2em] text-cream-200/60 hover:text-cream-50 hover:border-cream-100/50 transition-all cursor-pointer ${
          contentFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        {t.skipIntro}
      </button>
    </div>
  )
}
