import { useState } from 'react'
import { Github, ExternalLink, Tag, Clock, Eye, X, Briefcase, Target } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { getTranslations, type ProjectData } from '../i18n/translations'
import { TechBadgeIcon } from './TechIcons'

function ProjectCard({
  project,
  index,
  isFeatured = false,
  onImageClick,
}: {
  project: ProjectData
  index: number
  isFeatured?: boolean
  onImageClick: (project: ProjectData) => void
}) {
  const { lang } = useLanguage()
  const t = getTranslations(lang).projects
  const [expanded, setExpanded] = useState(false)

  const statusLabel =
    project.status === 'completed' ? t.statusCompleted : t.statusInDev
  const statusClass =
    project.status === 'completed'
      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
      : 'bg-amber-500/15 text-amber-300 border-amber-400/30'

  const cardBody = (
    <div className="p-6">
        <div className="mb-3">
          <h3 className="text-cream-50 font-display font-bold text-xl leading-tight">
            {project.title}
          </h3>
          <p className="text-sm font-medium mt-1 text-brown-200/80">{project.subtitle}</p>
        </div>

        <p className="text-cream-200/70 text-sm leading-relaxed mb-3">{project.description}</p>

        {/* Expandable Problem/Purpose & Role */}
        {expanded && (
          <div className="space-y-2.5 mb-4 p-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs leading-relaxed">
            <div className="flex items-start gap-2">
              <Target size={14} className="text-sky-300 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-cream-50">{t.problemLabel} </span>
                <span className="text-cream-200/75">{project.problemPurpose}</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Briefcase size={14} className="text-sky-300 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-cream-50">{t.roleLabel} </span>
                <span className="text-cream-200/75">{project.role}</span>
              </div>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="text-xs text-sky-300 hover:text-cream-50 transition-colors mb-4 font-mono cursor-pointer"
        >
          {expanded ? `↑ ${t.showLess}` : `↓ ${t.readMore}`}
        </button>

        {/* Tech stack: Realistic Official Logos */}
        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/10">
          {project.techIds.map((techId) => (
            <TechBadgeIcon key={techId} techId={techId} size={17} />
          ))}
        </div>
    </div>
  )

  const cardActions = (
      <div className="p-6 pt-0">
        <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost text-xs flex-1 justify-center"
            >
              <Github size={14} />
              {t.github}
            </a>
          ) : (
            <span className="text-xs text-cream-200/50 flex items-center gap-1.5 flex-1 justify-center px-4 py-2 font-mono">
              <Github size={14} />
              {t.privateRepo}
            </span>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold flex-1 bg-cream-50 text-brown-900 hover:bg-brown-200 transition-all shadow-sm"
            >
              <ExternalLink size={14} />
              {t.liveDemo}
            </a>
          )}
        </div>
      </div>
  )

  const previewHeader = (
    <button
      type="button"
      onClick={() => onImageClick(project)}
      className={`relative w-full overflow-hidden group/img cursor-pointer block text-left ${
        isFeatured
          ? 'h-56 sm:h-72 lg:col-span-6 lg:h-full lg:min-h-[300px] border-b lg:border-b-0 lg:border-r border-white/10'
          : 'h-56 sm:h-60 border-b border-white/10'
      } ${project.isMobileApp ? `bg-gradient-to-br ${project.accentBg}` : 'bg-[#1A1512]'}`}
      title={t.viewFullPhoto}
      aria-label={`${t.viewFullPhoto}: ${project.title}`}
    >
      {project.isMobileApp ? (
        /* Landscape showcase framing for mobile screenshots so full UI is visible */
        <div className="w-full h-full flex items-center justify-center p-4 relative">
          <div
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(circle, rgba(255,253,252,0.5) 1px, transparent 1px)',
              backgroundSize: '16px 16px',
            }}
          />
          <div className="relative h-full aspect-[16/10] rounded-xl overflow-hidden shadow-xl border border-white/25 bg-black/15 flex items-center justify-center">
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-auto object-contain transition-transform duration-700 ease-out group-hover/img:scale-105"
              loading="lazy"
            />
          </div>
        </div>
      ) : (
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover/img:scale-105"
          loading="lazy"
        />
      )}

      {/* Hover zoom pill overlay */}
      <div className="absolute inset-0 bg-[#0E0B09]/55 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cream-50 text-brown-900 text-xs font-medium shadow-md">
          <Eye size={14} /> {t.viewFullPhoto}
        </span>
      </div>

      {/* Category badge */}
      <div className="absolute top-3 left-3">
        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-[#0E0B09]/80 text-cream-100 border border-white/15 backdrop-blur-sm shadow-xs">
          <Tag size={10} />
          {project.category}
        </span>
      </div>

      {/* Status badge */}
      <div className="absolute top-3 right-3">
        <span
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border backdrop-blur-sm shadow-xs ${statusClass}`}
        >
          {project.status === 'in-development' && <Clock size={10} />}
          {statusLabel}
        </span>
      </div>
    </button>
  )

  return (
    <div
      className={`reveal project-card hover:border-brown-200/35 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/40 ${
        isFeatured ? 'sm:col-span-2 lg:grid lg:grid-cols-12' : 'flex flex-col justify-between'
      }`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      {isFeatured ? (
        <>
          {previewHeader}
          <div className="lg:col-span-6 flex flex-col justify-between">
            {cardBody}
            {cardActions}
          </div>
        </>
      ) : (
        <>
          <div>
            {previewHeader}
            {cardBody}
          </div>
          {cardActions}
        </>
      )}
    </div>
  )
}

export default function Projects() {
  const { lang } = useLanguage()
  const t = getTranslations(lang).projects
  const [modalProject, setModalProject] = useState<ProjectData | null>(null)

  return (
    <section
      id="projects"
      className="relative py-24 lg:py-32 bg-[#0E0B09] border-t border-white/[0.06]"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#130F0C]/40 via-[#0E0B09] to-[#130F0C]/40 pointer-events-none" />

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

        {/* Projects grid (1 featured full-width card + 2x2 grid) */}
        <div className="grid sm:grid-cols-2 gap-7">
          {t.items.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              isFeatured={t.items.length % 2 === 1 && i === 0}
              onImageClick={(proj) => setModalProject(proj)}
            />
          ))}
        </div>

        {/* Footer note */}
        <div className="reveal text-center mt-12">
          <p className="text-cream-200/60 text-sm">
            {t.moreOnGithub}{' '}
            <a
              href="https://github.com/LionellArieff"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream-50 hover:text-sky-300 transition-colors inline-flex items-center gap-1 font-medium link-underline"
            >
              <Github size={14} />
              GitHub @LionellArieff
            </a>
          </p>
        </div>
      </div>

      {/* Screenshot Preview Modal */}
      {modalProject && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 cert-modal-overlay"
          onClick={() => setModalProject(null)}
        >
          <div
            className="relative bg-[#16110E] border border-white/15 rounded-2xl max-w-4xl w-full shadow-2xl overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-white/10 bg-[#1B1410]">
              <div>
                <h3 className="text-cream-50 font-bold font-display text-base">
                  {modalProject.title}
                </h3>
                <p className="text-cream-200/65 text-xs">{modalProject.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setModalProject(null)}
                className="p-1.5 rounded-lg text-cream-200/75 hover:bg-white/10 hover:text-cream-50 transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-4 sm:p-6 flex items-center justify-center max-h-[65vh] overflow-auto bg-[#0E0B09]">
              <img
                src={modalProject.image}
                alt={modalProject.title}
                className="max-h-[60vh] w-auto object-contain rounded-lg shadow-xl border border-white/10"
              />
            </div>
            <div className="p-4 sm:p-5 bg-[#16110E] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
              <div className="space-y-1.5">
                <p className="text-cream-100">
                  <span className="font-semibold">{t.problemLabel}</span> {modalProject.problemPurpose}
                </p>
                <p className="text-cream-200/75 text-xs">
                  <span className="font-semibold text-cream-100">{t.roleLabel}</span> {modalProject.role}
                </p>
              </div>

              {modalProject.demo && (
                <a
                  href={modalProject.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold shrink-0 bg-cream-50 text-brown-900 hover:bg-brown-200 transition-all shadow-sm"
                >
                  <ExternalLink size={14} />
                  {t.liveDemo}
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
