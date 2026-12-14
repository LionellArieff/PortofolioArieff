import { ArrowUpRight, Layers, Server, Database } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { getTranslations } from '../i18n/translations'

export default function GlassFolders() {
  const { lang } = useLanguage()
  const t = getTranslations(lang)

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      aria-label="Quick Showcase Folders"
      className="relative py-16 sm:py-24 bg-[#0E0B09] border-t border-white/[0.06]"
    >
      <div className="container-max section-padding">
        <div className="grid sm:grid-cols-3 gap-10 sm:gap-7 max-w-5xl mx-auto">
          {/* 1. Projects Folder */}
          <button
            type="button"
            onClick={() => scrollTo('projects')}
            className="reveal gf-folder group relative text-left pt-10 cursor-pointer focus:outline-none"
            aria-label={`${t.projects.items.length} ${t.folders.projectsLabel}`}
          >
            {/* Folder Back Plate & Top Tab */}
            <div className="relative h-48 rounded-2xl bg-[#181310] border border-white/15 shadow-2xl shadow-black/50">
              <div className="absolute -top-4 left-0 w-24 h-5 rounded-t-xl bg-[#181310] border-t border-l border-r border-white/15" />

              {/* Fanning Paper Previews */}
              <div className="absolute inset-x-4 top-2 h-24 pointer-events-none">
                <div className="gf-paper-1 absolute left-2 top-2 w-24 h-20 rounded-xl overflow-hidden border border-white/25 shadow-lg bg-[#0E0B09]">
                  <img
                    src="/project-tifhub.jpg"
                    alt="TIF Hub"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="gf-paper-2 absolute left-1/2 -translate-x-1/2 top-0 w-28 h-22 rounded-xl overflow-hidden border border-white/30 shadow-xl bg-[#122E2B]">
                  <img
                    src="/project-sentra.png"
                    alt="SENTRA"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="gf-paper-3 absolute right-2 top-2 w-24 h-20 rounded-xl overflow-hidden border border-white/25 shadow-lg bg-[#0B2239]">
                  <img
                    src="/project-scamguard.jpg"
                    alt="SCAMGUARD"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Front Frosted Glass Flap */}
              <div className="gf-flap absolute inset-x-0 bottom-0 h-32 rounded-2xl bg-gradient-to-b from-white/[0.11] to-white/[0.04] backdrop-blur-md border-t border-white/30 group-hover:border-sky-300/60 p-5 flex items-end justify-between shadow-[0_-10px_28px_rgba(0,0,0,0.45)]">
                <div>
                  <div className="font-display font-black text-3xl text-cream-50 leading-none mb-1">
                    {t.projects.items.length}
                  </div>
                  <div className="font-display font-semibold text-sm text-cream-100">
                    {t.folders.projectsLabel}
                  </div>
                  <div className="font-mono text-[11px] text-cream-200/60 mt-0.5">
                    {t.folders.projectsSub}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-mono text-cream-100 group-hover:bg-sky-400 group-hover:text-[#0B0908] group-hover:border-sky-400 transition-colors">
                  ••• <ArrowUpRight size={12} />
                </span>
              </div>
            </div>
          </button>

          {/* 2. Certificates Folder */}
          <button
            type="button"
            onClick={() => scrollTo('certificates')}
            className="reveal gf-folder group relative text-left pt-10 cursor-pointer focus:outline-none"
            style={{ transitionDelay: '80ms' }}
            aria-label={`${t.certificates.items.length} ${t.folders.certificatesLabel}`}
          >
            <div className="relative h-48 rounded-2xl bg-[#181310] border border-white/15 shadow-2xl shadow-black/50">
              <div className="absolute -top-4 left-0 w-24 h-5 rounded-t-xl bg-[#181310] border-t border-l border-r border-white/15" />

              {/* Fanning Paper Previews */}
              <div className="absolute inset-x-4 top-2 h-24 pointer-events-none">
                <div className="gf-paper-1 absolute left-2 top-2 w-24 h-20 rounded-xl overflow-hidden border border-white/25 shadow-lg bg-[#0E0B09]">
                  <img
                    src="/cert-lks-juara1.jpg"
                    alt="LKS Juara 1"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="gf-paper-2 absolute left-1/2 -translate-x-1/2 top-0 w-28 h-22 rounded-xl overflow-hidden border border-white/30 shadow-xl bg-[#0E0B09]">
                  <img
                    src="/cert-lks-provinsi.jpg"
                    alt="LKS Provinsi"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="gf-paper-3 absolute right-2 top-2 w-24 h-20 rounded-xl overflow-hidden border border-white/25 shadow-lg bg-[#0E0B09]">
                  <img
                    src="/cert-siswa-berprestasi.jpg"
                    alt="Siswa Berprestasi"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="gf-flap absolute inset-x-0 bottom-0 h-32 rounded-2xl bg-gradient-to-b from-white/[0.11] to-white/[0.04] backdrop-blur-md border-t border-white/30 group-hover:border-brown-200/60 p-5 flex items-end justify-between shadow-[0_-10px_28px_rgba(0,0,0,0.45)]">
                <div>
                  <div className="font-display font-black text-3xl text-cream-50 leading-none mb-1">
                    {t.certificates.items.length}
                  </div>
                  <div className="font-display font-semibold text-sm text-cream-100">
                    {t.folders.certificatesLabel}
                  </div>
                  <div className="font-mono text-[11px] text-cream-200/60 mt-0.5">
                    {t.folders.certificatesSub}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-mono text-cream-100 group-hover:bg-brown-200 group-hover:text-[#0B0908] group-hover:border-brown-200 transition-colors">
                  ••• <ArrowUpRight size={12} />
                </span>
              </div>
            </div>
          </button>

          {/* 3. Tech Stack Folder */}
          <button
            type="button"
            onClick={() => scrollTo('tech-stack')}
            className="reveal gf-folder group relative text-left pt-10 cursor-pointer focus:outline-none"
            style={{ transitionDelay: '160ms' }}
            aria-label={`19+ ${t.folders.stackLabel}`}
          >
            <div className="relative h-48 rounded-2xl bg-[#181310] border border-white/15 shadow-2xl shadow-black/50">
              <div className="absolute -top-4 left-0 w-24 h-5 rounded-t-xl bg-[#181310] border-t border-l border-r border-white/15" />

              {/* Fanning Mini Stack Layer Previews */}
              <div className="absolute inset-x-4 top-2 h-24 pointer-events-none">
                <div className="gf-paper-1 absolute left-2 top-2 w-24 h-20 rounded-xl border border-sky-300/35 shadow-lg bg-[#0F1B24] p-2.5 flex flex-col justify-between">
                  <Layers size={14} className="text-sky-300" />
                  <span className="font-mono text-[10px] text-cream-100">Frontend & Flutter</span>
                </div>
                <div className="gf-paper-2 absolute left-1/2 -translate-x-1/2 top-0 w-28 h-22 rounded-xl border border-brown-200/40 shadow-xl bg-[#1E1611] p-2.5 flex flex-col justify-between">
                  <Server size={14} className="text-brown-200" />
                  <span className="font-mono text-[10px] text-cream-100">PHP, Laravel, Python</span>
                </div>
                <div className="gf-paper-3 absolute right-2 top-2 w-24 h-20 rounded-xl border border-emerald-300/35 shadow-lg bg-[#0F201B] p-2.5 flex flex-col justify-between">
                  <Database size={14} className="text-emerald-300" />
                  <span className="font-mono text-[10px] text-cream-100">MySQL & Firebase</span>
                </div>
              </div>

              <div className="gf-flap absolute inset-x-0 bottom-0 h-32 rounded-2xl bg-gradient-to-b from-white/[0.11] to-white/[0.04] backdrop-blur-md border-t border-white/30 group-hover:border-sky-300/60 p-5 flex items-end justify-between shadow-[0_-10px_28px_rgba(0,0,0,0.45)]">
                <div>
                  <div className="font-display font-black text-3xl text-cream-50 leading-none mb-1">
                    19+
                  </div>
                  <div className="font-display font-semibold text-sm text-cream-100">
                    {t.folders.stackLabel}
                  </div>
                  <div className="font-mono text-[11px] text-cream-200/60 mt-0.5">
                    {t.folders.stackSub}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-mono text-cream-100 group-hover:bg-sky-400 group-hover:text-[#0B0908] group-hover:border-sky-400 transition-colors">
                  ••• <ArrowUpRight size={12} />
                </span>
              </div>
            </div>
          </button>
        </div>
      </div>
    </section>
  )
}
