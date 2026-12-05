import { useState } from 'react'
import { Github, Linkedin, Copy, Check, ArrowRight, MessageSquare } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { getTranslations } from '../i18n/translations'

const EMAIL = 'dputara336@gmail.com'

export default function Contact() {
  const { lang } = useLanguage()
  const t = getTranslations(lang).contact
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      const el = document.createElement('textarea')
      el.value = EMAIL
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    }
  }

  return (
    <section
      id="contact"
      className="relative py-24 lg:py-32 bg-[#0E0B09] border-t border-white/[0.06] overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#130F0C]/40 to-[#0E0B09] pointer-events-none" />
      <div className="absolute inset-0 grid-bg-dark opacity-70 pointer-events-none" />

      <div
        className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[460px] h-[460px] rounded-full blur-[110px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(201,169,138,0.13) 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[420px] h-[420px] rounded-full blur-[110px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.12) 0%, transparent 70%)' }}
      />

      <div className="container-max section-padding relative">
        <div className="text-center mb-16">
          <div className="reveal">
            <span className="section-label">
              <span className="font-mono">{t.label}</span>
            </span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl text-cream-50 leading-tight reveal mt-2 mb-6">
            {t.titleStart}{' '}
            <span className="text-gradient-brown block sm:inline">{t.titleHighlight}</span>{' '}
            {t.titleEnd}
          </h2>
          <p className="text-cream-200/70 text-lg max-w-xl mx-auto reveal">{t.subtitle}</p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="reveal bg-glass border border-white/10 rounded-2xl p-8 lg:p-10 shadow-xl shadow-black/30">
            <div className="text-center mb-8">
              <div className="w-14 h-14 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center mx-auto mb-5">
                <MessageSquare size={22} className="text-sky-300" />
              </div>
              <p className="text-cream-200/60 text-sm mb-3">{t.bestWay}</p>
              <div className="flex items-center justify-center gap-3 flex-wrap">
                <a
                  href={`mailto:${EMAIL}`}
                  className="text-cream-50 font-semibold text-lg hover:text-sky-300 transition-colors"
                >
                  {EMAIL}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 border cursor-pointer ${
                    copied
                      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30'
                      : 'bg-white/[0.06] text-cream-200 border-white/15 hover:border-white/30 hover:text-cream-50'
                  }`}
                  aria-label={copied ? t.copied : t.copy}
                >
                  {copied ? (
                    <>
                      <Check size={12} />
                      {t.copied}
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      {t.copy}
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="text-center mb-8">
              <a href={`mailto:${EMAIL}`} className="btn-primary text-base px-8 py-4 group">
                {t.sendEmail}
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <div className="relative flex items-center gap-4 mb-8">
              <div className="flex-1 h-px bg-white/10" />
              <span className="text-cream-200/50 text-xs font-mono">{t.orConnect}</span>
              <div className="flex-1 h-px bg-white/10" />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <a
                href="https://github.com/LionellArieff"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-4 rounded-xl bg-white/[0.04] border border-white/10 hover:border-brown-200/35 hover:bg-white/[0.08] transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-lg bg-white/[0.07] border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-white/15 transition-colors">
                  <Github size={18} className="text-cream-50" />
                </div>
                <div>
                  <div className="text-cream-50 text-sm font-medium">GitHub</div>
                  <div className="text-cream-200/60 text-xs font-mono">@LionellArieff</div>
                </div>
                <ArrowRight
                  size={14}
                  className="text-cream-200/40 ml-auto group-hover:text-cream-50 group-hover:translate-x-0.5 transition-all"
                />
              </a>

              <a
                href="https://www.linkedin.com/in/arief-dwi-firmansyah-680759437?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-4 rounded-xl bg-white/[0.04] border border-white/10 hover:border-sky-300/35 hover:bg-white/[0.08] transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-lg bg-sky-400/10 border border-sky-300/20 flex items-center justify-center flex-shrink-0 group-hover:bg-sky-400/20 transition-colors">
                  <Linkedin size={18} className="text-sky-300" />
                </div>
                <div>
                  <div className="text-cream-50 text-sm font-medium">LinkedIn</div>
                  <div className="text-cream-200/60 text-xs font-mono">arief-dwi-firmansyah</div>
                </div>
                <ArrowRight
                  size={14}
                  className="text-cream-200/40 ml-auto group-hover:text-sky-300 group-hover:translate-x-0.5 transition-all"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
