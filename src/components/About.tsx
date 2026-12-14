import { useState, useRef, type MouseEvent as ReactMouseEvent } from 'react'
import {
  Palette,
  Smartphone,
  Server,
  Database,
  Code2,
  Cpu,
  Mountain,
  Footprints,
  Eye,
  Download,
  ExternalLink,
  ZoomIn,
  X,
  Sparkles,
} from 'lucide-react'
import TechStack from './TechStack'
import FullStackFlow from './FullStackFlow'
import { TechBadgeIcon } from './TechIcons'
import { useLanguage } from '../context/LanguageContext'
import { getTranslations } from '../i18n/translations'

const SKILL_META = [
  {
    icon: Palette,
    techIds: ['react', 'html5', 'css3', 'figma'],
    color: 'primary' as const,
  },
  {
    icon: Smartphone,
    techIds: ['flutter', 'dart', 'firebase'],
    color: 'accent' as const,
  },
  {
    icon: Server,
    techIds: ['php', 'laravel', 'python'],
    color: 'primary' as const,
  },
  {
    icon: Database,
    techIds: ['mysql', 'postgresql', 'firebase'],
    color: 'accent' as const,
  },
  {
    icon: Code2,
    techIds: ['typescript', 'javascript', 'git', 'github'],
    color: 'primary' as const,
  },
  {
    icon: Cpu,
    techIds: ['docker', 'vscode'],
    color: 'accent' as const,
  },
]

const INTEREST_ICONS = [Mountain, Footprints, Code2, Palette]

const colorMap = {
  primary: {
    icon: 'text-sky-300',
    iconBg: 'bg-sky-400/10',
    iconBorder: 'border-sky-300/20',
    glow: 'group-hover:border-sky-300/35 group-hover:bg-white/[0.06]',
  },
  accent: {
    icon: 'text-brown-200',
    iconBg: 'bg-brown-300/10',
    iconBorder: 'border-brown-200/20',
    glow: 'group-hover:border-brown-200/35 group-hover:bg-white/[0.06]',
  },
}

