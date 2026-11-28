import {
  Users,
  BookOpen,
  Wrench,
  GraduationCap,
  CalendarDays,
  Laptop,
  ShieldCheck,
  Award,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { getTranslations } from '../i18n/translations'

const HIGHLIGHT_ICONS = [
  [GraduationCap, Users],
  [Wrench, BookOpen],
  [Laptop, ShieldCheck, Award],
  [ShieldCheck, Award],
]

export default function Experience() {
  const { lang } = useLanguage()
  const t = getTranslations(lang).experience

  return (
    <section id="experience" className="relative py-24 lg:py-32 bg-cream-200/60">
      <div className="absolute inset-0 bg-gradient-to-b from-cream-100 to-cream-200/60 pointer-events-none" />

      <div className="container-max section-padding relative">
        {/* Section header */}
        <div className="mb-16">
          <div className="reveal">
            <span className="section-label">
              <span className="font-mono">{t.label}</span>
            </span>
          </div>
          <h2 className="section-title reveal mt-2 mb-5">
            {t.title} <span className="text-gradient-brown">{t.titleHighlight}</span>
          </h2>
          <p className="section-subtitle reveal">{t.subtitle}</p>
        </div>

        {/* Timeline */}
        <div className="max-w-3xl">
          {t.items.map((exp, i) => {
            const icons = HIGHLIGHT_ICONS[i] || [GraduationCap]
            return (
              <div key={exp.role} className="reveal relative pl-8 pb-10">
                <div className="absolute left-0 top-2 w-3.5 h-3.5 rounded-full bg-brown-400 ring-4 ring-brown-200/60 z-10" />
                {t.items.length > 1 && i < t.items.length - 1 && (
                  <div className="absolute left-[6px] top-5 w-0.5 h-full bg-gradient-to-b from-brown-300/50 to-transparent" />
                )}

                <div
                  className="bg-glass border border-brown-200/60 hover:border-brown-300
                             rounded-2xl p-6 lg:p-8 ml-4 transition-all duration-300
                             hover:shadow-card-hover group shadow-sm"
                >
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <CalendarDays size={13} className="text-brown-400" />
                        <span className="text-brown-500 text-xs font-mono font-medium">
                          {exp.period}
                        </span>
                      </div>
                      <h3 className="text-brown-800 font-display font-bold text-xl leading-snug">
                        {exp.role}
                      </h3>
                      <p className="text-brown-500 text-sm mt-0.5">
                        {exp.org} &mdash; <span className="text-brown-600">{exp.orgFull}</span>
                      </p>
                    </div>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-brown-200/60 text-brown-700 border border-brown-200 flex-shrink-0">
                      {exp.type}
                    </span>
                  </div>

                  <p className="text-brown-500 text-sm leading-relaxed mb-5">
                    {exp.description}
                  </p>

                  <div className="space-y-2.5 mb-5">
                    {exp.highlights.map((text, hIdx) => {
                      const Icon = icons[hIdx % icons.length]
                      return (
                        <div key={text} className="flex items-start gap-3">
                          <div className="w-7 h-7 rounded-lg bg-brown-200/60 border border-brown-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Icon size={12} className="text-brown-500" />
                          </div>
                          <span className="text-brown-600 text-sm leading-relaxed">{text}</span>
                        </div>
                      )
                    })}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-brown-200/60">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md text-xs font-medium bg-brown-100/80 border border-brown-200/60 text-brown-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}

          <div className="reveal pl-12 text-brown-400 text-sm font-mono flex items-center gap-2">
            <span className="w-6 h-px bg-brown-300" />
            {t.moreComing}
          </div>
        </div>
      </div>
    </section>
  )
}
