import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react'
import {
  Github,
  Linkedin,
  Instagram,
  ArrowDown,
  Download,
  ExternalLink,
  Eye,
  X,
  ZoomIn,
  Terminal,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { getTranslations } from '../i18n/translations'
import { TECH_REGISTRY } from './TechIcons'

const HERO_TECH_IDS = ['react', 'flutter', 'laravel', 'php', 'mysql', 'python']

const BARCODE_BARS = [
  { x: 0, w: 2 },
  { x: 4, w: 1 },
  { x: 7, w: 3 },
  { x: 12, w: 1 },
  { x: 15, w: 2 },
  { x: 19, w: 1 },
  { x: 22, w: 3 },
  { x: 27, w: 1.5 },
  { x: 31, w: 1 },
  { x: 34, w: 2.5 },
  { x: 38, w: 1 },
  { x: 41, w: 2 },
  { x: 45, w: 1 },
  { x: 48, w: 3 },
  { x: 53, w: 1 },
  { x: 56, w: 2 },
]

export default function Hero({ introReady = true }: { introReady?: boolean }) {
  const { lang } = useLanguage()
  const t = getTranslations(lang).hero

  const [roleIndex, setRoleIndex] = useState(0)
  const [displayedRole, setDisplayedRole] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [charIndex, setCharIndex] = useState(0)
  const [showProfileModal, setShowProfileModal] = useState(false)

  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 })
  const [spotlight, setSpotlight] = useState({ x: 50, y: 35 })
  const [canTilt, setCanTilt] = useState(false)
  const cardWrapperRef = useRef<HTMLDivElement>(null)
  const heroSectionRef = useRef<HTMLElement>(null)
  const watermarkRef = useRef<HTMLDivElement>(null)
  const leftColRef = useRef<HTMLDivElement>(null)
  const rightColRef = useRef<HTMLDivElement>(null)

  // Detect desktop fine-pointer without reduced-motion preference
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isCoarse = window.matchMedia('(pointer: coarse)').matches
    setCanTilt(!prefersReduced && !isCoarse)
  }, [])

  // Lightweight passive scroll-linked depth parallax
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let rafId: number | null = null

    const updateParallax = () => {
      rafId = null
      const section = heroSectionRef.current
      if (!section) return

      const rect = section.getBoundingClientRect()
      const scrolled = Math.max(0, -rect.top)
      const ratio = Math.min(scrolled / Math.max(rect.height, 1), 1)

      if (watermarkRef.current) {
        watermarkRef.current.style.transform = `translate3d(-50%, calc(-50% + ${ratio * 90}px), 0) scale(${1 + ratio * 0.08})`
      }
      if (leftColRef.current) {
        leftColRef.current.style.transform = `translate3d(0, ${-ratio * 28}px, 0)`
      }
      if (rightColRef.current) {
        rightColRef.current.style.transform = `translate3d(0, ${ratio * 34}px, 0)`
      }
    }

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateParallax)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [])

  // Reset typewriter smoothly when language changes
  useEffect(() => {
    setDisplayedRole('')
    setCharIndex(0)
    setIsDeleting(false)
    setRoleIndex(0)
  }, [lang])

  // Typewriter effect
  useEffect(() => {
    const roles = t.roles
    const currentRole = roles[roleIndex % roles.length]
    let timeout: ReturnType<typeof setTimeout>

    if (!isDeleting && charIndex < currentRole.length) {
      timeout = setTimeout(() => {
        setDisplayedRole(currentRole.slice(0, charIndex + 1))
        setCharIndex(charIndex + 1)
      }, 75)
    } else if (!isDeleting && charIndex === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2100)
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setDisplayedRole(currentRole.slice(0, charIndex - 1))
        setCharIndex(charIndex - 1)
      }, 38)
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false)
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }

    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, roleIndex, t.roles])

  const handleCardMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!canTilt || !cardWrapperRef.current) return
    const rect = cardWrapperRef.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height

    const rotateY = (px - 0.5) * 12 // max ±6deg
    const rotateX = (0.5 - py) * 12 // max ±6deg

    setTilt({ rotateX, rotateY })
    setSpotlight({ x: Math.round(px * 100), y: Math.round(py * 100) })
  }

  const handleCardMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 })
    setSpotlight({ x: 50, y: 35 })
  }

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const marqueeText = `${t.marqueeItems.join('  ✦  ')}  ✦  `

  return (
    <section
      id="home"
      ref={heroSectionRef}
      className="relative bg-[#0E0B09] text-cream-50 overflow-hidden pt-24 md:pt-28"
    >
      {/* Subtle dark architectural grid */}
      <div className="absolute inset-0 grid-bg-dark opacity-90 pointer-events-none" />

      {/* Dual ambient radial glows */}
      <div
        className="absolute -top-10 right-[5%] w-[520px] h-[520px] rounded-full blur-[120px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(56,189,248,0.16) 0%, rgba(14,11,9,0) 70%)',
        }}
      />
      <div
        className="absolute bottom-24 left-[2%] w-[480px] h-[480px] rounded-full blur-[110px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(155,118,83,0.16) 0%, rgba(14,11,9,0) 70%)',
        }}
      />

      {/* Ultra-subtle editorial background watermark */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="font-serif uppercase text-white/[0.025] text-[22vw] select-none pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 leading-none whitespace-nowrap will-change-transform"
      >
        ARIEFF
      </div>

      {/* Main Container */}
      <div className="container-max section-padding relative z-10 pb-8 lg:pb-12">
        {/* Top Editorial Micro-Row */}
        <div
          className={`flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 lg:mb-8 border-b border-white/10 transition-all duration-700 ease-out ${
            introReady ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
          style={{ transitionDelay: introReady ? '140ms' : '0ms' }}
        >
          {/* Live Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 text-xs font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span>{t.status}</span>
          </div>

          {/* Barcode + Location & Campus */}
          <div className="flex items-center gap-3 text-right">
            <svg
              width="52"
              height="20"
              viewBox="0 0 60 24"
              fill="none"
              className="text-cream-200/70 hidden sm:block flex-shrink-0"
              aria-hidden="true"
            >
              {BARCODE_BARS.map((bar, idx) => (
                <rect key={idx} x={bar.x} y="0" width={bar.w} height="24" fill="currentColor" />
              ))}
            </svg>
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
              <span className="font-serif italic text-cream-100 text-base">{t.locationLine}</span>
              <span className="text-cream-200/35" aria-hidden="true">
                •
              </span>
              <span className="font-mono text-[11px] tracking-wider uppercase text-cream-200/65">
                {t.campusLine}
              </span>
            </div>
          </div>
        </div>

        {/* 12-Column Asymmetric Split */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-center">
          {/* ── LEFT COLUMN (7 cols): Identity, Tech Strip, CTAs ── */}
          <div ref={leftColRef} className="lg:col-span-7 order-2 lg:order-1 relative z-20 will-change-transform">
            {/* Eyebrow badge */}
            <div
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-sky-300 font-mono text-xs tracking-widest uppercase mb-5 transition-all duration-700 ease-out ${
                introReady ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
              style={{ transitionDelay: introReady ? '200ms' : '0ms' }}
            >
              <Terminal size={12} aria-hidden="true" />
              <span>{t.eyebrow}</span>
            </div>

            {/* Stacked Editorial Headline */}
            <h1 aria-label="Arief Dwi Firmansyah" className="select-none">
              <span className="block overflow-hidden">
                <span
                  className={`block font-display font-black tracking-tight text-cream-50 text-4xl sm:text-6xl xl:text-[4.5rem] leading-[1.0] transition-transform duration-700 ease-out ${
                    introReady ? 'translate-y-0' : 'translate-y-full'
                  }`}
                  style={{ transitionDelay: introReady ? '240ms' : '0ms' }}
                >
                  ARIEF DWI
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span
                  className={`block font-serif italic font-semibold text-5xl sm:text-7xl xl:text-[5.25rem] leading-[0.98] bg-gradient-to-r from-cream-50 via-brown-200 to-sky-300 bg-clip-text text-transparent transition-transform duration-700 ease-out ${
                    introReady ? 'translate-y-0' : 'translate-y-full'
                  }`}
                  style={{ transitionDelay: introReady ? '330ms' : '0ms' }}
                >
                  Firmansyah
                </span>
              </span>
            </h1>

            {/* Dynamic Typewriter Specialty Line */}
            <div
              className={`flex items-center gap-2 font-mono text-sm sm:text-base text-cream-200/80 mt-4 mb-4 transition-all duration-700 ease-out ${
                introReady ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
              style={{ transitionDelay: introReady ? '390ms' : '0ms' }}
            >
              <span className="text-sky-300">&gt;</span>
              <span>
                {displayedRole}
                <span className="cursor-blink text-brown-200">|</span>
              </span>
            </div>

            {/* Positioning Description */}
            <p
              className={`text-sm sm:text-base lg:text-lg text-cream-200/70 max-w-xl leading-relaxed mb-6 transition-all duration-700 ease-out ${
                introReady ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
              style={{ transitionDelay: introReady ? '440ms' : '0ms' }}
            >
              {t.description}
            </p>

            {/* Interactive Official Tech Stack Strip */}
            <div
              className={`inline-flex flex-wrap items-center gap-2 p-2 rounded-2xl bg-white/[0.04] border border-white/10 mb-7 transition-all duration-700 ease-out ${
                introReady ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
              style={{ transitionDelay: introReady ? '500ms' : '0ms' }}
            >
              {HERO_TECH_IDS.map((id) => {
                const tech = TECH_REGISTRY[id]
                if (!tech) return null
                const { Icon, name, color } = tech
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => scrollTo('tech-stack')}
                    title={name}
                    aria-label={name}
                    className="p-2 rounded-xl bg-white/[0.07] hover:bg-white/[0.15] border border-white/5 hover:border-white/20 hover:-translate-y-0.5 transition-all cursor-pointer"
                  >
                    <Icon
                      size={17}
                      style={{ color }}
                      className="drop-shadow-[0_0_8px_rgba(255,255,255,0.16)]"
                      aria-hidden="true"
                    />
                  </button>
                )
              })}

              <button
                type="button"
                onClick={() => scrollTo('fullstack-flow')}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-mono text-cream-200/80 hover:text-cream-50 hover:bg-white/[0.08] transition-colors cursor-pointer"
              >
                <span>+ Full Stack</span>
                <ArrowDown size={12} aria-hidden="true" />
              </button>
            </div>

            {/* High-Contrast CTA Buttons */}
            <div
              className={`flex flex-wrap gap-3 mb-7 transition-all duration-700 ease-out ${
                introReady ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
              style={{ transitionDelay: introReady ? '560ms' : '0ms' }}
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo('projects')
                }}
                className="bg-cream-50 text-brown-900 hover:bg-brown-200 font-semibold px-5 py-3 rounded-xl inline-flex items-center gap-2 text-sm transition-all shadow-lg shadow-black/30 cursor-pointer group"
              >
                <ExternalLink size={15} className="group-hover:rotate-12 transition-transform" />
                <span>{t.ctaProjects}</span>
              </a>

              <a
                href="/cv-arief-dwi-firmansyah.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/[0.07] text-cream-50 border border-white/15 hover:bg-white/[0.14] hover:border-cream-200/40 font-semibold px-5 py-3 rounded-xl inline-flex items-center gap-2 text-sm transition-all cursor-pointer group"
              >
                <Eye size={15} className="group-hover:scale-110 transition-transform" />
                <span>{t.ctaViewCv}</span>
              </a>

              <a
                href="/cv-arief-dwi-firmansyah.pdf"
                download="CV_Arief_Dwi_Firmansyah.pdf"
                className="bg-white/[0.04] text-cream-100 border border-white/15 hover:bg-white/[0.12] hover:border-cream-200/40 font-semibold px-5 py-3 rounded-xl inline-flex items-center gap-2 text-sm transition-all cursor-pointer group"
              >
                <Download size={15} className="group-hover:translate-y-0.5 transition-transform" />
                <span>{t.ctaDownloadCv}</span>
              </a>
            </div>

            {/* Social Links + Subtle Motto */}
            <div
              className={`flex flex-wrap items-center gap-4 transition-all duration-700 ease-out ${
                introReady ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
              style={{ transitionDelay: introReady ? '620ms' : '0ms' }}
            >
              <div className="flex items-center gap-2.5">
                {[
                  {
                    href: 'https://github.com/LionellArieff',
                    icon: Github,
                    label: 'GitHub',
                  },
                  {
                    href: 'https://www.linkedin.com/in/arief-dwi-firmansyah-680759437?utm_source=share_via&utm_content=profile&utm_medium=member_android',
                    icon: Linkedin,
                    label: 'LinkedIn',
                  },
                  {
                    href: 'https://www.instagram.com/ariefdwifirmansyah__',
                    icon: Instagram,
                    label: 'Instagram',
                  },
                ].map(({ href, icon: Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="p-2.5 rounded-xl border border-white/15 bg-white/[0.05] text-cream-200
                               hover:text-cream-50 hover:border-sky-300/40 hover:bg-white/[0.12] hover:-translate-y-0.5
                               transition-all duration-200 cursor-pointer"
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>

              <span className="hidden sm:inline-block h-5 w-px bg-white/15" aria-hidden="true" />

              <p className="text-xs sm:text-sm font-serif italic text-cream-200/60 max-w-sm">
                &ldquo;{t.principleQuote}&rdquo;
              </p>
            </div>
          </div>

          {/* ── RIGHT COLUMN (5 cols): Interactive 3D Spotlight Portrait ── */}
          <div ref={rightColRef} className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end relative z-20 will-change-transform">
            <div
              ref={cardWrapperRef}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              className="[perspective:1000px] relative w-full max-w-[310px] sm:max-w-[355px] lg:max-w-[385px]"
            >
              {/* Floating Clickable Chip — Top Left (outside portrait edge) */}
              <button
                type="button"
                onClick={() => scrollTo('fullstack-flow')}
                className={`hidden sm:block absolute -left-8 top-8 z-30 bg-[#15110E]/90 backdrop-blur-md border border-white/15 rounded-xl px-3.5 py-2.5 shadow-xl hover:border-sky-300/40 float-card-left cursor-pointer text-left transition-all duration-700 ${
                  introReady ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: introReady ? '480ms' : '0ms' }}
              >
                <div className="text-sky-300/80 font-semibold text-[10px] font-mono tracking-wider mb-0.5">
                  {t.cardFocusLabel}
                </div>
                <div className="text-cream-50 text-xs font-semibold">{t.cardFocusValue}</div>
              </button>

              {/* Floating Clickable Chip — Bottom Right (outside portrait edge) */}
              <button
                type="button"
                onClick={() => scrollTo('experience')}
                className={`hidden sm:block absolute -right-5 bottom-12 z-30 bg-[#15110E]/90 backdrop-blur-md border border-white/15 rounded-xl px-3.5 py-2.5 shadow-xl hover:border-brown-300/50 float-card-right cursor-pointer text-left transition-all duration-700 ${
                  introReady ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: introReady ? '560ms' : '0ms' }}
              >
                <div className="text-brown-200/80 font-semibold text-[10px] font-mono tracking-wider mb-0.5">
                  {t.cardStudyLabel}
                </div>
                <div className="text-cream-50 text-xs font-semibold">{t.cardStudyValue}</div>
              </button>

              {/* 3D Tilted Luminous Portrait Frame */}
              <div
                className={`p-[1px] rounded-2xl bg-gradient-to-br from-sky-400/45 via-white/15 to-brown-300/40 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.92),0_0_55px_-18px_rgba(56,189,248,0.28)] ${
                  introReady ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-6'
                }`}
                style={{
                  transform: canTilt
                    ? `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`
                    : undefined,
                  transition:
                    tilt.rotateX === 0 && tilt.rotateY === 0
                      ? 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1), opacity 800ms ease-out 180ms'
                      : 'transform 90ms ease-out, opacity 800ms ease-out 180ms',
                }}
              >
                <button
                  type="button"
                  onClick={() => setShowProfileModal(true)}
                  title={t.clickPhotoTitle}
                  aria-label={t.clickPhotoTitle}
                  className="relative block w-full aspect-[9/14] max-h-[64vh] rounded-[15px] overflow-hidden bg-[#0A0D12] cursor-pointer group/profile text-left focus-visible:ring-2 focus-visible:ring-sky-300"
                >
                  <img
                    src="/profile.jpg"
                    alt="Arief Dwi Firmansyah — Informatics Engineering"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover/profile:scale-[1.03]"
                  />

                  {/* Soft inner cinematic edge vignette */}
                  <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_40px_rgba(14,11,9,0.78)]" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0E0B09]/85 via-[#0E0B09]/25 to-transparent" />

                  {/* Dynamic cursor spotlight sheen */}
                  {canTilt && (
                    <div
                      className="pointer-events-none absolute inset-0 opacity-0 group-hover/profile:opacity-100 transition-opacity duration-300"
                      style={{
                        background: `radial-gradient(circle 220px at ${spotlight.x}% ${spotlight.y}%, rgba(186,230,253,0.18), transparent 70%)`,
                      }}
                    />
                  )}

                  {/* Bottom HUD bar */}
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="px-2.5 py-1 rounded-lg bg-[#0E0B09]/75 backdrop-blur-md border border-white/10 text-[10px] font-mono tracking-wider text-cream-100/90 uppercase">
                      INFORMATICS ENGINEERING
                    </span>
                    <span className="p-1.5 rounded-lg bg-[#0E0B09]/75 backdrop-blur-md border border-white/15 text-cream-100 group-hover/profile:bg-cream-50 group-hover/profile:text-brown-900 transition-colors">
                      <ZoomIn size={13} aria-hidden="true" />
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── TILTED MARQUEE RIBBON DIVIDER ── */}
      <div className="relative mt-8 sm:mt-12 pt-4 pb-6 overflow-hidden">
        <div className="relative z-10 marquee-track bg-[#1B1410] text-cream-100 py-3.5 sm:py-4 -rotate-[1.2deg] scale-[1.03] border-y border-brown-400/35 shadow-2xl">
          <div className="animate-marquee font-serif italic text-lg sm:text-2xl tracking-wide">
            <span className="whitespace-nowrap px-4">{marqueeText}</span>
            <span className="whitespace-nowrap px-4" aria-hidden="true">
              {marqueeText}
            </span>
          </div>
        </div>
      </div>

      {/* Profile Image Modal Preview */}
      {showProfileModal && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 cert-modal-overlay"
          onClick={() => setShowProfileModal(false)}
        >
          <div
            className="relative bg-[#16110E] border border-white/15 rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-white/10 bg-[#1B1410]">
              <h3 className="text-cream-50 font-bold font-display text-base">
                Arief Dwi Firmansyah
              </h3>
              <button
                type="button"
                onClick={() => setShowProfileModal(false)}
                className="p-1.5 rounded-lg text-cream-200/75 hover:bg-white/10 hover:text-cream-50 transition-colors cursor-pointer"
                aria-label={t.close}
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-4 flex items-center justify-center bg-[#0E0B09]">
              <img
                src="/profile.jpg"
                alt="Arief Dwi Firmansyah — Informatics Engineering"
                className="w-auto max-w-full max-h-[82vh] object-contain rounded-lg shadow-lg border border-white/10"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
