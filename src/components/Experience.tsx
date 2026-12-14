import { useState } from 'react'
import {
  Users,
  Wrench,
  GraduationCap,
  CalendarDays,
  Laptop,
  ShieldCheck,
  Award,
  BookOpen,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { getTranslations, type ExperienceData } from '../i18n/translations'

const HIGHLIGHT_ICONS = [GraduationCap, Users, Wrench, BookOpen, Laptop, ShieldCheck, Award]

function TimelineColumn({
  title,
  items,
  columnOffset,
  hoveredKey,
  onHover,
}: {
  title: string
  items: ExperienceData[]
  columnOffset: number
  hoveredKey: string | null
  onHover: (key: string | null) => void
}) {
  return (
    <div>
      <div className="reveal flex items-center gap-3 mb-8">
        <h3 className="text-2xl sm:text-3xl font-display font-bold text-cream-50">{title}</h3>
        <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
      </div>

      <div className="relative">
        {items.map((item, idx) => {
          const itemKey = `${columnOffset}-${item.org}-${item.role}`
          const isHovered = hoveredKey === itemKey
          const isDimmed = hoveredKey !== null && !isHovered

          return (
            <div
              key={itemKey}
              className="reveal relative pl-10 pb-9 last:pb-0"
              style={{ transitionDelay: `${idx * 80}ms` }}
              onMouseEnter={() => onHover(itemKey)}
              onMouseLeave={() => onHover(null)}
            >
              {/* Numbered step node */}
              <div
                className={`absolute left-0 top-1.5 w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono font-bold z-10 transition-all duration-300 ${
                  isHovered
                    ? 'bg-sky-400 text-[#0B0908] ring-4 ring-sky-400/25 scale-110'
                    : 'bg-[#1B1612] text-cream-100 border border-white/20 ring-4 ring-[#130F0C]'
                }`}
              >
                {idx + 1}
              </div>

              {/* Vertical connector line */}
              {idx < items.length - 1 && (
                <div className="absolute left-[13px] top-9 bottom-0 w-px bg-gradient-to-b from-white/20 via-brown-200/20 to-transparent" />
              )}

              <div
                className={`bg-glass rounded-2xl p-5 sm:p-6 border transition-all duration-300 shadow-lg shadow-black/25 ${
                  isHovered
                    ? 'border-sky-300/50 bg-white/[0.06] -translate-y-0.5 shadow-2xl shadow-black/40'
                    : isDimmed
                      ? 'border-white/[0.06] opacity-65'
                      : 'border-white/10'
                }`}
              >
                {/* Header with Institution Logo or Icon */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-start gap-3.5 min-w-0">
                    {item.logo ? (
                      <div className="w-12 h-12 rounded-xl bg-white p-1.5 shadow-md ring-1 ring-white/20 flex items-center justify-center shrink-0 overflow-hidden">
                        <img
                          src={item.logo}
                          alt={item.org}
                          className="w-full h-full object-contain"
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-white/[0.06] border border-white/15 flex items-center justify-center shrink-0">
                        {item.org.toLowerCase().includes('community') ? (
                          <Users size={20} className="text-sky-300" />
                        ) : (
                          <Wrench size={20} className="text-brown-200" />
                        )}
                      </div>
                    )}

                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 mb-1">
                        <CalendarDays size={12} className="text-brown-200/80 shrink-0" />
                        <span className="text-brown-200/85 text-xs font-mono font-medium">
                          {item.period}
                        </span>
                      </div>
                      <h4 className="text-cream-50 font-display font-bold text-lg leading-snug">
                        {item.org}
                      </h4>
                      <p className="text-sky-300/90 text-sm font-medium mt-0.5">{item.role}</p>
                      <p className="text-cream-200/55 text-xs mt-0.5">{item.orgFull}</p>
                    </div>
                  </div>

                  <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/[0.07] text-cream-100 border border-white/15 shrink-0">
                    {item.type}
                  </span>
                </div>

                <p className="text-cream-200/70 text-sm leading-relaxed mb-4">
                  {item.description}
                </p>

                <div className="space-y-2 mb-4">
                  {item.highlights.map((text, hIdx) => {
                    const Icon = HIGHLIGHT_ICONS[(columnOffset + hIdx) % HIGHLIGHT_ICONS.length]
                    return (
                      <div key={text} className="flex items-start gap-2.5">
                        <div className="w-6 h-6 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                          <Icon size={11} className="text-sky-300" />
                        </div>
                        <span className="text-cream-200/80 text-xs sm:text-sm leading-relaxed">
                          {text}
                        </span>
                      </div>
                    )
                  })}
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3.5 border-t border-white/10">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-white/[0.05] border border-white/10 text-cream-200/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function Experience() {
  const { lang } = useLanguage()
  const t = getTranslations(lang).experience
  const [hoveredKey, setHoveredKey] = useState<string | null>(null)

  const educationItems = t.items.filter((item) => item.category === 'education')
  const experienceItems = t.items.filter((item) => item.category === 'experience')

  return (
    <section
      id="experience"
      className="relative py-24 lg:py-32 bg-[#130F0C] border-t border-white/[0.06]"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#0E0B09]/40 to-[#130F0C] pointer-events-none" />

      <div className="container-max section-padding relative">
        {/* Section header */}
        <div className="mb-14">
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

        {/* Side-by-side 2-column Education & Experience timelines */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12">
          <TimelineColumn
            title={t.educationTitle}
            items={educationItems}
            columnOffset={0}
            hoveredKey={hoveredKey}
            onHover={setHoveredKey}
          />
          <TimelineColumn
            title={t.experienceTitle}
            items={experienceItems}
            columnOffset={2}
            hoveredKey={hoveredKey}
            onHover={setHoveredKey}
          />
        </div>

        <div className="reveal mt-12 text-cream-200/55 text-sm font-mono flex items-center gap-2">
          <span className="w-6 h-px bg-white/15" />
          {t.moreComing}
        </div>
      </div>
    </section>
  )
}
