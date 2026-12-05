import { useState } from 'react'
import { X, ZoomIn, Trophy, Star, Medal, ExternalLink, Calendar, FileText } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { getTranslations, type CertificateData } from '../i18n/translations'

const typeStyle = {
  award: {
    icon: Trophy,
    className: 'text-amber-300 bg-amber-500/15 border-amber-400/30',
    iconColor: 'text-amber-300',
  },
  participation: {
    icon: Medal,
    className: 'text-brown-200 bg-brown-300/15 border-brown-200/30',
    iconColor: 'text-brown-200',
  },
  achievement: {
    icon: Star,
    className: 'text-teal-300 bg-teal-500/15 border-teal-400/30',
    iconColor: 'text-teal-300',
  },
}

const STAT_ICONS = [Trophy, Medal, Star]
const STAT_COLORS = ['text-amber-300', 'text-brown-200', 'text-teal-300']

function CertificateCard({
  cert,
  index,
  onClick,
}: {
  cert: CertificateData
  index: number
  onClick: () => void
}) {
  const { lang } = useLanguage()
  const t = getTranslations(lang).certificates
  const style = typeStyle[cert.type]
  const Icon = style.icon

  return (
    <div
      className="reveal group cursor-pointer bg-[#181310] border border-white/10
                 hover:border-brown-200/35 rounded-2xl overflow-hidden
                 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/40
                 flex flex-col shadow-lg shadow-black/25"
      style={{ transitionDelay: `${index * 80}ms` }}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onClick()
      }}
      aria-label={`${t.viewFull}: ${cert.title}`}
    >
      <div className="relative h-48 sm:h-52 overflow-hidden bg-[#0E0B09] border-b border-white/10">
        <img
          src={cert.imagePath}
          alt={cert.title}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out filter brightness-95 group-hover:brightness-100"
          loading="lazy"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0B09]/70 via-transparent to-transparent opacity-80" />

        <div className="absolute top-3 left-3">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border backdrop-blur-md ${style.className}`}
          >
            <Icon size={12} />
            {t.typeLabels[cert.type]}
          </span>
        </div>

        <div className="absolute top-3 right-3">
          <span className="px-2.5 py-1 rounded-full text-xs font-mono font-semibold bg-[#0E0B09]/80 text-cream-100 border border-white/15 backdrop-blur-md">
            {cert.year}
          </span>
        </div>

        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#0E0B09]/55 backdrop-blur-xs">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cream-50 text-brown-900 text-xs font-medium shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
            <ZoomIn size={14} />
            {t.viewFull}
          </div>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-cream-50 font-display font-bold text-base leading-snug mb-1.5 group-hover:text-brown-200 transition-colors">
            {cert.title}
          </h3>
          <p className="text-cream-200/75 text-xs font-medium mb-1">{cert.event}</p>
          <p className="text-cream-200/50 text-xs font-mono">{cert.issuer}</p>
        </div>

        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-cream-200/55">
          <span className="font-mono">{cert.date || cert.year}</span>
          <span className="text-sky-300 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1 font-medium">
            {t.detail} <ZoomIn size={12} />
          </span>
        </div>
      </div>
    </div>
  )
}

function CertificateModal({
  cert,
  onClose,
}: {
  cert: CertificateData
  onClose: () => void
}) {
  const { lang } = useLanguage()
  const t = getTranslations(lang).certificates
  const style = typeStyle[cert.type]
  const Icon = style.icon

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6 cert-modal-overlay overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative bg-[#16110E] border border-white/15 rounded-2xl max-w-3xl w-full shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-white/10 bg-[#1B1410]">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center">
              <Icon size={18} className={style.iconColor} />
            </div>
            <div>
              <h2 className="text-cream-50 font-display font-bold text-sm sm:text-base leading-tight">
                {cert.title}
              </h2>
              <p className="text-cream-200/60 text-xs font-mono">
                {cert.year} &bull; {cert.issuer}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={cert.imagePath}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-white/[0.06] text-cream-200 hover:text-cream-50 hover:bg-white/15 transition-colors"
              title={t.openOriginal}
            >
              <ExternalLink size={16} />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg bg-white/[0.06] text-cream-200 hover:text-cream-50 hover:bg-white/15 transition-colors cursor-pointer"
              aria-label={t.close}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="relative bg-[#0E0B09] p-2 sm:p-4 flex items-center justify-center max-h-[55vh] overflow-hidden">
          <img
            src={cert.imagePath}
            alt={cert.title}
            className="max-h-[50vh] w-auto object-contain rounded-lg shadow-xl border border-white/10"
          />
        </div>

        <div className="p-5 sm:p-6 space-y-4 bg-[#16110E]">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${style.className}`}
            >
              <Icon size={12} />
              {t.typeLabels[cert.type]}
            </span>
            {cert.certificateNo && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono text-cream-200/80 bg-white/[0.05] border border-white/10">
                <FileText size={12} />
                No: {cert.certificateNo}
              </span>
            )}
            {cert.date && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono text-cream-200/80 bg-white/[0.05] border border-white/10">
                <Calendar size={12} />
                {cert.date}
              </span>
            )}
          </div>

          <p className="text-cream-200/75 text-sm leading-relaxed">{cert.description}</p>

          <div className="pt-3 border-t border-white/10 flex flex-wrap justify-between items-center gap-2">
            <span className="text-xs text-cream-200/50 font-mono">{t.verified}</span>
            <a
              href={cert.imagePath}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-xs py-2 px-3 inline-flex items-center gap-1.5"
            >
              <ExternalLink size={13} />
              {t.openOriginal}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Certificates() {
  const { lang } = useLanguage()
  const t = getTranslations(lang).certificates
  const [selected, setSelected] = useState<CertificateData | null>(null)

  return (
    <section
      id="certificates"
      className="relative py-24 lg:py-32 bg-[#130F0C] border-t border-white/[0.06]"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#0E0B09]/40 to-[#130F0C] pointer-events-none" />

      <div className="container-max section-padding relative">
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

        {/* Summary stats */}
        <div className="grid grid-cols-3 gap-4 max-w-md mb-14 reveal">
          {t.stats.map(({ label, value }, idx) => {
            const Icon = STAT_ICONS[idx]
            const color = STAT_COLORS[idx]
            return (
              <div
                key={label}
                className="bg-glass border border-white/10 rounded-xl p-4 text-center shadow-lg shadow-black/20"
              >
                <Icon size={20} className={`${color} mx-auto mb-2`} />
                <div className="text-cream-50 font-bold text-lg font-mono">{value}</div>
                <div className="text-cream-200/65 text-xs mt-0.5 leading-tight">{label}</div>
              </div>
            )
          })}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.items.map((cert, i) => (
            <CertificateCard
              key={cert.id}
              cert={cert}
              index={i}
              onClick={() => setSelected(cert)}
            />
          ))}
        </div>
      </div>

      {selected && <CertificateModal cert={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
