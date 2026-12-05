import { TECH_REGISTRY } from './TechIcons'
import { useLanguage } from '../context/LanguageContext'
import { getTranslations } from '../i18n/translations'

const CATEGORIES: Array<{
  key: 'frontend' | 'backend' | 'database' | 'tools'
  ids: string[]
}> = [
  {
    key: 'frontend',
    ids: ['html5', 'css3', 'javascript', 'typescript', 'react', 'tailwindcss', 'flutter', 'dart'],
  },
  {
    key: 'backend',
    ids: ['php', 'laravel', 'python'],
  },
  {
    key: 'database',
    ids: ['mysql', 'postgresql', 'firebase'],
  },
  {
    key: 'tools',
    ids: ['git', 'github', 'figma', 'vscode', 'docker'],
  },
]

export default function TechStack() {
  const { lang } = useLanguage()
  const t = getTranslations(lang).about

  return (
    <div id="tech-stack">
      <div className="text-center mb-10 reveal">
        <h3 className="text-2xl font-display font-bold text-cream-50 mb-2">
          {t.techTitle}
        </h3>
        <p className="text-cream-200/70 text-sm max-w-xl mx-auto">
          {t.techSubtitle}
        </p>
      </div>

      <div className="space-y-8 reveal">
        {CATEGORIES.map(({ key, ids }) => (
          <div
            key={key}
            className="bg-white/[0.03] border border-white/10 rounded-2xl p-5 sm:p-6 shadow-lg shadow-black/20"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-sky-300/80" />
              <h4 className="text-xs font-mono uppercase tracking-wider font-semibold text-brown-200">
                {t.techCategories[key]}
              </h4>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
              {ids.map((id) => {
                const tech = TECH_REGISTRY[id]
                if (!tech) return null
                const { Icon, name, color } = tech
                return (
                  <div key={id} className="tech-card group" title={name}>
                    <div className="flex items-center justify-center w-10 h-10">
                      <Icon
                        size={28}
                        style={{ color }}
                        className="tech-logo transition-transform duration-200 group-hover:scale-110"
                        aria-hidden="true"
                      />
                    </div>
                    <span className="text-xs font-medium text-cream-100/90 text-center leading-tight">
                      {name}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
