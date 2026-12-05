import { Monitor, ArrowRightLeft, Server, Database, Rocket, ChevronRight } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { getTranslations } from '../i18n/translations'

const LAYER_ICONS = [Monitor, ArrowRightLeft, Server, Database, Rocket]

export default function FullStackFlow() {
  const { lang } = useLanguage()
  const t = getTranslations(lang).stackFlow

  return (
    <div id="fullstack-flow" className="mb-20 reveal">
      <div className="bg-glass border border-white/10 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl shadow-black/25 relative overflow-hidden">
        {/* Subtle dark cinematic top accent line */}
        <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-brown-300/70 via-sky-300/70 to-brown-300/70" />

        <div className="text-center mb-8">
          <span className="section-label">
            <span className="font-mono">FULL STACK</span> {t.badge}
          </span>
          <h3 className="text-2xl sm:text-3xl font-display font-bold text-cream-50 mb-2">
            {t.title} <span className="text-gradient-brown">{t.titleHighlight}</span>
          </h3>
          <p className="text-cream-200/70 text-sm max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Flow Pipeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 lg:gap-2 items-stretch">
          {t.layers.map((layer, idx) => {
            const Icon = LAYER_ICONS[idx]
            return (
              <div key={layer.step} className="relative flex items-center">
                <div className="w-full h-full p-4 rounded-2xl bg-[#15110E]/90 border border-white/10 hover:border-sky-300/35 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/30 transition-all duration-300 group">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center group-hover:bg-cream-50 group-hover:border-cream-50 transition-colors duration-300">
                      <Icon
                        size={17}
                        className="text-sky-300 group-hover:text-brown-900 transition-colors duration-300"
                      />
                    </div>
                    <span className="text-[11px] font-mono font-semibold text-brown-200/70">
                      {layer.step}
                    </span>
                  </div>
                  <h4 className="font-display font-bold text-cream-50 text-base mb-1">
                    {layer.name}
                  </h4>
                  <p className="text-cream-200/70 text-xs mb-2 leading-relaxed">
                    {layer.desc}
                  </p>
                  <p className="text-[11px] font-mono text-cream-200/55 border-t border-white/10 pt-2">
                    {layer.techs}
                  </p>
                </div>

                {/* Subtle animated connector arrow on desktop */}
                {idx < t.layers.length - 1 && (
                  <div className="hidden lg:flex items-center justify-center px-0.5 text-brown-200/60 shrink-0">
                    <ChevronRight size={16} className="animate-pulse" />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
