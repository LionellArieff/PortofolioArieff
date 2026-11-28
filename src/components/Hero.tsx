import { useEffect, useRef, useState } from 'react'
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
  Layers,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { getTranslations } from '../i18n/translations'
import { TECH_REGISTRY } from './TechIcons'

const HERO_TECH_ORBIT = ['react', 'flutter', 'laravel', 'mysql']

export default function Hero() {
  const { lang } = useLanguage()
  const t = getTranslations(lang).hero

  const [roleIndex, setRoleIndex] = useState(0)
  const [displayedRole, setDisplayedRole] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [charIndex, setCharIndex] = useState(0)
  const [showProfileModal, setShowProfileModal] = useState(false)
  const visualRef = useRef<HTMLDivElement>(null)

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
      }, 80)
    } else if (!isDeleting && charIndex === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setDisplayedRole(currentRole.slice(0, charIndex - 1))
        setCharIndex(charIndex - 1)
      }, 40)
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false)
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }

    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, roleIndex, t.roles])

  // Subtle parallax on mouse move (disabled on touch/reduced motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    if (prefersReduced || isTouch) return

    const handleMouseMove = (e: MouseEvent) => {
      if (!visualRef.current) return
      const { innerWidth, innerHeight } = window
      const x = (e.clientX / innerWidth - 0.5) * 12
      const y = (e.clientY / innerHeight - 0.5) * 12
      visualRef.current.style.transform = `translate3d(${x * 0.5}px, ${y * 0.5}px, 0)`
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-cream-100"
    >
      {/* Warm grid background */}
      <div className="absolute inset-0 grid-bg opacity-100 pointer-events-none" />

      {/* Soft ambient blobs */}
      <div
        className="absolute top-1/4 left-1/4 w-[480px] h-[480px] rounded-full blur-[110px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(201,169,138,0.22) 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-[380px] h-[380px] rounded-full blur-[90px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(155,118,83,0.14) 0%, transparent 70%)' }}
      />

      {/* Top/bottom vignette */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-cream-100 to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-cream-100 to-transparent pointer-events-none" />

      <div className="container-max section-padding w-full pt-24 pb-16 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* ── LEFT: Content (7 cols) ── */}
          <div className="order-2 lg:order-1 lg:col-span-7 relative z-20">
            {/* Status badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium mb-6
                         bg-green-50 text-green-700 border border-green-200/80"
              style={{ animation: 'fadeIn 0.5s ease-out 0.15s both' }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              {t.status}
            </div>

            {/* Greeting */}
            <p
              className="text-brown-500 text-base sm:text-lg font-medium mb-1.5"
              style={{ animation: 'fadeUp 0.5s ease-out 0.2s both' }}
            >
              {t.greeting}
            </p>

            {/* Name */}
            <h1
              className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-brown-800 leading-[1.08] mb-3"
              style={{ animation: 'fadeUp 0.5s ease-out 0.3s both' }}
            >
              Arief Dwi <span className="text-gradient-brown">Firmansyah</span>
            </h1>

            {/* Prominent Full Stack Developer Identity */}
            <div
              className="mb-4"
              style={{ animation: 'fadeUp 0.5s ease-out 0.38s both' }}
            >
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-brown-700 tracking-tight flex flex-wrap items-center gap-2.5">
                <span>{t.roleHeadline}</span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-brown-200/60 border border-brown-300/60 text-xs font-mono font-semibold text-brown-700">
                  <Layers size={13} />
                  Frontend &rarr; Backend
                </span>
              </h2>
            </div>

            {/* Subtle typewriter specialty */}
            <div
              className="flex items-center gap-2 text-base sm:text-lg text-brown-500 font-medium mb-5"
              style={{ animation: 'fadeUp 0.5s ease-out 0.45s both' }}
            >
              <span className="text-brown-400 font-mono">&gt;</span>
              <span className="font-mono">
                {displayedRole}
                <span className="cursor-blink text-brown-500">|</span>
              </span>
            </div>

            {/* Positioning description */}
            <p
              className="text-brown-600 text-base sm:text-lg leading-relaxed mb-8 max-w-xl"
              style={{ animation: 'fadeUp 0.5s ease-out 0.52s both' }}
            >
              {t.description}
            </p>

            {/* CTA Buttons — all explicitly clickable */}
            <div
              className="flex flex-wrap gap-3 sm:gap-4 mb-9 relative z-20"
              style={{ animation: 'fadeUp 0.5s ease-out 0.6s both' }}
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo('projects')
                }}
                className="btn-primary group cursor-pointer"
              >
                <ExternalLink size={16} className="group-hover:rotate-12 transition-transform" />
                {t.ctaProjects}
              </a>

              <a
                href="/cv-arief-dwi-firmansyah.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary group cursor-pointer"
              >
                <Eye size={16} className="group-hover:scale-110 transition-transform" />
                {t.ctaViewCv}
              </a>

              <a
                href="/cv-arief-dwi-firmansyah.pdf"
                download="CV_Arief_Dwi_Firmansyah.pdf"
                className="btn-secondary group cursor-pointer"
              >
                <Download size={16} className="group-hover:translate-y-0.5 transition-transform" />
                {t.ctaDownloadCv}
              </a>
            </div>

            {/* Social links */}
            <div
              className="flex items-center gap-4 relative z-20"
              style={{ animation: 'fadeUp 0.5s ease-out 0.68s both' }}
            >
              <span className="text-xs text-brown-400 font-mono uppercase tracking-wider">
                {t.followMe}
              </span>
              <div className="flex gap-3">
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
                    className="p-2.5 rounded-xl border border-brown-200/80 bg-cream-50/70 text-brown-500
                               hover:text-brown-800 hover:border-brown-400 hover:bg-cream-50 hover:-translate-y-0.5
                               transition-all duration-200 cursor-pointer"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ── RIGHT: Interactive Developer Workspace + Profile (5 cols) ── */}
          <div
            className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end relative z-20"
            style={{ animation: 'fadeIn 0.8s ease-out 0.4s both' }}
          >
            <div
              ref={visualRef}
              className="relative flex flex-col items-center"
              style={{ transition: 'transform 0.15s ease-out' }}
            >
              {/* Subtle connecting SVG network lines behind profile */}
              <svg
                className="absolute -inset-8 w-[calc(100%+4rem)] h-[calc(100%+4rem)] pointer-events-none opacity-35 hidden sm:block"
                viewBox="0 0 400 400"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="165"
                  stroke="#9B7653"
                  strokeWidth="1"
                  strokeDasharray="6 8"
                  className="origin-center animate-spin-slower"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="138"
                  stroke="#C9A98A"
                  strokeWidth="1"
                  strokeDasharray="3 6"
                />
              </svg>

              {/* Soft warm glow */}
              <div
                className="absolute inset-0 rounded-full blur-3xl scale-110 pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(201,169,138,0.35) 0%, transparent 70%)' }}
              />

              {/* Profile image container — clickable */}
              <button
                type="button"
                onClick={() => setShowProfileModal(true)}
                title={t.clickPhotoTitle}
                aria-label={t.clickPhotoTitle}
                className="relative w-52 h-52 sm:w-68 sm:h-68 lg:w-72 lg:h-72 xl:w-80 xl:h-80
                           rounded-full overflow-hidden
                           border-2 border-brown-300/70
                           shadow-glow-brown bg-cream-200
                           animate-border-glow transition-all duration-300
                           hover:border-brown-500 cursor-pointer group/profile focus-visible:ring-2 focus-visible:ring-brown-500"
              >
                <img
                  src="/profile.jpg"
                  alt="Arief Dwi Firmansyah"
                  className="w-full h-full object-cover object-top group-hover/profile:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Hover zoom overlay */}
                <div className="absolute inset-0 bg-brown-900/30 opacity-0 group-hover/profile:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cream-50/95 text-brown-800 text-xs font-semibold shadow-md">
                    <ZoomIn size={14} /> {t.viewPhoto}
                  </span>
                </div>

                {/* Warm gradient overlay */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(74,52,38,0.3) 0%, rgba(74,52,38,0.06) 40%, transparent 70%)',
                  }}
                />
              </button>

              {/* Floating clickable card — left (Focus Area -> scrolls to Full Stack Flow) */}
              <button
                type="button"
                onClick={() => scrollTo('fullstack-flow')}
                className="hidden sm:block text-left absolute -left-8 lg:-left-10 top-6 bg-glass border border-brown-200/80
                           rounded-xl px-3.5 py-2.5 shadow-card float-card-left text-xs backdrop-blur-sm
                           hover:border-brown-400 hover:bg-cream-50 transition-all cursor-pointer z-30"
              >
                <div className="text-brown-400 font-semibold text-[10px] font-mono mb-0.5">
                  {t.cardFocusLabel}
                </div>
                <div className="text-brown-800 text-xs font-semibold">{t.cardFocusValue}</div>
              </button>

              {/* Floating clickable card — right (University -> scrolls to Experience) */}
              <button
                type="button"
                onClick={() => scrollTo('experience')}
                className="hidden sm:block text-left absolute -right-4 lg:-right-8 top-1/3 bg-glass border border-brown-200/80
                           rounded-xl px-3.5 py-2.5 shadow-card float-card-right text-xs backdrop-blur-sm
                           hover:border-brown-400 hover:bg-cream-50 transition-all cursor-pointer z-30"
              >
                <div className="text-brown-400 font-semibold text-[10px] font-mono mb-0.5">
                  {t.cardStudyLabel}
                </div>
                <div className="text-brown-800 text-xs font-semibold">{t.cardStudyValue}</div>
              </button>

              {/* Floating realistic tech icons pill bar + Mini Code Snippet Card */}
              <div className="mt-5 w-full max-w-[320px] bg-brown-800 text-cream-100 rounded-2xl border border-brown-700 shadow-card p-3.5 relative z-30">
                <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-brown-700/80">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-brown-200">
                    <Terminal size={11} />
                    {t.terminalTitle}
                  </span>
                </div>

                <div className="font-mono text-[11px] leading-relaxed space-y-1 text-cream-200">
                  <div>
                    <span className="text-brown-300">const</span>{' '}
                    <span className="text-amber-200">developer</span> = &#123;
                  </div>
                  <div className="pl-3">
                    <span className="text-brown-300">role:</span>{' '}
                    <span className="text-emerald-300">&quot;{t.terminalLines.role}&quot;</span>,
                  </div>
                  <div className="pl-3">
                    <span className="text-brown-300">stack:</span>{' '}
                    <span className="text-amber-200">
                      [{t.terminalLines.focus.map((f) => `"${f}"`).join(', ')}]
                    </span>
                  </div>
                  <div>&#125;</div>
                </div>

                {/* Clickable realistic tech icons row inside workspace */}
                <div className="mt-3 pt-2.5 border-t border-brown-700/80 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {HERO_TECH_ORBIT.map((id) => {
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
                          className="p-1.5 rounded-lg bg-brown-700/70 hover:bg-brown-600 transition-transform hover:-translate-y-0.5 cursor-pointer"
                        >
                          <Icon size={15} style={{ color }} aria-hidden="true" />
                        </button>
                      )
                    })}
                  </div>
                  <button
                    type="button"
                    onClick={() => scrollTo('tech-stack')}
                    className="text-[10px] font-mono text-brown-200 hover:text-cream-50 underline underline-offset-2 cursor-pointer"
                  >
                    +15 stack
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-12 lg:mt-16">
          <button
            type="button"
            onClick={() => scrollTo('about')}
            className="flex flex-col items-center gap-2 text-brown-400 hover:text-brown-600 transition-colors group cursor-pointer"
            aria-label={t.scroll}
            style={{ animation: 'fadeIn 1s ease-out 1s both' }}
          >
            <span className="text-xs font-mono uppercase tracking-widest">{t.scroll}</span>
            <ArrowDown size={16} className="animate-bounce" />
          </button>
        </div>
      </div>

      {/* Profile Image Modal Preview */}
      {showProfileModal && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 cert-modal-overlay"
          onClick={() => setShowProfileModal(false)}
        >
          <div
            className="relative bg-cream-50 border border-brown-200 rounded-2xl max-w-md w-full shadow-2xl overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-brown-100 bg-cream-100">
              <h3 className="text-brown-800 font-bold font-display text-base">
                Arief Dwi Firmansyah
              </h3>
              <button
                type="button"
                onClick={() => setShowProfileModal(false)}
                className="p-1.5 rounded-lg text-brown-500 hover:bg-brown-200 transition-colors"
                aria-label={t.close}
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-4 flex items-center justify-center bg-cream-200">
              <img
                src="/profile.jpg"
                alt="Arief Dwi Firmansyah"
                className="w-full max-h-[70vh] object-cover rounded-xl shadow-lg border border-brown-300"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