export default function About() {
  const { lang } = useLanguage()
  const t = getTranslations(lang).about
  const heroT = getTranslations(lang).hero

  const [spotlightPos, setSpotlightPos] = useState({ x: 50, y: 45 })
  const [isHoveringPhoto, setIsHoveringPhoto] = useState(false)
  const [isFlipped, setIsFlipped] = useState(false)
  const [showPhotoModal, setShowPhotoModal] = useState(false)
  const photoBoxRef = useRef<HTMLDivElement>(null)

  const handlePhotoMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!photoBoxRef.current) return
    const rect = photoBoxRef.current.getBoundingClientRect()
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100)
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100)
    setSpotlightPos({ x, y })
    setIsHoveringPhoto(true)
  }

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  const maskValue = isFlipped
    ? 'radial-gradient(circle 100% at 50% 50%, black 100%, black 100%)'
    : isHoveringPhoto
      ? `radial-gradient(circle 130px at ${spotlightPos.x}% ${spotlightPos.y}%, black 48%, transparent 100%)`
      : 'radial-gradient(circle 0px at 50% 50%, black 0%, transparent 0%)'

  return (
    <section id="about" className="relative py-24 lg:py-32 bg-[#0E0B09]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0E0B09] via-[#130F0C]/60 to-[#0E0B09] pointer-events-none" />

      <div className="container-max section-padding relative">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="reveal">
            <span className="section-label">
              <span className="font-mono">{t.label}</span>
            </span>
          </div>
          <h2 className="section-title reveal mt-2 mb-5">
            {t.title} <span className="text-gradient-brown">{t.titleHighlight}</span>
          </h2>
          <p className="section-subtitle reveal mx-auto">{t.subtitle}</p>
        </div>

        {/* ── 3-Column Interactive Dual-Photo Spotlight (Inspired by ekawahyu-portofolio) ── */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-20">
          {/* Left Column: Greeting + Name + CV CTAs */}
          <div className="lg:col-span-4 reveal-left text-center lg:text-left">
            <p className="text-sky-300 font-display font-bold text-2xl sm:text-3xl mb-1">
              {t.spotlightGreeting}
            </p>
            <h3 className="text-cream-50 font-display font-black text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] mb-6">
              Arief Dwi <span className="text-gradient-brown block">Firmansyah</span>
            </h3>
            <div className="flex flex-wrap justify-center lg:justify-start gap-3">
              <a
                href="/cv-arief-dwi-firmansyah.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm py-2.5 px-5"
              >
                <Eye size={15} />
                {heroT.ctaViewCv}
              </a>
              <a
                href="/cv-arief-dwi-firmansyah.pdf"
                download="CV_Arief_Dwi_Firmansyah.pdf"
                className="btn-secondary text-sm py-2.5 px-5"
              >
                <Download size={15} />
                {heroT.ctaDownloadCv}
              </a>
            </div>
          </div>

          {/* Center Column: Interactive Dual-Photo Hover Reveal */}
          <div className="lg:col-span-4 reveal flex flex-col items-center">
            <div
              ref={photoBoxRef}
              onMouseMove={handlePhotoMove}
              onMouseEnter={() => setIsHoveringPhoto(true)}
              onMouseLeave={() => setIsHoveringPhoto(false)}
              onClick={() => setIsFlipped((prev) => !prev)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setIsFlipped((prev) => !prev)
                }
              }}
              aria-label={t.spotlightHint}
              className="relative w-full max-w-[300px] sm:max-w-[330px] aspect-[4/5] rounded-2xl overflow-hidden border border-white/15 bg-[#14100D] shadow-[0_28px_70px_-18px_rgba(0,0,0,0.85)] cursor-pointer group select-none"
            >
              {/* Base portrait: newly uploaded monochrome developer photo */}
              <img
                src="/profile-about.jpg"
                alt="Arief Dwi Firmansyah — Formal Developer Portrait"
                className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />

              {/* Revealed alternate portrait through radial spotlight or full flip */}
              <img
                src="/profile.jpg"
                alt="Arief Dwi Firmansyah — Informatics Engineering"
                className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-300 pointer-events-none"
                style={{
                  maskImage: maskValue,
                  WebkitMaskImage: maskValue,
                  opacity: isFlipped || isHoveringPhoto ? 1 : 0,
                }}
              />

              {/* Subtle glowing cursor ring */}
              {isHoveringPhoto && !isFlipped && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute w-[260px] h-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky-300/35 shadow-[0_0_32px_rgba(56,189,248,0.25)] transition-opacity duration-200"
                  style={{ left: `${spotlightPos.x}%`, top: `${spotlightPos.y}%` }}
                />
              )}

              {/* Bottom gradient & interactive hint */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0E0B09]/90 via-[#0E0B09]/35 to-transparent" />
              <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0E0B09]/80 backdrop-blur-md border border-white/15 text-[10px] font-mono text-cream-100/90">
                  <Sparkles size={11} className="text-sky-300 shrink-0" />
                  <span className="truncate max-w-[185px]">{t.spotlightHint}</span>
                </span>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setShowPhotoModal(true)
                  }}
                  title={heroT.viewPhoto}
                  aria-label={heroT.viewPhoto}
                  className="p-1.5 rounded-full bg-[#0E0B09]/80 backdrop-blur-md border border-white/15 text-cream-100 hover:bg-cream-50 hover:text-brown-900 transition-colors cursor-pointer"
                >
                  <ZoomIn size={13} />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Bio Highlight + View Projects */}
          <div className="lg:col-span-4 reveal-right text-center lg:text-left">
            <div className="space-y-4 text-cream-200/75 text-sm sm:text-base leading-relaxed mb-6">
              <p>{t.bio[0]}</p>
              <p>{t.bio[1]}</p>
            </div>
            <button
              type="button"
              onClick={scrollToProjects}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 text-cream-50 text-sm font-semibold hover:bg-sky-500/20 hover:border-sky-300/45 transition-all cursor-pointer"
            >
              <ExternalLink size={15} className="text-sky-300" />
              {t.viewProjects}
            </button>
          </div>
        </div>

        {/* Detailed Bio & Quick Info grid */}
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-start mb-20">
          {/* Remaining Bio paragraphs */}
          <div className="lg:col-span-3 reveal-left">
            <div className="space-y-5 text-cream-200/75 leading-relaxed">
              {t.bio.slice(2).map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Quick info card */}
          <div className="lg:col-span-2 reveal-right">
            <div className="bg-glass border border-white/10 rounded-2xl p-6 shadow-xl shadow-black/25">
              <h3 className="text-cream-50 font-semibold text-sm uppercase tracking-wider mb-5 font-mono">
                {t.quickInfoTitle}
              </h3>
              <dl className="space-y-4">
                {t.quickInfo.map(({ label, value }) => (
                  <div key={label} className="flex gap-3">
                    <dt className="text-brown-200/70 text-sm w-24 flex-shrink-0 font-mono">{label}</dt>
                    <dd className="text-cream-100 text-sm font-medium break-all">{value}</dd>
                  </div>
                ))}
              </dl>

              {/* Interests */}
              <div className="mt-6 pt-5 border-t border-white/10">
                <p className="text-brown-200/70 text-xs font-mono uppercase tracking-wider mb-3">
                  {t.interestsLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  {t.interests.map((label, idx) => {
                    const Icon = INTEREST_ICONS[idx % INTEREST_ICONS.length]
                    return (
                      <span
                        key={label}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg
                                   bg-white/[0.05] border border-white/10 text-xs text-cream-200/85"
                      >
                        <Icon size={12} className="text-sky-300/80" />
                        {label}
                      </span>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full Stack Architecture Flow */}
        <FullStackFlow />

        {/* Skills grid */}
        <div className="mb-20">
          <div className="text-center mb-10 reveal">
            <h3 className="text-2xl font-display font-bold text-cream-50 mb-2">
              {t.skillsTitle}
            </h3>
            <p className="text-cream-200/65 text-sm">{t.skillsSubtitle}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {t.skills.map((skill, i) => {
              const meta = SKILL_META[i]
              const c = colorMap[meta.color]
              const Icon = meta.icon
              return (
                <div
                  key={skill.title}
                  className={`reveal skill-card group ${c.glow}`}
                  style={{ transitionDelay: `${i * 70}ms` }}
                >
                  <div
                    className={`w-10 h-10 rounded-lg ${c.iconBg} border ${c.iconBorder} flex items-center justify-center mb-4`}
                  >
                    <Icon size={18} className={c.icon} />
                  </div>

                  <h4 className="text-cream-50 font-semibold text-base mb-2 font-display">
                    {skill.title}
                  </h4>
                  <p className="text-cream-200/70 text-sm leading-relaxed mb-5">
                    {skill.description}
                  </p>

                  {/* Realistic Tech Icons (Logo-only with tooltips) */}
                  <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/10">
                    {meta.techIds.map((id) => (
                      <TechBadgeIcon key={id} techId={id} size={18} />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Categorized Technology Logos Section */}
        <TechStack />
      </div>

      {/* Full-size Photo Modal for Dual Portraits */}
      {showPhotoModal && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 cert-modal-overlay"
          onClick={() => setShowPhotoModal(false)}
        >
          <div
            className="relative bg-[#16110E] border border-white/15 rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-white/10 bg-[#1B1410]">
              <h3 className="text-cream-50 font-bold font-display text-base">
                Arief Dwi Firmansyah
              </h3>
              <button
                type="button"
                onClick={() => setShowPhotoModal(false)}
                className="p-1.5 rounded-lg text-cream-200/75 hover:bg-white/10 hover:text-cream-50 transition-colors cursor-pointer"
                aria-label={heroT.close}
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-4 grid sm:grid-cols-2 gap-4 bg-[#0E0B09]">
              <img
                src="/profile-about.jpg"
                alt="Arief Dwi Firmansyah — Developer Portrait"
                className="w-full max-h-[68vh] object-contain rounded-lg border border-white/10"
              />
              <img
                src="/profile.jpg"
                alt="Arief Dwi Firmansyah — Informatics Engineering"
                className="w-full max-h-[68vh] object-contain rounded-lg border border-white/10"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
