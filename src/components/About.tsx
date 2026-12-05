import {
  Palette,
  Smartphone,
  Server,
  Database,
  Code2,
  Cpu,
  Mountain,
  Footprints,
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

        {/* Bio grid */}
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16 items-start mb-20">
          {/* Text content */}
          <div className="lg:col-span-3 reveal-left">
            <div className="space-y-5 text-cream-200/75 leading-relaxed">
              {t.bio.map((paragraph, idx) => (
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

              {/* CV buttons */}
              <div className="mt-6 pt-5 border-t border-white/10 flex flex-col gap-2">
                <a
                  href="/cv-arief-dwi-firmansyah.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-sm py-2.5 justify-center"
                >
                  {heroT.ctaViewCv}
                </a>
                <a
                  href="/cv-arief-dwi-firmansyah.pdf"
                  download="CV_Arief_Dwi_Firmansyah.pdf"
                  className="btn-secondary text-sm py-2.5 justify-center"
                >
                  {heroT.ctaDownloadCv}
                </a>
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
    </section>
  )
}
